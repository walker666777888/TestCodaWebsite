"use client";

import { useEffect, useRef } from "react";
import { heroLines, sampleRoute } from "@/lib/geometry";
import { onReady } from "@/lib/gsap";

type Props = {
  /** the slice of the 1600×900 map to show: [x, y, w, h], cropped like preserveAspectRatio="xMidYMid slice" */
  viewBox: [number, number, number, number];
  className?: string;
};

const STEP = 3;

const VERT = `
attribute vec2 a_pos;
attribute vec3 a_color;
attribute float a_size;
attribute float a_alpha;
uniform vec2 u_res;
uniform float u_fade;
varying vec3 v_color;
varying float v_alpha;
void main() {
  vec2 clip = (a_pos / u_res) * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, 0.0, 1.0);
  gl_PointSize = a_size;
  v_color = a_color;
  v_alpha = a_alpha * u_fade;
}`;

const FRAG = `
precision mediump float;
varying vec3 v_color;
varying float v_alpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float core = smoothstep(0.5, 0.15, d);
  float glow = smoothstep(0.5, 0.0, d) * 0.45;
  gl_FragColor = vec4(v_color, max(core, glow) * v_alpha);
}`;

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.trim().replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map((c) => c + c).join("") : h, 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function gauss() {
  let u = 0;
  let v = 0;
  while (!u) u = Math.random();
  while (!v) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

/**
 * Streams of light: the six routes drawn by thousands of particles flowing through the interchange.
 * The pointer parts the streams; they knit back together behind it.
 */
export function StreamField({ viewBox, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75);

    // ---- routes ----
    const routes = heroLines.map((l) => sampleRoute(l.pts, 44, STEP));
    const lengths = routes.map((r) => r.length / 4);

    // ---- particles ----
    const COUNT = small ? 4200 : 11000;
    const TRAIL = 9; // particles per comet: a bright head and a fading tail
    const line = new Uint8Array(COUNT);
    const s = new Float32Array(COUNT); // position along the route, in samples
    const speed = new Float32Array(COUNT); // samples per second
    const off = new Float32Array(COUNT); // lateral offset, map units
    const dx = new Float32Array(COUNT);
    const dy = new Float32Array(COUNT);
    const pos = new Float32Array(COUNT * 2);
    const color = new Float32Array(COUNT * 3);
    const size = new Float32Array(COUNT);
    const alpha = new Float32Array(COUNT);

    const totalLen = lengths.reduce((a, b) => a + b, 0);
    const pickLine = () => {
      // distribute by route length so every line is equally dense
      let pick = Math.random() * totalLen;
      let li = 0;
      while (pick > lengths[li]) pick -= lengths[li++];
      return li;
    };
    const comets = Math.round((COUNT * 0.06) / TRAIL);
    let i = 0;
    // comets: fast packets of light with a tail, the "data" riding the routes
    for (let c = 0; c < comets; c++) {
      const li = pickLine();
      const head = Math.random() * lengths[li];
      const v = 38 + Math.random() * 22;
      const o = gauss() * 2;
      for (let t = 0; t < TRAIL && i < COUNT; t++, i++) {
        line[i] = li;
        s[i] = (head - t * 1.4 + lengths[li]) % lengths[li];
        speed[i] = v;
        off[i] = o;
        const k = 1 - t / TRAIL;
        size[i] = (3 + 7 * k * k) * dpr;
        alpha[i] = 0.25 + 0.75 * k;
      }
    }
    // the stream itself: a dense core and a soft halo of strays
    for (; i < COUNT; i++) {
      const li = pickLine();
      line[i] = li;
      s[i] = Math.random() * lengths[li];
      const stray = Math.random() < 0.14;
      speed[i] = (11 + Math.random() * 14) * (0.85 + Math.random() * 0.3);
      off[i] = stray ? gauss() * 20 : gauss() * 4.6;
      size[i] = (stray ? 1.6 + Math.random() * 1.8 : 2.4 + Math.random() * 2.6) * dpr;
      alpha[i] = stray ? 0.3 + Math.random() * 0.3 : 0.5 + Math.random() * 0.5;
    }

    // ---- colours follow the theme ----
    let dark = document.documentElement.dataset.theme === "dark";
    const readColors = () => {
      dark = document.documentElement.dataset.theme === "dark";
      const cs = getComputedStyle(document.documentElement);
      const rgb = heroLines.map((l) => hexToRgb(cs.getPropertyValue(`--${l.id}`) || "#888888"));
      for (let i = 0; i < COUNT; i++) color.set(rgb[line[i]], i * 3);
    };
    readColors();

    // ---- renderer: WebGL, with a 2D canvas fallback ----
    const gl = canvas.getContext("webgl", { antialias: false, premultipliedAlpha: false, alpha: true });
    let ctx2d: CanvasRenderingContext2D | null = null;
    let uRes: WebGLUniformLocation | null = null;
    let uFade: WebGLUniformLocation | null = null;
    let posBuf: WebGLBuffer | null = null;
    let colBuf: WebGLBuffer | null = null;

    if (gl) {
      const sh = (type: number, src: string) => {
        const o = gl.createShader(type)!;
        gl.shaderSource(o, src);
        gl.compileShader(o);
        return o;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      uRes = gl.getUniformLocation(prog, "u_res");
      uFade = gl.getUniformLocation(prog, "u_fade");

      const attr = (name: string, data: Float32Array, n: number, usage: number) => {
        const buf = gl.createBuffer()!;
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, data, usage);
        const loc = gl.getAttribLocation(prog, name);
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 0, 0);
        return buf;
      };
      posBuf = attr("a_pos", pos, 2, gl.DYNAMIC_DRAW);
      colBuf = attr("a_color", color, 3, gl.STATIC_DRAW);
      attr("a_size", size, 1, gl.STATIC_DRAW);
      attr("a_alpha", alpha, 1, gl.STATIC_DRAW);
      gl.enable(gl.BLEND);
    } else {
      ctx2d = canvas.getContext("2d");
    }

    const applyBlend = () => {
      if (!gl) return;
      // light streams glow additively on dark ground; on light ground they sit like ink
      if (dark) gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      else gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.bindBuffer(gl.ARRAY_BUFFER, colBuf);
      gl.bufferData(gl.ARRAY_BUFFER, color, gl.STATIC_DRAW);
    };
    applyBlend();

    const themeObserver = new MutationObserver(() => {
      readColors();
      applyBlend();
      if (!running) draw();
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    // ---- sizing: map units → device pixels, cropped like "slice" ----
    let W = 1;
    let H = 1;
    let scale = 1;
    let ox = 0;
    let oy = 0;
    const [vx, vy, vw, vh] = viewBox;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      W = Math.max(1, Math.round(r.width * dpr));
      H = Math.max(1, Math.round(r.height * dpr));
      canvas.width = W;
      canvas.height = H;
      scale = Math.max(W / vw, H / vh);
      ox = (W - vw * scale) / 2 - vx * scale;
      oy = (H - vh * scale) / 2 - vy * scale;
      if (gl) {
        gl.viewport(0, 0, W, H);
        gl.uniform2f(uRes, W, H);
      }
      if (!running) draw();
    };
    const ro = new ResizeObserver(resize);

    // ---- pointer, in map units ----
    let px = -9999;
    let py = -9999;
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      px = ((e.clientX - r.left) * dpr - ox) / scale;
      py = ((e.clientY - r.top) * dpr - oy) / scale;
    };
    const onLeave = () => {
      px = py = -9999;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    // ---- intro: the streams gather out of a wide haze into their routes ----
    let fade = reduce ? 1 : 0;
    let spread = reduce ? 1 : 5;
    let introStart = -1;
    const offReady = onReady(() => {
      introStart = performance.now();
      // begin the loop on the next tick (start() is defined further down)
      queueMicrotask(() => inView && !document.hidden && start());
    });

    const R = 130;
    const step = (dt: number, now: number) => {
      if (introStart > 0 && fade < 1) {
        const k = Math.min(1, (now - introStart) / 2200);
        const e = 1 - Math.pow(1 - k, 4);
        fade = e;
        spread = 1 + 4 * (1 - e);
      }
      for (let i = 0; i < COUNT; i++) {
        const li = line[i];
        const route = routes[li];
        const len = lengths[li];
        let si = s[i] + speed[i] * dt;
        if (si >= len) si -= len;
        s[i] = si;
        const k = (si | 0) * 4;
        const o = off[i] * spread;
        const bx = route[k] + route[k + 2] * o;
        const by = route[k + 1] + route[k + 3] * o;

        // the pointer parts the stream
        let tx = 0;
        let ty = 0;
        const ddx = bx - px;
        const ddy = by - py;
        const d2 = ddx * ddx + ddy * ddy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) ** 2 * 70;
          tx = (ddx / d) * f;
          ty = (ddy / d) * f;
        }
        dx[i] += (tx - dx[i]) * 0.12;
        dy[i] += (ty - dy[i]) * 0.12;

        pos[i * 2] = (bx + dx[i]) * scale + ox;
        pos[i * 2 + 1] = (by + dy[i]) * scale + oy;
      }
    };

    const draw = () => {
      if (gl) {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.uniform1f(uFade, fade);
        gl.bindBuffer(gl.ARRAY_BUFFER, posBuf);
        gl.bufferSubData(gl.ARRAY_BUFFER, 0, pos);
        gl.drawArrays(gl.POINTS, 0, COUNT);
      } else if (ctx2d) {
        ctx2d.clearRect(0, 0, W, H);
        ctx2d.globalCompositeOperation = dark ? "lighter" : "source-over";
        for (let i = 0; i < COUNT; i++) {
          const c = i * 3;
          ctx2d.globalAlpha = alpha[i] * fade * 0.8;
          ctx2d.fillStyle = `rgb(${color[c] * 255},${color[c + 1] * 255},${color[c + 2] * 255})`;
          const sz = size[i] * 0.7;
          ctx2d.fillRect(pos[i * 2] - sz / 2, pos[i * 2 + 1] - sz / 2, sz, sz);
        }
      }
    };

    // ---- loop: only while visible ----
    let raf = 0;
    let running = false;
    let last = performance.now();
    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      step(dt, now);
      draw();
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      // nothing animates behind the loader: the hero's loop starts when the page is revealed
      if (running || reduce || document.documentElement.dataset.ready !== "true") return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    let inView = true;
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView && !document.hidden) start();
      else stop();
    });
    const onVis = () => (document.hidden ? stop() : inView && start());
    document.addEventListener("visibilitychange", onVis);

    ro.observe(canvas);
    io.observe(canvas);
    resize();
    step(0, performance.now());
    draw();
    if (!reduce) start();

    return () => {
      stop();
      offReady();
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
}
