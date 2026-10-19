"use client";

import { useEffect, useRef } from "react";
import { heroLines, sampleRoute } from "@/lib/geometry";
import { onReady } from "@/lib/gsap";

type Props = {
  /** the slice of the 1600×900 map to show: [x, y, w, h], cropped like preserveAspectRatio="xMidYMid slice" */
  viewBox: [number, number, number, number];
  className?: string;
};

/** the interchange, in map units: the scene pivots around it */
const HUB: [number, number] = [1150, 400];
/** map units per world unit */
const UNIT = 100;
/** how far each line arcs toward (+) or away from (−) the viewer as it leaves the hub */
const DEPTH = [-1, 0.55, -0.45, 0.9, -0.8, 0.35];

const VERT = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
uniform float uInflate;
void main() {
  vUv = uv;
  vec3 p = position + normal * uInflate;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */ `
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
uniform vec3 uColor;
uniform float uTime;
uniform float uLen;
uniform float uPhase;
uniform float uDark;
uniform float uHalo;
uniform float uFade;

float pulses() {
  // two families of light pulses travel the tube at different speeds
  float a = fract(vUv.x * uLen / 9.0 - uTime * 0.22 + uPhase);
  float b = fract(vUv.x * uLen / 5.0 - uTime * 0.37 + uPhase * 1.7);
  return exp(-pow((a - 0.5) * 26.0, 2.0)) + 0.6 * exp(-pow((b - 0.5) * 40.0, 2.0));
}

void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(vView);
  float facing = abs(dot(N, V));
  float fres = pow(1.0 - facing, 2.2);
  float p = pulses();

  if (uHalo > 0.5) {
    // soft outer glow shell
    float g = pow(facing, 2.0) * (0.22 + 0.9 * p);
    gl_FragColor = vec4(uColor * (1.0 + p), g * uFade * uDark);
    return;
  }

  vec3 L = normalize(vec3(-0.4, 0.8, 0.6));
  vec3 H = normalize(L + V);
  float spec = pow(max(dot(N, H), 0.0), 60.0);
  float diff = max(dot(N, L), 0.0);

  // glass-like body: a deep core, a bright rim, a hard specular streak and the travelling light
  vec3 body = mix(uColor * (0.55 + 0.45 * diff), uColor * 0.28, uDark * (1.0 - fres));
  vec3 col = body + uColor * fres * (0.8 + uDark * 0.6) + vec3(1.0) * spec * 0.9 + mix(uColor, vec3(1.0), 0.35) * p * (1.1 + uDark);
  gl_FragColor = vec4(col, uFade);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

/**
 * Glowing 3D tubes: the six routes as glass tubes floating in depth around the interchange,
 * light pulses running through them. The scene leans toward the pointer and sways at rest.
 */
export function TubeField({ viewBox, className = "" }: Props) {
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
        return; // no WebGL: the hero keeps its flat map
      }
      renderer.setPixelRatio(dpr);
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 10);
      const rig = new THREE.Group();
      scene.add(rig);

      // ---- build the tubes from the same routes the map uses ----
      const cs = getComputedStyle(document.documentElement);
      const isDark = () => (document.documentElement.dataset.theme === "dark" ? 1 : 0);
      const materials: import("three").ShaderMaterial[] = [];
      const geos: import("three").TubeGeometry[] = [];
      const radius = 0.075;
      const tubular = small ? 220 : 420;
      const radial = small ? 10 : 16;

      heroLines.forEach((l, li) => {
        // run each route far past the screen edge, so receding ends never show a cap
        const ext = (a: [number, number], b: [number, number]): [number, number] => {
          const d = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1;
          return [a[0] + ((a[0] - b[0]) / d) * 900, a[1] + ((a[1] - b[1]) / d) * 900];
        };
        const route = [ext(l.pts[0], l.pts[1]), ...l.pts, ext(l.pts[l.pts.length - 1], l.pts[l.pts.length - 2])];
        const s = sampleRoute(route, 44, 12);
        const pts: import("three").Vector3[] = [];
        for (let k = 0; k < s.length; k += 4) {
          const x = s[k];
          const y = s[k + 1];
          const d = Math.hypot(x - HUB[0], y - HUB[1]) / 800;
          const z = DEPTH[li] * 2.6 * Math.pow(Math.min(d, 1.5), 1.3); // capped so nothing flies into the lens
          pts.push(new THREE.Vector3((x - HUB[0]) / UNIT, -(y - HUB[1]) / UNIT, z));
        }
        const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
        const geo = new THREE.TubeGeometry(curve, tubular, radius, radial, false);
        geos.push(geo);
        const len = curve.getLength();
        const color = new THREE.Color(...hexToRgb(cs.getPropertyValue(`--${l.id}`) || "#888888"));

        const uniforms = {
          uColor: { value: color },
          uTime: { value: 0 },
          uLen: { value: len },
          uPhase: { value: li * 0.37 },
          uDark: { value: isDark() },
          uHalo: { value: 0 },
          uFade: { value: reduce ? 1 : 0 },
          uInflate: { value: 0 },
        };
        const core = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms, transparent: true });
        const halo = new THREE.ShaderMaterial({
          vertexShader: VERT,
          fragmentShader: FRAG,
          uniforms: { ...uniforms, uHalo: { value: 1 }, uInflate: { value: radius * 1.6 } },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          side: THREE.BackSide,
        });
        // halo shares the live uniforms except its own flags
        halo.uniforms.uTime = uniforms.uTime;
        halo.uniforms.uDark = uniforms.uDark;
        halo.uniforms.uFade = uniforms.uFade;
        halo.uniforms.uColor = uniforms.uColor;
        materials.push(core);
        rig.add(new THREE.Mesh(geo, core));
        rig.add(new THREE.Mesh(geo, halo));
      });

      // ---- theme ----
      const themeObserver = new MutationObserver(() => {
        const c = getComputedStyle(document.documentElement);
        materials.forEach((m, i) => {
          m.uniforms.uDark.value = isDark();
          (m.uniforms.uColor.value as import("three").Color).setRGB(...hexToRgb(c.getPropertyValue(`--${heroLines[i].id}`) || "#888888"));
        });
        if (!running) render();
      });
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      // ---- sizing: keep the hub where the flat map puts it, at the same scale ----
      const [vx, vy, vw, vh] = viewBox;
      const resize = () => {
        const r = host.getBoundingClientRect();
        const W = Math.max(1, r.width);
        const H = Math.max(1, r.height);
        renderer.setSize(W, H, false);
        const scale = Math.max(W / vw, H / vh);
        const hx = (W - vw * scale) / 2 + (HUB[0] - vx) * scale;
        const hy = (H - vh * scale) / 2 + (HUB[1] - vy) * scale;
        // a larger virtual frame centred on the hub, cropped back to the canvas
        const fullW = W * 2;
        const fullH = H * 2;
        camera.aspect = fullW / fullH;
        camera.fov = (2 * Math.atan(fullH / (2 * camera.position.z * UNIT * scale)) * 180) / Math.PI;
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

      // ---- intro: tubes grow out from their ends while they fade in ----
      let grow = reduce ? 1 : 0;
      let introStart = -1;
      const offReady = onReady(() => {
        introStart = performance.now();
        // begin the loop on the next tick (start() is defined further down)
        queueMicrotask(() => inView && !document.hidden && start());
      });
      const setGrow = (g: number) => {
        geos.forEach((geo) => geo.setDrawRange(0, Math.ceil((geo.index!.count * g) / 6) * 6));
      };
      setGrow(grow);

      const render = () => renderer.render(scene, camera);
      const clock = new THREE.Clock();
      let t = 0;
      let raf = 0;
      let running = false;

      const frame = () => {
        const dt = Math.min(0.05, clock.getDelta());
        t += dt;
        if (introStart > 0 && grow < 1) {
          const k = Math.min(1, (performance.now() - introStart) / 2400);
          grow = 1 - Math.pow(1 - k, 3);
          setGrow(grow);
        }
        materials.forEach((m) => {
          m.uniforms.uTime.value = t;
          m.uniforms.uFade.value = Math.min(1, grow * 1.6);
        });
        // idle sway plus a lean toward the pointer
        const sway = Math.sin(t * 0.25) * 0.08;
        rig.rotation.y += (tx * 0.2 + sway - rig.rotation.y) * 0.05;
        rig.rotation.x += (ty * 0.12 + Math.cos(t * 0.2) * 0.04 - rig.rotation.x) * 0.05;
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
        if (inView && !document.hidden) start();
        else stop();
      });
      const onVis = () => (document.hidden ? stop() : inView && start());
      document.addEventListener("visibilitychange", onVis);

      ro.observe(host);
      io.observe(host);
      resize();
      try {
        await renderer.compileAsync(scene, camera);
      } catch {}
      if (disposed) return;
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
        window.removeEventListener("pointermove", onMove);
        geos.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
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
