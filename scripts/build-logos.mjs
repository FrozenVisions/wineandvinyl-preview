/**
 * Builds hand-drawn Wine & Vinyl logo lockups.
 * Symbols are constructed from uneven curves (not stock icon shapes).
 * Wordmarks are set from open-license handwriting fonts and outlined,
 * with a little hand-placed drift so they are not a straight typeset line.
 */
import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "logos");
const jsDir = path.join(root, "js");
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(jsDir, { recursive: true });

const INK = "#1C1214";
const WINE = "#7A2432";
const PAPER = "#F4EBDD";
const VINYL = "#141414";
const GROOVE = "#C4BDB4";
const CORK = "#D9BC8C";
const PORE = "#8C6239";

const caveat = opentype.parse(fs.readFileSync(path.join(root, "scripts/fonts/Caveat-Bold.ttf")));
const scriptFont = opentype.parse(fs.readFileSync(path.join(root, "scripts/fonts/OoohBaby-Regular.ttf")));

const VB = "0 0 780 220";

function n(v) {
  return Number(v).toFixed(2);
}

function smoothClosed(pts) {
  const count = pts.length;
  let d = `M ${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < count; i++) {
    const p0 = pts[(i - 1 + count) % count];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % count];
    const p3 = pts[(i + 2) % count];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${n(c1x)} ${n(c1y)}, ${n(c2x)} ${n(c2y)}, ${n(p2[0])} ${n(p2[1])}`;
  }
  return `${d} Z`;
}

