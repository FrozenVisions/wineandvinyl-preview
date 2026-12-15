import fs from "node:fs";
import path from "node:path";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "logos");
fs.mkdirSync(outDir, { recursive: true });

const INK = "#1A1410";
const WINE = "#6B1D2A";
const PAPER = "#F4EFE4";
const VINYL = "#14110F";
const GROOVE = "#B7A894";
const CREAM = "#F3E6D0";

const VB_W = 620;
const VB_H = 176;

function rng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s / 2147483647) * 2 - 1;
  };
}

function n(v) {
  return Number(v).toFixed(2);
}

function organicLoop(cx, cy, rx, ry, rnd, wobble) {
  const steps = 24;
  const pts = [];
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const j = 1 + rnd() * (wobble / ((rx + ry) / 2));
    pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]);
  }
  return `M ${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join(" L ")} Z`;
}

function halfCap(cx, cy, dirx, diry, w, fromLeft) {
  const len = Math.hypot(dirx, diry) || 1;
  const tx = dirx / len;
  const ty = diry / len;
  const lx = ty;
  const ly = -tx;
  const start = Math.atan2(fromLeft ? ly : -ly, fromLeft ? lx : -lx);
  const pts = [];
  for (let i = 0; i <= 5; i++) {
    const a = start + (Math.PI * i) / 5;
    pts.push([cx + Math.cos(a) * w, cy + Math.sin(a) * w]);
  }
  return pts;
}

function ribbon(points, base) {
  if (points.length < 2) return "";
  const widths = points.map((_, i) => {
    const t = points.length === 1 ? 0.5 : i / (points.length - 1);
    return base * (0.84 + 0.2 * Math.sin(t * 5.4 + 0.6));
  });
  const left = [];
  const right = [];
  for (let i = 0; i < points.length; i++) {
    const prev = points[Math.max(0, i - 1)];
    const next = points[Math.min(points.length - 1, i + 1)];
    let tx = next[0] - prev[0];
    let ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    tx /= len;
    ty /= len;
    const w = widths[i];
    left.push([points[i][0] + ty * w, points[i][1] - tx * w]);
    right.push([points[i][0] - ty * w, points[i][1] + tx * w]);
  }
  const end = points[points.length - 1];
  const start = points[0];
  const endDir = [end[0] - points[points.length - 2][0], end[1] - points[points.length - 2][1]];
  const startDir = [points[1][0] - start[0], points[1][1] - start[1]];
  const ring = [
    ...left,
    ...halfCap(end[0], end[1], endDir[0], endDir[1], widths[widths.length - 1], true),
    ...right.reverse(),
    ...halfCap(start[0], start[1], -startDir[0], -startDir[1], widths[0], true),
  ];
  return `M ${ring.map((p) => `${n(p[0])} ${n(p[1])}`).join(" L ")} Z`;
}

function pathEl(cls, fill, d, extra = "") {
  return `<path class="${cls}" fill="${fill}" ${extra} d="${d}"/>`;
}

function strokePaths(points, base, rnd, amp = 0.8) {
  const pts = points.map(([x, y], i) => {
    const edge = i === 0 || i === points.length - 1 ? 0.15 : 1;
    return [x + rnd() * amp * edge, y + rnd() * amp * edge];
  });
  return pathEl("ink", INK, ribbon(pts, base));
}

function quad(a, b, c, steps = 8) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const m = 1 - t;
    pts.push([
      m * m * a[0] + 2 * m * t * b[0] + t * t * c[0],
      m * m * a[1] + 2 * m * t * b[1] + t * t * c[1],
    ]);
  }
  return pts;
}

function record(cx, cy, r, rnd) {
  const disc = organicLoop(cx, cy, r, r * 0.96, rnd, r * 0.04);
  const label = organicLoop(cx, cy, r * 0.32, r * 0.3, rnd, r * 0.02);
  const hole = organicLoop(cx + rnd() * 0.4, cy + rnd() * 0.4, r * 0.075, r * 0.07, rnd, 0.35);
  let grooves = "";
  for (const k of [0.8, 0.64, 0.5]) {
    const rr = r * k;
    const pts = [];
    const start = 0.4;
    const end = Math.PI * 1.82;
    for (let i = 0; i <= 18; i++) {
      const a = start + ((end - start) * i) / 18;
      const j = 1 + rnd() * 0.015;
      pts.push([cx + Math.cos(a) * rr * j, cy + Math.sin(a) * rr * j]);
    }
    grooves += `<path class="groove" fill="none" stroke="${GROOVE}" stroke-width="1.7" stroke-linecap="round" d="M ${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join(" L ")}"/>`;
  }
  return pathEl("vinyl", VINYL, disc) + grooves + pathEl("paper", PAPER, label) + pathEl("wine", WINE, hole);
}

