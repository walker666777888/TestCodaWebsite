"use client";

import { useEffect, useRef } from "react";
import { heroLines, heroStations, sampleRoute } from "@/lib/geometry";
import { onReady } from "@/lib/gsap";

type Props = {
  /** the slice of the 1600×900 map to show: [x, y, w, h], cropped like preserveAspectRatio="xMidYMid slice" */
  viewBox: [number, number, number, number];
  className?: string;
};

const HUB: [number, number] = [1150, 400];
const UNIT = 100;
const RIBBON_W = 0.17;
const RIBBON_H = 0.13;

type Pt = [number, number];

/**
 * 3D extruded map: the network as a raised architectural model on a tilted plane, lit from above
 * with real shadows. Trains ride the routes; the model leans with the pointer.
 */
export function MapField({ viewBox, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = ref.current!;
    let disposed = false;
    let cleanup = () => {};

    const init = async () => {
      const THREE = await import("three");
      if (disposed) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 767px)").matches;
      const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5);

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      } catch {
        return;
      }
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 200);
      camera.position.set(0, -6.2, 9.4);
      camera.up.set(0, 0, 1);
      camera.lookAt(0, 0, 0);

      // the model sits on a rig so it can lean without moving the camera
      const rig = new THREE.Group();
      rig.rotation.z = -0.1;
      scene.add(rig);

      const css = () => getComputedStyle(document.documentElement);
      const isDark = () => document.documentElement.dataset.theme === "dark";
      const toWorld = (x: number, y: number) => new THREE.Vector2((x - HUB[0]) / UNIT, -(y - HUB[1]) / UNIT);

      // ---- light ----
      const hemi = new THREE.HemisphereLight(0xffffff, 0x8890a8, 1.6);
      scene.add(hemi);
      const sun = new THREE.DirectionalLight(0xffffff, 2.2);
      sun.position.set(-5, -4, 11);
      sun.castShadow = true;
      sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
      sun.shadow.camera.left = -14;
      sun.shadow.camera.right = 14;
      sun.shadow.camera.top = 10;
      sun.shadow.camera.bottom = -10;
      sun.shadow.camera.near = 1;
      sun.shadow.camera.far = 30;
      sun.shadow.radius = 6;
      sun.shadow.bias = -0.0005;
      scene.add(sun);

      // ---- ground: shadows only, plus a fine survey grid on the plane ----
      const groundMat = new THREE.ShadowMaterial({ opacity: 0.22 });
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), groundMat);
      ground.receiveShadow = true;
      rig.add(ground);

      const grid = new THREE.GridHelper(48, 96);
      grid.rotation.x = Math.PI / 2;
      grid.position.z = 0.002;
      const gridMat = grid.material as import("three").LineBasicMaterial;
      gridMat.transparent = true;
      rig.add(grid);

      // ---- ribbons: each route offset into a band and extruded ----
      const ext = (a: Pt, b: Pt): Pt => {
        const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
        return [a[0] + ((a[0] - b[0]) / d) * 900, a[1] + ((a[1] - b[1]) / d) * 900];
      };
      const routeSamples: Float32Array[] = [];
      const lineMats: import("three").MeshPhysicalMaterial[] = [];
      const ribbons: import("three").Mesh[] = [];
      const disposables: { dispose(): void }[] = [groundMat, gridMat, grid.geometry, ground.geometry];

      heroLines.forEach((l) => {
        const pts: Pt[] = [ext(l.pts[0], l.pts[1]), ...l.pts, ext(l.pts[l.pts.length - 1], l.pts[l.pts.length - 2])];
        const s = sampleRoute(pts, 44, 6);
        routeSamples.push(s);
        const half = (RIBBON_W * UNIT) / 2;
        const left: import("three").Vector2[] = [];
        const right: import("three").Vector2[] = [];
        for (let k = 0; k < s.length; k += 4) {
          left.push(toWorld(s[k] + s[k + 2] * half, s[k + 1] + s[k + 3] * half));
          right.push(toWorld(s[k] - s[k + 2] * half, s[k + 1] - s[k + 3] * half));
        }
        const shape = new THREE.Shape([...left, ...right.reverse()]);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth: RIBBON_H,
          bevelEnabled: true,
          bevelThickness: 0.025,
          bevelSize: 0.025,
          bevelSegments: small ? 1 : 3,
          curveSegments: 4,
        });
        const mat = new THREE.MeshPhysicalMaterial({
          color: css().getPropertyValue(`--${l.id}`).trim() || "#888",
          roughness: 0.42,
          metalness: 0,
          clearcoat: small ? 0 : 0.8,
          clearcoatRoughness: 0.25,
        });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.scale.z = reduce ? 1 : 0.001;
        rig.add(mesh);
        lineMats.push(mat);
        ribbons.push(mesh);
        disposables.push(geo, mat);
      });

      // ---- stations: white pins standing on the ribbons ----
      const stationGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.12, 28);
      stationGeo.rotateX(Math.PI / 2);
      const stationMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.3, clearcoat: 1 });
      const ringGeo = new THREE.TorusGeometry(0.11, 0.022, 10, 32);
      const ringMat = new THREE.MeshStandardMaterial({ color: "#0c1120", roughness: 0.5 });
      disposables.push(stationGeo, stationMat, ringGeo, ringMat);
      const stations: import("three").Group[] = [];
      heroStations.forEach((st) => {
        const g = new THREE.Group();
        const w = toWorld(st.x, st.y);
        g.position.set(w.x, w.y, RIBBON_H + 0.06);
        const pin = new THREE.Mesh(stationGeo, stationMat);
        pin.castShadow = true;
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.z = 0.06;
        g.add(pin, ring);
        g.scale.setScalar(reduce ? 1 : 0.001);
        rig.add(g);
        stations.push(g);
      });

      // ---- the interchange: a raised block with the name printed on top ----
      const roundedRect = (w: number, h: number, r: number) => {
        const sh = new THREE.Shape();
        sh.moveTo(-w / 2 + r, -h / 2);
        sh.lineTo(w / 2 - r, -h / 2);
        sh.absarc(w / 2 - r, -h / 2 + r, r, -Math.PI / 2, 0, false);
        sh.lineTo(w / 2, h / 2 - r);
        sh.absarc(w / 2 - r, h / 2 - r, r, 0, Math.PI / 2, false);
        sh.lineTo(-w / 2 + r, h / 2);
        sh.absarc(-w / 2 + r, h / 2 - r, r, Math.PI / 2, Math.PI, false);
        sh.lineTo(-w / 2, -h / 2 + r);
        sh.absarc(-w / 2 + r, -h / 2 + r, r, Math.PI, Math.PI * 1.5, false);
        return sh;
      };
      const HUB_H = 0.34;
      const hubBaseGeo = new THREE.ExtrudeGeometry(roundedRect(2.2, 0.72, 0.36), { depth: HUB_H - 0.04, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3 });
      const hubTopGeo = new THREE.ExtrudeGeometry(roundedRect(2.04, 0.56, 0.28), { depth: 0.02, bevelEnabled: false });
      const hubBaseMat = new THREE.MeshPhysicalMaterial({ color: "#0c1120", roughness: 0.35, clearcoat: 1 });
      const hubTopMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.4, clearcoat: 0.6 });
      disposables.push(hubBaseGeo, hubTopGeo, hubBaseMat, hubTopMat);
      const hub = new THREE.Group();
      const hubBase = new THREE.Mesh(hubBaseGeo, hubBaseMat);
      hubBase.castShadow = true;
      const hubTop = new THREE.Mesh(hubTopGeo, hubTopMat);
      hubTop.position.z = HUB_H - 0.01;
      hub.add(hubBase, hubTop);

      // printed type: the name on the block, the station sign on the ground
      const textTex = (draw: (c: CanvasRenderingContext2D, w: number, h: number) => void, w: number, h: number) => {
        const cv = document.createElement("canvas");
        cv.width = w;
        cv.height = h;
        draw(cv.getContext("2d")!, w, h);
        const t = new THREE.CanvasTexture(cv);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = 4;
        disposables.push(t);
        return t;
      };
      const display = () => css().getPropertyValue("--font-bricolage").trim() || "sans-serif";
      const nameMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
      const signMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
      disposables.push(nameMat, signMat);
      const paintType = () => {
        const ink = isDark() ? "#eef1f7" : "#0c1120";
        nameMat.map?.dispose();
        nameMat.map = textTex((c, w, h) => {
          // "CODA" in ink with an orange full stop, centred as one word
          c.font = `800 ${h * 0.62}px ${display()}`;
          c.textBaseline = "middle";
          const word = c.measureText("CODA").width;
          const stop = c.measureText(".").width;
          const x0 = (w - word - stop) / 2;
          c.fillStyle = "#0c1120";
          c.fillText("CODA", x0, h * 0.54);
          c.fillStyle = "#ff6a1a";
          c.fillText(".", x0 + word, h * 0.54);
        }, 1024, 280);
        nameMat.needsUpdate = true;
        signMat.map?.dispose();
        signMat.map = textTex((c, w, h) => {
          c.fillStyle = ink;
          c.font = `700 ${h * 0.5}px ${display()}`;
          c.textBaseline = "middle";
          c.fillText("Citizen Of Digital Age", 0, h * 0.52);
        }, 2048, 200);
        signMat.needsUpdate = true;
      };
      const name = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 0.56), nameMat);
      name.position.z = HUB_H + 0.02;
      hub.add(name);
      // wide canvas (2048×200) on a matching plane so the larger type is never cropped
      const SIGN_W = 5.7;
      const sign = new THREE.Mesh(new THREE.PlaneGeometry(SIGN_W, (SIGN_W * 200) / 2048), signMat);
      const signPos = toWorld(1272 + (SIGN_W * UNIT) / 2, 402);
      sign.position.set(signPos.x, signPos.y, 0.01);
      rig.add(sign);
      disposables.push(name.geometry, sign.geometry);
      hub.scale.z = reduce ? 1 : 0.001;
      rig.add(hub);

      // ---- trains: little white carriages riding on top of each route ----
      const trainGeo = new THREE.BoxGeometry(0.34, 0.12, 0.1);
      const trainMat = new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.25, clearcoat: 1 });
      disposables.push(trainGeo, trainMat);
      const trains = routeSamples.map((s, i) => {
        const m = new THREE.Mesh(trainGeo, trainMat);
        m.castShadow = true;
        m.visible = false;
        rig.add(m);
        const n = s.length / 4;
        // position along the route in samples (fractional), speed in samples per second (~6 map units each)
        return { mesh: m, s, n, at: ((i * 0.17) % 1) * (n - 1), speed: 13 + (i % 3) * 2.5, heading: NaN };
      });
      // a point on the route at a fractional sample index, interpolated so motion never steps
      const pointAt = (s: Float32Array, n: number, at: number) => {
        const i = Math.min(n - 2, Math.max(0, Math.floor(at)));
        const f = at - i;
        const a = i * 4;
        const b = (i + 1) * 4;
        return toWorld(s[a] + (s[b] - s[a]) * f, s[a + 1] + (s[b + 1] - s[a + 1]) * f);
      };
      const placeTrain = (tr: (typeof trains)[number], dt = 0) => {
        const p = pointAt(tr.s, tr.n, tr.at);
        tr.mesh.position.set(p.x, p.y, RIBBON_H + 0.1);
        // heading from a point a little ahead, so the carriage leans into bends instead of snapping
        const ahead = pointAt(tr.s, tr.n, Math.min(tr.n - 1, tr.at + 4));
        const target = Math.atan2(ahead.y - p.y, ahead.x - p.x);
        if (Number.isNaN(tr.heading) || dt === 0) tr.heading = target;
        else {
          let d = target - tr.heading;
          d = Math.atan2(Math.sin(d), Math.cos(d)); // shortest way round
          tr.heading += d * Math.min(1, dt * 10);
        }
        tr.mesh.rotation.z = tr.heading;
      };

      // ---- theme ----
      const applyTheme = () => {
        const dark = isDark();
        groundMat.opacity = dark ? 0.55 : 0.2;
        gridMat.color.set(dark ? "#eef1f7" : "#0c1120");
        gridMat.opacity = dark ? 0.06 : 0.07;
        hemi.intensity = dark ? 1.1 : 1.6;
        ringMat.color.set("#0c1120");
        lineMats.forEach((m, i) => m.color.setStyle(css().getPropertyValue(`--${heroLines[i].id}`).trim() || "#888"));
        paintType();
      };
      applyTheme();
      document.fonts?.ready.then(() => !disposed && (paintType(), !running && render()));
      const themeObserver = new MutationObserver(() => {
        applyTheme();
        if (!running) render();
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      // ---- sizing: keep the hub where the flat map puts it ----
      const [vx, vy, vw, vh] = viewBox;
      const resize = () => {
        const r = host.getBoundingClientRect();
        const W = Math.max(1, r.width);
        const H = Math.max(1, r.height);
        renderer.setSize(W, H, false);
        const scale = Math.max(W / vw, H / vh);
        const hx = (W - vw * scale) / 2 + (HUB[0] - vx) * scale;
        const hy = (H - vh * scale) / 2 + (HUB[1] - vy) * scale;
        const fullW = W * 2;
        const fullH = H * 2;
        const D = camera.position.length();
        camera.aspect = fullW / fullH;
        camera.fov = (2 * Math.atan(fullH / (2 * D * UNIT * scale * 0.74)) * 180) / Math.PI;
        camera.setViewOffset(fullW, fullH, W - hx, H - hy, W, H);
        camera.updateProjectionMatrix();
        if (!running) render();
      };
      const ro = new ResizeObserver(resize);

      // ---- pointer lean ----
      let tx = 0;
      let ty = 0;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      // ---- intro: the model rises out of the plane, line by line ----
      let introStart = -1;
      const offReady = onReady(() => {
        introStart = performance.now();
        // begin the loop on the next tick (start() is defined further down)
        queueMicrotask(() => inView && !document.hidden && start());
      });
      const easeOut = (k: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, k)), 3);

      const render = () => renderer.render(scene, camera);
      const clock = new THREE.Clock();
      let t = 0;
      let raf = 0;
      let running = false;

      const frame = () => {
        const dt = Math.min(0.05, clock.getDelta());
        t += dt;
        if (introStart > 0) {
          const e = (performance.now() - introStart) / 1000;
          ribbons.forEach((m, i) => (m.scale.z = Math.max(0.001, easeOut((e - i * 0.09) / 0.9))));
          hub.scale.z = Math.max(0.001, easeOut((e - 0.3) / 0.8));
          stations.forEach((g, i) => g.scale.setScalar(Math.max(0.001, easeOut((e - 0.8 - i * 0.04) / 0.5))));
          if (e > 1.3) {
            trains.forEach((tr) => {
              tr.mesh.visible = true;
              tr.at += tr.speed * dt;
              if (tr.at >= tr.n - 1) {
                // the route runs far past the screen edge, so the wrap happens out of sight
                tr.at -= tr.n - 1;
                tr.heading = NaN;
              }
              placeTrain(tr, dt);
            });
          }
        }
        const sway = Math.sin(t * 0.22) * 0.03;
        rig.rotation.z += (-0.1 + tx * 0.07 + sway - rig.rotation.z) * 0.05;
        rig.rotation.x += (ty * 0.06 - rig.rotation.x) * 0.05;
        render();
        raf = requestAnimationFrame(frame);
      };
      const start = () => {
        // nothing animates behind the loader: the hero's loop starts when the page is revealed
      if (running || reduce || document.documentElement.dataset.ready !== "true") return;
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };

      let inView = true;
      const io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting && e.boundingClientRect.width > 0;
        if (inView && !document.hidden && !switching) start();
        else stop();
      });
      const onVis = () => (document.hidden ? stop() : inView && start());
      document.addEventListener("visibilitychange", onVis);
      // the theme reveal gets every frame: hold the scene still while it plays
      let switching = false;
      const onThemeSwitch = (e: Event) => {
        switching = (e as CustomEvent<boolean>).detail;
        if (switching) stop();
        else if (inView && !document.hidden) start();
      };
      window.addEventListener("coda:theme-switch", onThemeSwitch);

      ro.observe(host);
      io.observe(host);
      resize();
      try {
        await renderer.compileAsync(scene, camera);
      } catch {}
      if (disposed) return;
      if (reduce) trains.forEach((tr) => ((tr.mesh.visible = true), placeTrain(tr)));
      render();
      // the loader waits for this so the build never stalls a visible animation
      window.dispatchEvent(new Event("coda:hero-built"));
      (window as Window & { __heroBuilt?: boolean }).__heroBuilt = true;

      cleanup = () => {
        stop();
        offReady();
        ro.disconnect();
        io.disconnect();
        themeObserver.disconnect();
        document.removeEventListener("visibilitychange", onVis);
        window.removeEventListener("coda:theme-switch", onThemeSwitch);
        window.removeEventListener("pointermove", onMove);
        nameMat.map?.dispose();
        signMat.map?.dispose();
        disposables.forEach((d) => d.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // only the layout that is actually on screen (desktop or mobile) builds a 3D scene
    let waiter: ResizeObserver | null = null;
    if (host.getBoundingClientRect().width > 0) init();
    else {
      waiter = new ResizeObserver(() => {
        if (host.getBoundingClientRect().width > 0) {
          waiter?.disconnect();
          waiter = null;
          init();
        }
      });
      waiter.observe(host);
    }

    return () => {
      disposed = true;
      waiter?.disconnect();
      cleanup();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={ref} aria-hidden="true" data-hero-3d className={`pointer-events-none absolute inset-0 ${className}`} />;
}