function smoothOpen(pts) {
  const count = pts.length;
  let d = `M ${n(pts[0][0])} ${n(pts[0][1])}`;
  for (let i = 0; i < count - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(count - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${n(c1x)} ${n(c1y)}, ${n(c2x)} ${n(c2y)}, ${n(p2[0])} ${n(p2[1])}`;
  }
  return d;
}

function organicLoop(cx, cy, rx, ry, seed, wobble, count = 52) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const drift =
      Math.sin(a * 2 + seed) * wobble +
      Math.sin(a * 3 + seed * 1.4) * wobble * 0.48;
    pts.push([
      cx + Math.cos(seed * 0.35) * wobble * 0.12 + Math.cos(a) * (rx + drift),
      cy + Math.sin(seed * 0.2) * wobble * 0.1 + Math.sin(a) * (ry + drift * 0.9),
    ]);
  }
  return smoothClosed(pts);
}

function organicArc(cx, cy, rx, ry, a0, a1, seed, wobble, count = 28) {
  const pts = [];
  for (let i = 0; i <= count; i++) {
    const t = i / count;
    const a = a0 + (a1 - a0) * t;
    const drift = Math.sin(a * 2 + seed) * wobble + Math.sin(a * 5 + seed) * wobble * 0.35;
    pts.push([cx + Math.cos(a) * (rx + drift), cy + Math.sin(a) * (ry + drift)]);
  }
  return smoothOpen(pts);
}

function bezierPoint(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return [
    mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0],
    mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1],
  ];
}

function bezierSlice(p0, p1, p2, p3, t0, t1, steps = 10) {
  const pts = [];
  for (let i = 0; i <= steps; i++) pts.push(bezierPoint(p0, p1, p2, p3, t0 + ((t1 - t0) * i) / steps));
  return pts;
}

function sampleCubic(p0, p1, p2, p3, steps = 22) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    pts.push([
      mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0],
      mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1],
    ]);
  }
  return pts;
}

function brushFromPoints(pts, widthAt) {
  const left = [];
  const right = [];
  for (let i = 0; i < pts.length; i++) {
    const prev = pts[Math.max(0, i - 1)];
    const next = pts[Math.min(pts.length - 1, i + 1)];
    let dx = next[0] - prev[0];
    let dy = next[1] - prev[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const px = -dy;
    const py = dx;
    const w = widthAt(i / (pts.length - 1));
    left.push([pts[i][0] + px * w, pts[i][1] + py * w]);
    right.push([pts[i][0] - px * w, pts[i][1] - py * w]);
  }
  return smoothClosed(left.concat(right.reverse()));
}

function brushCubic(p0, p1, p2, p3, widthAt, steps = 24) {
  return brushFromPoints(sampleCubic(p0, p1, p2, p3, steps), widthAt);
}

function fill(cls, color, d, extra = "") {
  return `<path class="${cls}" fill="${color}" ${extra} d="${d}"/>`;
}

function line(cls, color, d, width) {
  return `<path class="${cls}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"/>`;
}

function record(cx, cy, r, seed, { label = 0.3 } = {}) {
  const disc = fill("vinyl", VINYL, organicLoop(cx, cy, r, r * 0.985, seed, r * 0.018));
  const rim = line("ink-line", INK, organicLoop(cx, cy, r * 1.01, r * 0.995, seed + 0.4, r * 0.02), 1.7);
  const grooves = [0.8, 0.66, 0.52].map((k, i) => {
    const ox = Math.cos(seed + i) * 0.7;
    const oy = Math.sin(seed + i * 1.7) * 0.6;
    return line(
      "groove",
      GROOVE,
      organicLoop(cx + ox, cy + oy, r * k, r * k * 0.98, seed + i * 0.8, r * 0.012),
      1.15,
    );
  }).join("");
  const lab = fill("paper", PAPER, organicLoop(cx + 0.4, cy + 0.3, r * label, r * label * 0.96, seed + 2, r * 0.01));
  const hole = fill("wine", WINE, organicLoop(cx + 0.2, cy + 0.4, r * 0.075, r * 0.072, seed + 3, r * 0.012));
  const shine = line(
    "shine",
    "#F7F1E8",
    organicArc(cx, cy, r * 0.72, r * 0.7, -2.15, -0.85, seed + 5, 0.6, 16),
    1.6,
  );
  return `${disc}${rim}${grooves}${shine}${lab}${hole}`;
}

function glassFoot(cx, cy, rx) {
  const d = `M ${n(cx - rx)} ${n(cy)}
    C ${n(cx - rx * 0.72)} ${n(cy - 7.2)}, ${n(cx - rx * 0.1)} ${n(cy - 8.4)}, ${n(cx + rx * 0.42)} ${n(cy - 5.6)}
    C ${n(cx + rx * 0.86)} ${n(cy - 3.1)}, ${n(cx + rx * 1.02)} ${n(cy + 1.4)}, ${n(cx + rx * 0.92)} ${n(cy + 3.2)}
    C ${n(cx + rx * 0.4)} ${n(cy + 8.6)}, ${n(cx - rx * 0.48)} ${n(cy + 7.4)}, ${n(cx - rx)} ${n(cy)} Z`;
  return fill("ink", INK, d);
}

function symbolGlass() {
  const cx = 108;
  const cy = 86;
  const r = 52;
  const disc = record(cx, cy, r, 1.15);
  const rim = line(
    "ink-line",
    INK,
    organicArc(cx - 1, cy - r * 0.62, r * 0.78, r * 0.2, Math.PI * 0.98, Math.PI * 2.08, 0.7, 0.7, 22),
    2.5,
  );
  const bowlLip = line(
    "ink-line",
    INK,
    organicArc(cx, cy, r + 3.2, r * 0.99, Math.PI * 0.72, Math.PI * 2.38, 1.8, 1.15, 36),
    2.35,
  );
  const stem = fill(
    "ink",
    INK,
    brushCubic(
      [cx - 1.5, cy + r - 1],
      [cx + 5, cy + r + 16],
      [cx - 6, cy + r + 30],
      [cx + 1, cy + r + 46],
      (t) => 2.15 + Math.sin(t * 4.2) * 0.45,
    ),
  );
  const foot = glassFoot(cx + 1, cy + r + 50, 34);
  return `${disc}${bowlLip}${rim}${stem}${foot}`;
}

function leaf(x, y, rot, scale) {
  const d = "M 0.4 0.2 C 7.2 -7.4, 16.4 -6.2, 20.6 -0.4 C 16.8 7.6, 7.4 6.4, 0.2 0.6 Z";
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${n(scale)})">
    <path class="paper ink-line" fill="${PAPER}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round" d="${d}"/>
    <path class="ink-line" fill="none" stroke="${INK}" stroke-width="0.8" d="M 1 0.2 C 8 0.4, 14 0.1, 19 0"/>
  </g>`;
}

function grape(x, y, r, seed) {
  return `<path class="wine ink-line" fill="${WINE}" stroke="${INK}" stroke-width="1.25" d="${organicLoop(x, y, r, r * 0.94, seed, r * 0.07)}"/>`;
}

function symbolVine() {
  const cx = 112;
  const cy = 104;
  const r = 58;
  const disc = record(cx, cy, r, 2.2, { label: 0.34 });
  const vinePts = [
    ...sampleCubic([46, 176], [58, 146], [70, 132], [86, 118], 10),
    ...sampleCubic([86, 118], [98, 104], [112, 96], [124, 108], 8).slice(1),
  ];
  const vine = fill("ink", INK, brushFromPoints(vinePts, (t) => 1.55 + Math.sin(t * 6) * 0.35));
  const vineOnLabel = fill(
    "ink",
    INK,
    brushCubic([118, 112], [126, 96], [108, 86], [96, 98], (t) => 1.35 + Math.sin(t * 5) * 0.3),
  );
  const leaves = [
    leaf(92, 92, -36, 1.05),
    leaf(124, 90, 28, 0.92),
    leaf(78, 124, -8, 0.78),
  ].join("");
  const grapes = [
    grape(132, 122, 8.2, 1),
    grape(144, 116, 7.1, 2),
    grape(138, 132, 7.6, 3),
    grape(150, 128, 6.2, 4),
    grape(126, 132, 6.4, 5),
    grape(144, 136, 5.6, 6),
  ].join("");
  const tendril = line(
    "ink-line",
    INK,
    organicArc(150, 112, 10, 8, 0.4, 3.4, 2.2, 0.45, 14),
    1.3,
  );
  return `${disc}${vine}${vineOnLabel}${leaves}${grapes}${tendril}`;
}

function symbolTonearm() {
  const cx = 72;
  const cy = 124;
  const r = 50;
  const disc = record(cx, cy, r, 0.65);
  const p0 = [108, 112];
  const p1 = [136, 96];
  const p2 = [164, 80];
  const p3 = [196, 66];
  const body = brushFromPoints(bezierSlice(p0, p1, p2, p3, 0, 1, 28), (t) => {
    if (t < 0.06) return 1.15;
    if (t < 0.2) return 5.2 + Math.sin(t * 12) * 0.2;
    if (t < 0.4) return 5.4 + ((t - 0.2) / 0.2) * 8.2;
    if (t < 0.86) return 13.4 + Math.sin(t * 9) * 0.4;
    return 12.4 - ((t - 0.86) / 0.14) * 2.2;
  });
  const cap = brushFromPoints(bezierSlice(p0, p1, p2, p3, 0.07, 0.24, 8), () => 3.15);
  const bottleFill = fill("paper", PAPER, body);
  const capsule = fill("wine", WINE, cap);
  const bottleStroke = line("ink-line", INK, body, 1.7);
  const stylus = fill("ink", INK, "M 104.2 117.2 L 112.4 107.6 L 99.6 109.4 Z");
  const weight = fill("ink", INK, organicLoop(200, 62, 6.2, 5.6, 1.4, 0.35));
  return `${disc}${bottleFill}${capsule}${bottleStroke}${stylus}${weight}`;
}

function livelyText(font, text, x, y, size, drift = 1, stroke = 0) {
  let cursor = x;
  const parts = [];
  let index = 0;
  const strokeAttr = stroke ? ` stroke="${INK}" stroke-width="${stroke}" stroke-linejoin="round"` : "";
  for (const ch of text) {
    const w = font.getAdvanceWidth(ch, size);
    const dy = Math.sin(index * 0.85 + x * 0.01) * drift;
    const rot = Math.sin(index * 1.17) * (stroke ? 0.4 : 1.35);
    const glyph = font.getPath(ch, 0, 0, size);
    const d = glyph.toPathData(2);
    if (d) {
      parts.push(
        `<g transform="translate(${n(cursor)} ${n(y + dy)}) rotate(${n(rot)})"><path class="ink" fill="${INK}" fill-rule="nonzero"${strokeAttr} d="${d}"/></g>`,
      );
    }
    cursor += w;
    index += 1;
  }
  return { svg: parts.join(""), width: cursor - x };
}

function wordmark(font, text, x, y, size) {
  return livelyText(font, text, x, y, size, 0.85).svg;
}

function underline(x1, x2, y) {
  return fill(
    "wine",
    WINE,
    brushCubic(
      [x1, y],
      [x1 + (x2 - x1) * 0.35, y + 5],
      [x1 + (x2 - x1) * 0.7, y - 3],
      [x2, y + 1.5],
      (t) => 1.15 + Math.sin(t * Math.PI) * 0.7,
    ),
  );
}

function lockup(symbol, font, size, y, withLine) {
  const text = livelyText(font, "Wine & Vinyl", 214, y, size, 0.9);
  const rule = withLine ? underline(214, 214 + text.width * 0.92, y + 16) : "";
  return `${symbol}${text.svg}${rule}`;
}

function lowestPoint(glyphPath) {
  let best = null;
  for (const cmd of glyphPath.commands) {
    if (cmd.y == null || cmd.x == null) continue;
    if (cmd.type === "M" || cmd.type === "L" || cmd.type === "Q" || cmd.type === "C") {
      if (!best || cmd.y > best.y) best = { x: cmd.x, y: cmd.y };
    }
  }
  return best;
}

function symbolNeedleWordmark() {
  const size = 104;
  const y = 112;
  const wine = livelyText(scriptFont, "Wine", 0, y, size, 0.1, 0.7);
  const ampX = wine.width + 14;
  const ampGlyph = scriptFont.getPath("&", ampX, y, size);
  const amp = `<path class="ink" fill="${INK}" fill-rule="nonzero" stroke="${INK}" stroke-width="0.7" stroke-linejoin="round" d="${ampGlyph.toPathData(2)}"/>`;
  const tail = lowestPoint(ampGlyph) || { x: ampX + 24, y: y + 8 };
  const tipX = tail.x + 1.5;
  const tipY = tail.y + 26;
  const needle = fill(
    "ink",
    INK,
    brushCubic(
      [tail.x, tail.y - 2],
      [tail.x + 0.5, tail.y + 8],
      [tipX, tipY - 8],
      [tipX, tipY],
      (t) => 1.7 - t * 1.25,
    ),
  );
  const grooves = [0, 1, 2].map((i) =>
    line(
      "ink-line",
      INK,
      organicArc(tipX + 2, tipY + 2, 12 + i * 7, 4.2 + i * 1.5, Math.PI * 0.15, Math.PI * 0.95, 0.4 + i, 0.28, 14),
      1.2,
    ),
  ).join("");
  const ampW = scriptFont.getAdvanceWidth("&", size);
  const vinyl = livelyText(scriptFont, "Vinyl", ampX + ampW + 16, y, size, 0.1, 0.7);
  const width = ampX + ampW + 6 + vinyl.width;
  const shift = (780 - width) / 2;
  return `<g transform="translate(${n(shift)} 0)">${wine.svg}${amp}${needle}${grooves}${vinyl.svg}</g>`;
}

function ringText(font, text, cx, cy, radius, fontSize, centerDeg, dir) {
  const chars = [...text];
  const widths = chars.map((ch) => font.getAdvanceWidth(ch, fontSize) * 1.04);
  const total = widths.reduce((a, b) => a + b, 0);
  const center = (centerDeg * Math.PI) / 180;
  let angle = center - (dir * total) / radius / 2;
  const parts = [];
  chars.forEach((ch, i) => {
    const w = widths[i];
    const delta = w / radius;
    const mid = angle + (dir * delta) / 2;
    const x = cx + Math.cos(mid) * radius;
    const y = cy + Math.sin(mid) * radius;
    const glyph = font.getPath(ch, 0, 0, fontSize);
    const bb = glyph.getBoundingBox();
    const d = glyph.toPathData(2);
    if (d) {
      const gx = (bb.x1 + bb.x2) / 2;
      const gy = (bb.y1 + bb.y2) / 2;
      parts.push(
        `<g transform="translate(${n(x - gx)} ${n(y - gy)})"><path class="ink" fill="${INK}" fill-rule="nonzero" d="${d}"/></g>`,
      );
    }
    angle += dir * delta;
  });
  return parts.join("");
}

function symbolStamp() {
  const cx = 110;
  const cy = 110;
  const arcs = [
    [-0.95, 0.95],
    [2.15, 4.05],
  ];
  const outer = arcs.map((a, i) =>
    line("ink-line", INK, organicArc(cx, cy, 98, 94, a[0], a[1], 0.4 + i, 1.1, 20), 2.6),
  ).join("");
  const inner = arcs.map((a, i) =>
    line("ink-line", INK, organicArc(cx, cy, 86, 82, a[0] + 0.08, a[1] - 0.08, 1.1 + i, 0.7, 16), 1.25),
  ).join("");
  const top = ringText(caveat, "WINE & VINYL", cx, cy, 74, 16, -90, 1);
  const bottom = ringText(caveat, "SOMERSET", cx, cy, 76, 15, 90, -1);
  const disc = record(cx, cy, 30, 4.2, { label: 0.34 });
  const ticks = [
    fill("wine", WINE, organicLoop(cx - 90, cy + 1, 2.4, 2.2, 1, 0.25)),
    fill("wine", WINE, organicLoop(cx + 88, cy - 1, 2.3, 2.5, 2, 0.25)),
  ].join("");
  return `${outer}${inner}${disc}${top}${bottom}${ticks}`;
}

function symbolCork() {
  const cx = 58;
  const cy = 110;
  const ry = 46;
  const body = `M ${n(cx + 10)} ${n(cy - ry + 6)}
    C ${n(cx + 46)} ${n(cy - ry - 2)}, ${n(cx + 92)} ${n(cy - ry + 4)}, ${n(cx + 118)} ${n(cy - 30)}
    C ${n(cx + 132)} ${n(cy - 8)}, ${n(cx + 128)} ${n(cy + 24)}, ${n(cx + 114)} ${n(cy + 36)}
    C ${n(cx + 86)} ${n(cy + ry + 6)}, ${n(cx + 40)} ${n(cy + ry + 2)}, ${n(cx + 12)} ${n(cy + ry - 8)}
    C ${n(cx + 2)} ${n(cy + 16)}, ${n(cx + 1)} ${n(cy - 18)}, ${n(cx + 10)} ${n(cy - ry + 6)} Z`;
  const corkBody = `<path class="cork ink-line" fill="${CORK}" stroke="${INK}" stroke-width="2.1" stroke-linejoin="round" d="${body}"/>`;
  const pores = [
    [78, -16, 1.8],
    [96, -4, 1.5],
    [88, 12, 2],
    [112, 6, 1.4],
    [70, 8, 1.5],
    [108, -18, 1.3],
    [120, 16, 1.3],
    [100, 20, 1.2],
  ].map(([x, y, r], i) => fill("pore", PORE, organicLoop(cx + x, cy + y, r, r * 0.8, i + 1, 0.2))).join("");
  const grain = [0, 1, 2].map((i) =>
    line(
      "pore",
      PORE,
      organicArc(cx + 78 + i * 16, cy + 1, 6, 30, -1.15, 1.15, i + 0.4, 0.45, 12),
      1,
    ),
  ).join("");
  const face = fill("vinyl", VINYL, organicLoop(cx + 4, cy + 1, 20, ry - 4, 2.5, 0.8));
  const faceRim = line("ink-line", INK, organicLoop(cx + 4, cy + 1, 20.6, ry - 3.2, 2.8, 0.7), 1.6);
  const g1 = line("groove", GROOVE, organicLoop(cx + 4, cy + 1, 14, 32, 1.1, 0.45), 1.1);
  const g2 = line("groove", GROOVE, organicLoop(cx + 3.5, cy + 1.5, 9, 21, 1.6, 0.35), 1);
  const label = fill("paper", PAPER, organicLoop(cx + 4, cy + 1, 5.4, 11, 2, 0.3));
  const hole = fill("wine", WINE, organicLoop(cx + 4.2, cy + 1.2, 1.8, 3.2, 1, 0.15));
  return `${corkBody}${grain}${pores}${face}${faceRim}${g1}${g2}${label}${hole}`;
}

function xmlEscape(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function svgDocument(title, desc, body) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB}" role="img">
  <title>${xmlEscape(title)}</title>
  <desc>${xmlEscape(desc)}</desc>
  ${body}
</svg>
`;
}

const logos = [
  {
    id: "glass",
    file: "01-glass-and-groove",
    name: "Glass & Groove",
    description: "A wine glass whose bowl is a spinning record.",
    body: lockup(symbolGlass(), caveat, 78, 124, true),
  },
  {
    id: "vine",
    file: "02-vine-label",
    name: "Vine Label",
    description: "A grapevine growing across the label of a record.",
    body: lockup(symbolVine(), caveat, 78, 124, false),
  },
  {
    id: "tonearm",
    file: "03-bottle-tonearm",
    name: "Bottle Tonearm",
    description: "A wine bottle shaped into the tonearm, needle on the disc.",
    body: lockup(symbolTonearm(), caveat, 74, 128, false),
  },
  {
    id: "needle",
    file: "04-needle-ampersand",
    name: "Needle Ampersand",
    description: "A script wordmark whose ampersand drops like a needle.",
    body: symbolNeedleWordmark(),
  },
  {
    id: "stamp",
    file: "05-cellar-stamp",
    name: "Cellar Stamp",
    description: "An imperfect ink stamp with a record pressed in the centre.",
    body: lockup(symbolStamp(), caveat, 72, 128, false),
  },
  {
    id: "cork",
    file: "06-cork-and-groove",
    name: "Cork & Groove",
    description: "A wine cork seen end-on, the face cut as a record.",
    body: lockup(symbolCork(), caveat, 76, 126, true),
  },
];

const embedded = {};
for (const logo of logos) {
  const title = `Wine & Vinyl — ${logo.name}`;
  const desc = logo.description;
  const xml = svgDocument(title, desc, logo.body);
  const filePath = path.join(outDir, `${logo.file}.svg`);
  fs.writeFileSync(filePath, xml);
  embedded[logo.id] = xml.replace(/^<\?xml[^>]*>\s*/, "");

  const resvg = new Resvg(xml, {
    fitTo: { mode: "width", value: 1024 },
    background: "rgba(0,0,0,0)",
    font: { loadSystemFonts: false },
  });
  const rendered = resvg.render();
  const png = rendered.asPng();
  fs.writeFileSync(path.join(outDir, `${logo.file}.png`), png);
  console.log(`${logo.file}.png`, rendered.width, "x", rendered.height, png.length, "bytes");
}

const favicon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img">
  <title>Wine &amp; Vinyl</title>
  <rect width="64" height="64" rx="8" fill="#3C1219"/>
  <circle cx="32" cy="30" r="16" fill="#141414"/>
  <circle cx="32" cy="30" r="16.6" fill="none" stroke="#F4EBDD" stroke-width="1.2"/>
  <circle cx="32" cy="30" r="10" fill="none" stroke="#C4BDB4" stroke-width="0.8"/>
  <circle cx="32" cy="30" r="4.2" fill="#F4EBDD"/>
  <circle cx="32" cy="30" r="1.5" fill="#E7B4BE"/>
  <path d="M32 46 L32 54" stroke="#F4EBDD" stroke-width="1.6" stroke-linecap="round"/>
  <path d="M22 56 H42" stroke="#F4EBDD" stroke-width="1.6" stroke-linecap="round"/>
</svg>
`;
fs.writeFileSync(path.join(root, "favicon.svg"), favicon);

const meta = logos.map(({ id, file, name, description }) => ({ id, file, name, description }));
const brandJs = `/* Generated by scripts/build-logos.mjs. Do not edit by hand. */
(function () {
  var KEY = "wv-logo";
  var ORDER = ${JSON.stringify(meta.map((m) => m.id))};
  var META = ${JSON.stringify(Object.fromEntries(meta.map((m) => [m.id, m])))};
  var LOGOS = ${JSON.stringify(embedded)};
  function current() {
    try {
      var id = localStorage.getItem(KEY);
      if (id && LOGOS[id]) return id;
    } catch (e) {}
    return "glass";
  }
  function paint(svgText) {
    var wrap = document.createElement("div");
    wrap.innerHTML = svgText;
    var svg = wrap.querySelector("svg");
    if (!svg) return null;
    svg.setAttribute("aria-hidden", "true");
    svg.removeAttribute("role");
    return svg;
  }
  function mount(scope) {
    var root = scope || document;
    var id = current();
    root.querySelectorAll("[data-logo-mount]").forEach(function (el) {
      el.replaceChildren();
      var svg = paint(LOGOS[id]);
      if (svg) el.appendChild(svg);
    });
  }
  function apply(id) {
    if (!LOGOS[id]) return;
    try { localStorage.setItem(KEY, id); } catch (e) {}
    mount(document);
    document.dispatchEvent(new CustomEvent("wv-logo", { detail: { id: id } }));
  }
  window.WineVinylBrand = {
    order: ORDER,
    meta: META,
    logos: LOGOS,
    current: current,
    mount: mount,
    apply: apply
  };
})();
`;
fs.writeFileSync(path.join(jsDir, "brand.js"), brandJs);

const sheet = `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <style>
    body { margin: 0; background: #222; font-family: Georgia, serif; }
    h1 { color: #F6F1E8; font-weight: 500; padding: 24px 24px 0; }
    .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; padding: 12px 24px 28px; }
    .stage { min-height: 180px; display: grid; place-items: center; padding: 18px; }
    .stage svg { width: min(100%, 640px); height: auto; }
    .light { background: #F6F1E8; }
    .dark { background: #241016; }
    .dark .ink { fill: #F6F0E6; }
    .dark .ink-line { stroke: #F6F0E6; }
    .dark .wine { fill: #E7B4BE; }
    .dark .paper { fill: #3A2228; }
    .dark .vinyl { fill: #0C0C0C; }
    .dark .groove { stroke: #D5CFC7; }
    .dark .shine { stroke: #F7F1E8; }
    .dark .cork { fill: #E7D0A4; }
    .dark .pore { fill: #F0D7B0; stroke: #F0D7B0; }
    figcaption { color: #F6F1E8; padding: 0 24px; }
  </style>
</head>
<body>
  <h1>Wine &amp; Vinyl logo studies</h1>
  ${logos.map((logo) => `<figure>
    <figcaption>${logo.name} — ${logo.description}</figcaption>
    <div class="pair">
      <div class="stage light">${embedded[logo.id]}</div>
      <div class="stage dark">${embedded[logo.id]}</div>
    </div>
  </figure>`).join("")}
</body>
</html>`;
fs.writeFileSync(path.join(root, "scripts", "logo-sheet.html"), sheet);
console.log("wrote", logos.length, "logos");