function glyph(name) {
  if (name === "W") {
    return { w: 74, strokes: [[[4, 4], [22, 96]], [[22, 96], [37, 34]], [[37, 34], [52, 96]], [[52, 96], [70, 4]]] };
  }
  if (name === "i") return { w: 22, strokes: [[[11, 34], [11, 96]]], dots: [[11, 14, 5.2]] };
  if (name === "n") {
    return {
      w: 52,
      strokes: [
        [[8, 96], [8, 32]],
        quad([8, 46], [26, 2], [44, 42], 8).concat([[44, 96]]),
      ],
    };
  }
  if (name === "e") {
    return {
      w: 48,
      strokes: [
        quad([40, 44], [6, 16], [4, 58], 7).concat(quad([4, 58], [8, 98], [42, 76], 6)),
        [[8, 52], [38, 48]],
      ],
    };
  }
  if (name === "&") {
    return {
      w: 54,
      strokes: [
        quad([32, 8], [4, 14], [12, 48], 7).concat(quad([12, 48], [30, 18], [40, 30], 5)),
        quad([26, 46], [2, 68], [20, 98], 7).concat(quad([20, 98], [50, 94], [38, 50], 6)),
        [[4, 80], [46, 18]],
      ],
    };
  }
  if (name === "amp-needle") {
    return {
      w: 54,
      strokes: [
        quad([32, 8], [4, 14], [12, 48], 7).concat(quad([12, 48], [30, 18], [40, 30], 5)),
        quad([26, 46], [6, 64], [18, 86], 6),
        [[6, 72], [44, 20]],
      ],
      needle: [[20, 84], [18, 116], [17, 146]],
    };
  }
  if (name === "V") return { w: 56, strokes: [[[4, 4], [28, 96], [52, 4]]] };
  if (name === "y") return { w: 54, strokes: [[[4, 4], [26, 56], [50, 4]], [[26, 56], [16, 104]]] };
  if (name === "l") return { w: 20, strokes: [[[10, 0], [10, 96]]] };
  if (name === " ") return { w: 18, strokes: [] };
  return { w: 16, strokes: [] };
}

function drawGlyph(g, x, y, scale, rnd, weight) {
  const map = (pts) => pts.map(([px, py]) => [x + px * scale, y + py * scale]);
  let out = "";
  for (const stroke of g.strokes) out += strokePaths(map(stroke), weight, rnd, 0.55 * scale);
  if (g.needle) {
    const pts = map(g.needle);
    out += pathEl("ink", INK, ribbon(pts, weight * 0.55));
    const tip = pts[pts.length - 1];
    out += pathEl("ink", INK, organicLoop(tip[0], tip[1] + 2, 1.3, 2.4, rnd, 0.2));
  }
  for (const [dx, dy, r] of g.dots || []) {
    out += pathEl("ink", INK, organicLoop(x + dx * scale, y + dy * scale, r * scale, r * 0.92 * scale, rnd, 0.45));
  }
  return out;
}

function wordmark(chars, x, y, scale, rnd, weight) {
  let cursor = x;
  let out = "";
  let needleTip = null;
  for (const ch of chars) {
    const g = glyph(ch);
    const tilt = rnd() * 2.4;
    const drift = rnd() * 1.6;
    const local = drawGlyph(g, 0, drift, scale, rnd, weight);
    out += `<g transform="translate(${n(cursor)} ${n(y)}) rotate(${n(tilt)} ${n((g.w * scale) / 2)} ${n(48 * scale)})">${local}</g>`;
    if (g.needle) {
      needleTip = { x: cursor + 20 * scale, y: y + drift + 142 * scale };
    }
    cursor += g.w * scale + 1.5;
  }
  return { svg: out, width: cursor - x, needleTip };
}

