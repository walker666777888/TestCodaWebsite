type Pt = [number, number];

/** Polyline → path with rounded corners, the way transit maps bend. */
export function roundedPath(points: Pt[], radius = 40): string {
  if (points.length < 2) return "";
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(cx - px, cy - py);
    const outLen = Math.hypot(nx - cx, ny - cy);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const ax = cx - ((cx - px) / inLen) * r;
    const ay = cy - ((cy - py) / inLen) * r;
    const bx = cx + ((nx - cx) / outLen) * r;
    const by = cy + ((ny - cy) / outLen) * r;
    d += ` L${ax.toFixed(1)} ${ay.toFixed(1)} Q${cx} ${cy} ${bx.toFixed(1)} ${by.toFixed(1)}`;
  }
  const last = points[points.length - 1];
  d += ` L${last[0]} ${last[1]}`;
  return d;
}

/** Hero network: six lines run in parallel through the CODA interchange, then fan out. */
export const heroLines: { id: string; pts: Pt[] }[] = [
  { id: "l1", pts: [[-20, 120], [940, 120], [1080, 260], [1080, 560], [940, 700], [940, 920]] },
  { id: "l2", pts: [[1108, -20], [1108, 920]] },
  { id: "l3", pts: [[1620, 80], [1256, 80], [1136, 200], [1136, 540], [1296, 700], [1296, 920]] },
  { id: "l4", pts: [[1620, 120], [1300, 120], [1164, 256], [1164, 520], [1384, 740], [1620, 740]] },
  { id: "l5", pts: [[1620, 160], [1332, 160], [1192, 300], [1192, 500], [1352, 660], [1620, 660]] },
  { id: "l6", pts: [[1620, 200], [1350, 200], [1220, 330], [1220, 470], [1350, 600], [1620, 600]] },
];

export const heroStations: { x: number; y: number; line: string; label?: string; anchor?: "start" | "end" | "middle"; dy?: number }[] = [
  { x: 220, y: 120, line: "l1", label: "SYS.CORE.INIT", anchor: "middle", dy: -26 },
  { x: 600, y: 120, line: "l1" },
  { x: 1108, y: 70, line: "l2" },
  { x: 1108, y: 800, line: "l2", label: "V 1.0.9", anchor: "start", dy: 5 },
  { x: 1460, y: 80, line: "l3" },
  { x: 1296, y: 840, line: "l3" },
  { x: 1520, y: 740, line: "l4" },
  { x: 1500, y: 660, line: "l5", label: "DATA.STREAM.SYNC", anchor: "middle", dy: -24 },
  { x: 1500, y: 200, line: "l6" },
  { x: 940, y: 840, line: "l1" },
];

/**
 * Dense samples along the same rounded route `roundedPath` draws, ~`step` units apart,
 * with the unit normal at each sample. Used by the particle streams.
 */
export function sampleRoute(points: Pt[], radius = 44, step = 3) {
  const out: number[] = [];
  const push = (x: number, y: number, tx: number, ty: number) => {
    const l = Math.hypot(tx, ty) || 1;
    out.push(x, y, -ty / l, tx / l);
  };
  const line = (ax: number, ay: number, bx: number, by: number) => {
    const len = Math.hypot(bx - ax, by - ay);
    const n = Math.max(1, Math.round(len / step));
    for (let i = 0; i < n; i++) push(ax + ((bx - ax) * i) / n, ay + ((by - ay) * i) / n, bx - ax, by - ay);
  };
  const quad = (ax: number, ay: number, cx: number, cy: number, bx: number, by: number) => {
    const len = (Math.hypot(cx - ax, cy - ay) + Math.hypot(bx - cx, by - cy)) * 0.9;
    const n = Math.max(2, Math.round(len / step));
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const mt = 1 - t;
      const x = mt * mt * ax + 2 * mt * t * cx + t * t * bx;
      const y = mt * mt * ay + 2 * mt * t * cy + t * t * by;
      push(x, y, 2 * mt * (cx - ax) + 2 * t * (bx - cx), 2 * mt * (cy - ay) + 2 * t * (by - cy));
    }
  };

  let [sx, sy] = points[0];
  for (let i = 1; i < points.length - 1; i++) {
    const [px, py] = points[i - 1];
    const [cx, cy] = points[i];
    const [nx, ny] = points[i + 1];
    const inLen = Math.hypot(cx - px, cy - py);
    const outLen = Math.hypot(nx - cx, ny - cy);
    const r = Math.min(radius, inLen / 2, outLen / 2);
    const ax = cx - ((cx - px) / inLen) * r;
    const ay = cy - ((cy - py) / inLen) * r;
    const bx = cx + ((nx - cx) / outLen) * r;
    const by = cy + ((ny - cy) / outLen) * r;
    line(sx, sy, ax, ay);
    quad(ax, ay, cx, cy, bx, by);
    sx = bx;
    sy = by;
  }
  const [ex, ey] = points[points.length - 1];
  line(sx, sy, ex, ey);
  push(ex, ey, ex - sx, ey - sy);
  return new Float32Array(out);
}
