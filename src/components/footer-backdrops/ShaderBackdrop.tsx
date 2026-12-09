"use client";

import { useEffect, useRef } from "react";
import { isLite, onLite } from "@/lib/perf";

/**
 * Shared engine for the footer's shader backdrops. A variant supplies only its `main()`; everything else is here.
 * Built to cost almost nothing: the canvas is a fraction of the screen (the fields are soft anyway), capped at
 * ~30fps, and the loop only runs while the footer is on screen and the tab is visible.
 * No WebGL, or reduced motion: a CSS mesh / a still frame.
 *
 * Shader contract (available to every variant): uRes, uT (seconds), uMouse (0..1, y up, eased), uStrength,
 * uDark (0|1), uC[6] (the six line colours, ordered cobalt, violet, magenta, vermilion, amber, jade), uGround,
 * and helpers hash / noise / fbm / ramp.
 */

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

export const SHADER_LIB = `
precision mediump float;
uniform vec2 uRes;
uniform float uT;
uniform vec2 uMouse;
uniform float uStrength;
uniform vec3 uC[6];
uniform vec3 uGround;
uniform float uDark;

float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
float fbm(vec2 p){
  float v=0.,a=.5;
  for(int i=0;i<3;i++){v+=a*noise(p);p=p*1.9+vec2(1.7,9.2);a*=.45;}
  return v;
}
vec3 ramp(float x){
  x=clamp(x,0.,1.)*5.;
  vec3 c=uC[0];
  c=mix(c,uC[1],smoothstep(0.,1.,x));
  c=mix(c,uC[2],smoothstep(1.,2.,x));
  c=mix(c,uC[3],smoothstep(2.,3.,x));
  c=mix(c,uC[4],smoothstep(3.,4.,x));
  c=mix(c,uC[5],smoothstep(4.,5.,x));
  return c;
}
`;

function hex(v: string): [number, number, number] {
  const s = v.trim().replace("#", "");
  const n = s.length === 3 ? s.split("").map((c) => c + c).join("") : s.slice(0, 6);
  const i = parseInt(n, 16);
  return [((i >> 16) & 255) / 255, ((i >> 8) & 255) / 255, (i & 255) / 255];
}

export function ShaderBackdrop({ frag, scale = 0.4, strengthDark = 0.78, strengthLight = 0.6 }: { frag: string; scale?: number; strengthDark?: number; strengthLight?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const cvs = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = cvs.current!;
    const wrap = host.current!;
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) return; // the CSS mesh underneath stays

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, SHADER_LIB + frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const u = (n: string) => gl.getUniformLocation(prog, n);
    const uRes = u("uRes");
    const uT = u("uT");
    const uMouse = u("uMouse");
    const uStrength = u("uStrength");
    const uC = u("uC");
    const uGround = u("uGround");

    const html = document.documentElement;
    const applyTheme = () => {
      const css = getComputedStyle(html);
      const cols = ["--l1", "--l3", "--l4", "--l2", "--l5", "--l6"].flatMap((v) => hex(css.getPropertyValue(v) || "#888888"));
      gl.uniform3fv(uC, new Float32Array(cols));
      gl.uniform3fv(uGround, new Float32Array(hex(css.getPropertyValue("--ground") || "#eef1f5")));
      const dark = html.dataset.theme === "dark";
      gl.uniform1f(uStrength, dark ? strengthDark : strengthLight);
      gl.uniform1f(u("uDark"), dark ? 1 : 0);
    };
    applyTheme();
    const mo = new MutationObserver(() => {
      applyTheme();
      draw(last);
    });
    mo.observe(html, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });

    // a fraction of the screen: the cloth is soft, so this costs a few percent of a full-size canvas
    const SCALE = scale;
    const resize = () => {
      const w = Math.max(2, Math.round(wrap.clientWidth * SCALE));
      const h = Math.max(2, Math.round(wrap.clientHeight * SCALE));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
        gl.uniform2f(uRes, w, h);
      }
    };
    const ro = new ResizeObserver(() => {
      resize();
      draw(last);
    });
    ro.observe(wrap);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: 0.7, y: 0.25, tx: 0.7, ty: 0.25 };
    let last = 4;
    const draw = (t: number) => {
      last = t;
      gl.uniform1f(uT, t);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      mouse.tx = (e.clientX - r.left) / r.width;
      mouse.ty = 1 - (e.clientY - r.top) / r.height;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let running = false;
    let prev = 0;
    let clock = 4;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (now - prev < 33) return; // ~30fps is plenty for slow silk
      const dt = Math.min(0.1, (now - prev) / 1000);
      prev = now;
      clock += dt;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      draw(clock);
    };
    const start = () => {
      if (running || reduce || isLite()) return;
      running = true;
      prev = performance.now();
      raf = requestAnimationFrame(loop);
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
    // lite tier (lib/perf.ts): the silk holds one still frame
    const offLite = onLite(stop);
    const onVis = () => (document.hidden ? stop() : inView && start());
    document.addEventListener("visibilitychange", onVis);

    resize();
    draw(last);
    canvas.style.opacity = "1";

    return () => {
      stop();
      offLite();
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [frag, scale, strengthDark, strengthLight]);

  return (
    <div ref={host} aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* fallback / first paint: a soft mesh of line colour */}
      <div
        className="absolute inset-0 opacity-70 dark:opacity-100"
        style={{
          background: [
            "radial-gradient(50% 60% at 74% 105%, color-mix(in srgb, var(--l3) 26%, transparent), transparent 70%)",
            "radial-gradient(42% 52% at 96% 80%, color-mix(in srgb, var(--l4) 22%, transparent), transparent 70%)",
            "radial-gradient(46% 56% at 6% 108%, color-mix(in srgb, var(--l1) 24%, transparent), transparent 70%)",
          ].join(","),
        }}
      />
      <canvas ref={cvs} className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-1000" />
    </div>
  );
}