function openArc(cx, cy, r, a0, a1) {
  const pts = [];
  for (let i = 0; i <= 14; i++) {
    const a = a0 + ((a1 - a0) * i) / 14;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return `M ${pts.map((p) => `${n(p[0])} ${n(p[1])}`).join(" L ")}`;
}

function symbolGlass(rnd) {
  const cx = 78;
  const cy = 62;
  const r = 48;
  const stem = strokePaths(quad([cx, cy + r - 4], [cx - 6, cy + r + 18], [cx + 1, 150], 6), 6.4, rnd, 0.5);
  const foot = organicLoop(cx, 154, 34, 7, rnd, 1);
  const rim = openArc(cx, cy, r + 2, Math.PI * 1.18, Math.PI * 1.82);
  return (
    record(cx, cy, r, rnd) +
    stem +
    pathEl("ink", INK, foot) +
    `<path class="wine" fill="none" stroke="${WINE}" stroke-width="2.8" stroke-linecap="round" d="${rim}"/>`
  );
}

function leaf(x, y, rot, rnd) {
  const body = organicLoop(0, 0, 13, 6.5, rnd, 1.1);
  return `<g transform="translate(${n(x)} ${n(y)}) rotate(${n(rot)})">${pathEl("paper", PAPER, body, `stroke="${INK}" stroke-width="1.3"`)}<path class="ink-line" fill="none" stroke="${INK}" stroke-width="1" d="M -8 0.5 L 9 -0.4"/></g>`;
}

function symbolVine(rnd) {
  const cx = 78;
  const cy = 84;
  const r = 50;
  const vine = strokePaths([[28, 150], [48, 128], [66, 108], [86, 92], [108, 74], [128, 56]], 2.8, rnd, 1);
  const grapes = [[70, 104], [82, 112], [92, 100], [78, 94], [64, 114]]
    .map(([x, y]) => pathEl("wine", WINE, organicLoop(x, y, 6.4, 6, rnd, 0.7), `stroke="${INK}" stroke-width="1"`))
    .join("");
  return record(cx, cy, r, rnd) + vine + leaf(118, 52, -28, rnd) + leaf(52, 118, 36, rnd) + leaf(100, 78, 8, rnd) + grapes;
}

function symbolTonearm(rnd) {
  const cx = 70;
  const cy = 96;
  const r = 46;
  const bottle = `M 112 108 C 128 96, 148 82, 164 70 L 176 64 L 182 76 L 170 84 C 152 96, 132 112, 118 122 Z`;
  const neck = organicLoop(180, 68, 9, 7, rnd, 0.6);
  return (
    record(cx, cy, r, rnd) +
    pathEl("paper", PAPER, bottle, `stroke="${INK}" stroke-width="1.7"`) +
    pathEl("wine", WINE, neck, `stroke="${INK}" stroke-width="1.2"`) +
    pathEl("ink", INK, "M 108 112 L 116 104 L 120 118 Z")
  );
}

function symbolNeedle(rnd) {
  const drawn = wordmark(["W", "i", "n", "e", " ", "amp-needle", " ", "V", "i", "n", "y", "l"], 0, 0, 0.86, rnd, 6.6);
  const tip = drawn.needleTip || { x: 280, y: 130 };
  const grooves = [14, 24, 34]
    .map((dy, i) => `<path class="groove" fill="none" stroke="${GROOVE}" stroke-width="${2.2 - i * 0.35}" stroke-linecap="round" d="${openArc(tip.x, tip.y + dy, 28 - i * 3, 0.2, Math.PI - 0.2)}"/>`)
    .join("");
  const shift = (VB_W - drawn.width) / 2;
  return `<g transform="translate(${n(shift)} 16)">${drawn.svg}${grooves}</g>`;
}

function symbolStamp(rnd) {
  const cx = 86;
  const cy = 86;
  const ring = organicLoop(cx, cy, 72, 68, rnd, 2.8) + " " + organicLoop(cx, cy, 62, 58, rnd, 2.2);
  const ticks = [-0.15, Math.PI - 0.1].map((a) => pathEl("wine", WINE, organicLoop(cx + Math.cos(a) * 67, cy + Math.sin(a) * 63, 3.1, 2.8, rnd, 0.4))).join("");
  return `<path class="ink" fill="${INK}" fill-rule="evenodd" d="${ring}"/>${ticks}${record(cx, cy, 36, rnd)}`;
}

function symbolCork(rnd) {
  const body = organicLoop(112, 92, 46, 24, rnd, 1.5);
  let pores = "";
  for (const [x, y] of [[86, 84], [100, 100], [116, 80], [130, 98], [146, 86], [108, 88], [138, 108]]) {
    pores += pathEl("wine", WINE, organicLoop(x, y, 2.2, 2, rnd, 0.4));
  }
  return (
    pathEl("paper", CREAM, body, `stroke="${INK}" stroke-width="1.8"`) +
    pores +
    record(62, 92, 26, rnd)
  );
}

function xmlEscape(value) {
  return String(value).replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
}

const logos = [
  { id: "glass", file: "01-glass-and-groove", name: "Glass & Groove", description: "A wine glass whose bowl is a spinning record.", seed: 11, symbol: symbolGlass },
  { id: "vine", file: "02-vine-label", name: "Vine Label", description: "A grapevine growing across the label of a record.", seed: 27, symbol: symbolVine },
  { id: "tonearm", file: "03-bottle-tonearm", name: "Bottle Tonearm", description: "A wine bottle shaped into the tonearm, needle on the disc.", seed: 43, symbol: symbolTonearm },
  { id: "needle", file: "04-needle-ampersand", name: "Needle Ampersand", description: "A hand-lettered wordmark whose ampersand drops like a needle.", seed: 61, symbol: symbolNeedle, bare: true },
  { id: "stamp", file: "05-cellar-stamp", name: "Cellar Stamp", description: "An imperfect ink stamp with a record pressed in the centre.", seed: 79, symbol: symbolStamp },
  { id: "cork", file: "06-cork-and-groove", name: "Cork & Groove", description: "A wine cork seen end-on, the face cut as a record.", seed: 97, symbol: symbolCork },
];

function lockup(logo) {
  const rnd = rng(logo.seed);
  const symbol = logo.symbol(rnd);
  let word = "";
  if (!logo.bare) {
    const drawn = wordmark(["W", "i", "n", "e", " ", "&", " ", "V", "i", "n", "y", "l"], 200, 26, 0.7, rng(logo.seed + 3), 6.8);
    word = drawn.svg;
    console.log(logo.id, "word width", drawn.width.toFixed(0), "end", (168 + drawn.width).toFixed(0));
  }
  const filterId = `bleed-${logo.id}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VB_W} ${VB_H}" role="img">
  <title>${xmlEscape(logo.name)}</title>
  <desc>${xmlEscape(logo.description)}</desc>
  <filter id="${filterId}" x="-2%" y="-6%" width="106%" height="116%">
    <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="${logo.seed}" result="n"/>
    <feDisplacementMap in="SourceGraphic" in2="n" scale="0.45" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <g filter="url(#${filterId})">${symbol}${word}</g>
</svg>`;
}

const embedded = {};
for (const logo of logos) {
  const svg = lockup(logo);
  fs.writeFileSync(path.join(outDir, `${logo.file}.svg`), svg);
  const png = new Resvg(svg, {
    fitTo: { mode: "width", value: 1024 },
    background: "rgba(0,0,0,0)",
  }).render();
  fs.writeFileSync(path.join(outDir, `${logo.file}.png`), png.asPng());
  embedded[logo.id] = svg.replace(/^<\?xml[^>]*>\s*/, "");
  console.log(logo.file, png.width, "x", png.height);
}

const favicon = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="4" fill="${WINE}"/>
  ${record(32, 28, 16, rng(4))}
  ${strokePaths([[32, 42], [32, 54]], 2.6, rng(5), 0.2)}
  <ellipse cx="32" cy="55" rx="11" ry="2.6" fill="${INK}"/>
</svg>`;
fs.writeFileSync(path.join(root, "favicon.svg"), favicon);

const meta = Object.fromEntries(logos.map((logo) => [logo.id, {
  id: logo.id,
  file: logo.file,
  name: logo.name,
  description: logo.description,
}]));

const brand = `/* Generated by scripts/build-logos.mjs. Hand-inked lockups, not a script font. */
(function () {
  var KEY = "wv-logo";
  var ORDER = ${JSON.stringify(logos.map((logo) => logo.id))};
  var META = ${JSON.stringify(meta)};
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
fs.writeFileSync(path.join(root, "js", "brand.js"), brand);
console.log("wrote", logos.length, "logos");
