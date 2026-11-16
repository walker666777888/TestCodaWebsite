"use client";

import { useEffect, useRef } from "react";

/**
 * GLASS RIBBONS (3D & physical): six glossy ribbons in the line colours swim through the footer, lit by a studio
 * environment so they catch real reflections, and turn gently toward the pointer. Only renders while on screen.
 */
export function GlassRibbons() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = host.current!;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;

      let renderer: import("three").WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity 1s";
      wrap.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;

      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
      camera.position.set(0, 0, 11);

      const css = getComputedStyle(document.documentElement);
      const cols = ["--l1", "--l3", "--l4", "--l2", "--l5", "--l6"].map((v) => css.getPropertyValue(v).trim() || "#888888");

      const rig = new THREE.Group();
      rig.position.y = -2.7;
      scene.add(rig);

      const meshes: import("three").Mesh[] = [];
      cols.forEach((c, i) => {
        const pts: import("three").Vector3[] = [];
        const n = 9;
        for (let k = 0; k < n; k++) {
          const u = k / (n - 1);
          pts.push(
            new THREE.Vector3(
              (u - 0.5) * 24,
              Math.sin(u * 6.28 * 1.1 + i * 1.05) * (1.1 + i * 0.12) + (i - 2.5) * 0.28,
              Math.cos(u * 6.28 * 0.9 + i * 0.8) * 1.6,
            ),
          );
        }
        const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.2 + (i % 3) * 0.05, 14, false);
        const mat = new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(c),
          metalness: 0.25,
          roughness: 0.16,
          clearcoat: 1,
          clearcoatRoughness: 0.08,
          envMapIntensity: 1.25,
        });
        const m = new THREE.Mesh(geo, mat);
        rig.add(m);
        meshes.push(m);
      });

      let tx = 0;
      let ty = 0;
      const onMove = (e: PointerEvent) => {
        tx = (e.clientX / window.innerWidth - 0.5) * 2;
        ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const resize = () => {
        const w = wrap.clientWidth;
        const h = wrap.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(() => {
        resize();
        renderer.render(scene, camera);
      });
      ro.observe(wrap);
      resize();

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const clock = new THREE.Clock();
      let raf = 0;
      let running = false;
      let t = 0;
      const frame = () => {
        raf = requestAnimationFrame(frame);
        t += Math.min(0.05, clock.getDelta());
        rig.rotation.y += (tx * 0.16 + Math.sin(t * 0.12) * 0.08 - rig.rotation.y) * 0.04;
        rig.rotation.x += (ty * 0.06 - rig.rotation.x) * 0.04;
        meshes.forEach((m, i) => {
          m.position.y = Math.sin(t * 0.35 + i * 0.9) * 0.22;
          m.rotation.x = Math.sin(t * 0.22 + i) * 0.1;
        });
        renderer.render(scene, camera);
      };
      const start = () => {
        if (running || reduce) return;
        running = true;
        clock.getDelta();
        raf = requestAnimationFrame(frame);
      };
      const stop = () => {
        running = false;
        cancelAnimationFrame(raf);
      };
      let inView = false;
      const io = new IntersectionObserver(([e]) => {
        inView = e.isIntersecting;
        if (inView && !document.hidden) start();
        else stop();
      });
      io.observe(wrap);
      const onVis = () => (document.hidden ? stop() : inView && start());
      document.addEventListener("visibilitychange", onVis);

      renderer.render(scene, camera);
      renderer.domElement.style.opacity = "1";

      cleanup = () => {
        stop();
        io.disconnect();
        ro.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.removeEventListener("visibilitychange", onVis);
        meshes.forEach((m) => {
          m.geometry.dispose();
          (m.material as import("three").Material).dispose();
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <div
      ref={host}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,transparent_30%,#000_58%)]"
    />
  );
}
