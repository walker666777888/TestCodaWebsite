"use client";

/**
 * Performance tier. Some browsers draw without the GPU (common on Linux: software WebGL, Firefox's software
 * WebRender, Chrome's SwiftShader), and some devices are simply slow. There, the costly extras — the live 3D map,
 * the footer shader, glass blur, smooth-scroll easing, the custom cursor — make scrolling stutter. In "lite" those
 * extras stand still or fall back to plain versions; the layout, content and core motion stay the same.
 *
 * The tier is set on <html data-perf="lite|full">:
 * 1. at once, from cheap signals (?perf= override, an earlier decision this session, data saver, very few cores),
 * 2. on first import here, from the WebGL renderer (a software renderer means no GPU),
 * 3. after the page is revealed, from a short frame-rate sample: a page that cannot hold ~35fps goes lite.
 * Lite is sticky for the session so the next page starts light.
 */

const KEY = "coda-perf";
let lite = false;
const listeners = new Set<() => void>();

const root = () => document.documentElement;

function setLite(reason: string) {
  if (lite) return;
  lite = true;
  root().dataset.perf = "lite";
  try {
    sessionStorage.setItem(KEY, "lite");
  } catch {}
  if (process.env.NODE_ENV !== "production") console.info(`[perf] lite mode: ${reason}`);
  listeners.forEach((fn) => fn());
  window.dispatchEvent(new Event("coda:lite"));
}

/** True when the page runs in the lite tier. */
export const isLite = () => lite;

/** Runs cb when the page switches to lite (now, if it already is). Returns an unsubscribe. */
export function onLite(cb: () => void) {
  if (lite) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function softwareRenderer() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl") || c.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return "no WebGL";
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || "");
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return /swiftshader|llvmpipe|softpipe|lavapipe|software|basic render/i.test(name) ? name : "";
  } catch {
    return "";
  }
}

/**
 * Frame-rate check, run only while the visitor is actually looking (tab visible and focused): two ~2s samples a few
 * seconds apart, after the opening has settled. Only when both are slow does the page go lite, so one hiccup (a
 * busy moment, a throttled background window, a tab switch) cannot downgrade a capable device.
 */
function sampleFrames() {
  const looking = () => !document.hidden && document.hasFocus();
  const sample = () =>
    new Promise<number | null>((done) => {
      if (!looking()) return done(null);
      const gaps: number[] = [];
      let last = 0;
      const step = (t: number) => {
        if (lite || !looking()) return done(null);
        if (last) gaps.push(t - last);
        last = t;
        if (gaps.length < 120) requestAnimationFrame(step);
        else {
          gaps.sort((a, b) => a - b);
          done(gaps[gaps.length >> 1]);
        }
      };
      requestAnimationFrame(step);
    });
  const wait = (ms: number) => new Promise((r) => window.setTimeout(r, ms));
  const run = async () => {
    await wait(2500);
    const a = await sample();
    if (a === null || a <= 28) return;
    await wait(3000);
    const b = await sample();
    if (b !== null && b > 28) setLite(`slow frames (median ${a.toFixed(0)}ms, then ${b.toFixed(0)}ms)`);
  };
  if (root().dataset.ready === "true") run();
  else window.addEventListener("coda:ready", () => run(), { once: true });
}

if (typeof window !== "undefined") {
  // step 1 ran inline in <head> (layout.tsx); read its result
  if (root().dataset.perf === "lite") lite = true;
  else if (root().dataset.perf !== "full-forced") {
    const sw = softwareRenderer();
    if (sw) setLite(`software renderer (${sw})`);
    else sampleFrames();
  }
}
