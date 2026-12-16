import fs from "node:fs";
import path from "node:path";
import opentype from "opentype.js";
import { execFileSync } from "node:child_process";
import { Resvg } from "@resvg/resvg-js";

const root = path.resolve(import.meta.dirname, "..");
const outDir = path.join(root, "public", "logos", "new");
fs.mkdirSync(outDir, { recursive: true });

const CREAM = "#f4ead8";
const BRASS = "#c6a15b";
const WINE = "#6b1d2a";
const WINE_POOL = "#8d2a38";
const INK = "#120d0e";

const font = await opentype.load(
  path.join(root, "node_modules/@fontsource/fraunces/files/fraunces-latin-700-normal.woff")
);

function textPaths(text, x, y, size, { precision = 1, tighten = true, ampPrecision = null } = {}) {
  const pull = tighten ? size * 0.2 : 0;
  const ampPrec = ampPrecision ?? precision;
  let passedAmp = false;
  const cream = [];
  const brass = [];
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  font.forEachGlyph(text, x, y, size, {}, (glyph, gx, gy) => {
    const isAmp = glyph.unicode === 38;
    const dx = passedAmp ? -pull : 0;
    if (isAmp) passedAmp = true;
    const p = glyph.getPath(gx + dx, gy, size);
    const d = p.toPathData(isAmp ? ampPrec : precision);
    if (d) (isAmp ? brass : cream).push(d);
    const b = p.getBoundingBox();
    if (Number.isFinite(b.x1)) {
      minX = Math.min(minX, b.x1);
      minY = Math.min(minY, b.y1);
      maxX = Math.max(maxX, b.x2);
      maxY = Math.max(maxY, b.y2);
    }
  });
  const advance = font.getAdvanceWidth(text, size) - (text.includes("&") ? pull : 0);
  return { cream, brass, box: { x1: minX, y1: minY, x2: maxX, y2: maxY }, advance };
}

function spiral(cx, cy, r0, r1, turns, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2 - Math.PI / 2;
    const r = r0 + (r1 - r0) * t;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");
}

function pourMark(ox, oy, s, withSpiral = true) {
  const x = ox + s / 2;
  const y = oy + s / 2;
  const groove = withSpiral
    ? `<path d="${spiral(x, y, s * 0.28, s * 0.42, 1.65, 48)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.014).toFixed(2)}" stroke-linecap="round"/>`
    : `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.34).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.015).toFixed(2)}"/>`;
  const rim = s * 0.155;
  return `
    <g class="mark">
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.46).toFixed(2)}" fill="#0c0a09"/>
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.46).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.016).toFixed(2)}"/>
      ${groove}
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.21).toFixed(2)}" fill="${WINE}"/>
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${rim.toFixed(2)}" fill="none" stroke="${CREAM}" stroke-width="${(s * 0.022).toFixed(2)}"/>
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.078).toFixed(2)}" fill="${WINE_POOL}"/>
      <path d="M${(x - rim * 0.35).toFixed(2)} ${(y - rim * 0.45).toFixed(2)} a ${(rim * 0.45).toFixed(2)} ${(rim * 0.28).toFixed(2)} 0 0 1 ${(rim * 0.7).toFixed(2)} ${(rim * 0.05).toFixed(2)}" fill="none" stroke="${CREAM}" stroke-width="${(s * 0.012).toFixed(2)}" stroke-linecap="round" opacity="0.85"/>
      <circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="${(s * 0.018).toFixed(2)}" fill="${CREAM}"/>
    </g>`;
}

function bowlMark(ox, oy, s) {
  const x = ox + s / 2;
  const bowlY = oy + s * 0.4;
  const r = s * 0.28;
  const stemTop = bowlY + r;
  const footY = oy + s * 0.9;
  return `
    <g class="mark">
      <circle cx="${x.toFixed(2)}" cy="${bowlY.toFixed(2)}" r="${r.toFixed(2)}" fill="${INK}" stroke="${BRASS}" stroke-width="${(s * 0.02).toFixed(2)}"/>
      <circle cx="${x.toFixed(2)}" cy="${bowlY.toFixed(2)}" r="${(r * 0.62).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.012).toFixed(2)}"/>
      <circle cx="${x.toFixed(2)}" cy="${bowlY.toFixed(2)}" r="${(r * 0.28).toFixed(2)}" fill="${WINE}"/>
      <circle cx="${x.toFixed(2)}" cy="${bowlY.toFixed(2)}" r="${(r * 0.08).toFixed(2)}" fill="${CREAM}"/>
      <path d="M${x.toFixed(2)} ${stemTop.toFixed(2)} V${(footY - s * 0.035).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.022).toFixed(2)}" stroke-linecap="round"/>
      <ellipse cx="${x.toFixed(2)}" cy="${footY.toFixed(2)}" rx="${(s * 0.19).toFixed(2)}" ry="${(s * 0.022).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.02).toFixed(2)}"/>
    </g>`;
}

function sealMark(ox, oy, s, precision = 1) {
  const x = ox + s / 2;
  const y = oy + s / 2;
  const limit = s * 0.62;
  let size = s * 0.4;
  const opts = { precision, tighten: false, ampPrecision: 1 };
  let laid = textPaths("W&V", 0, 0, size, opts);
  for (let i = 0; i < 6; i++) {
    const bw = laid.box.x2 - laid.box.x1;
    const bh = laid.box.y2 - laid.box.y1;
    if (bw <= limit && bh <= limit) break;
    size *= Math.min(limit / bw, limit / bh) * 0.96;
    laid = textPaths("W&V", 0, 0, size, opts);
  }
  const bw = laid.box.x2 - laid.box.x1;
  const bh = laid.box.y2 - laid.box.y1;
  const tx = x - (laid.box.x1 + bw / 2);
  const ty = y - (laid.box.y1 + bh / 2);
  const letters = textPaths("W&V", tx, ty, size, opts);
  return `
    <g class="mark">
      <circle cx="${x}" cy="${y}" r="${(s * 0.46).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.022).toFixed(2)}"/>
      <circle cx="${x}" cy="${y}" r="${(s * 0.4).toFixed(2)}" fill="none" stroke="${BRASS}" stroke-width="${(s * 0.008).toFixed(2)}"/>
      <path fill="${CREAM}" d="${letters.cream.join(" ")}"/>
      <path fill="${BRASS}" d="${letters.brass.join(" ")}"/>
    </g>`;
}

function lockup(markSvg, markSize, text, gap) {
  const size = 46;
  const laid = textPaths(text, 0, 0, size);
  const textW = laid.advance;
  const box = laid.box;
  const pad = 6;
  const height = Math.max(markSize, box.y2 - box.y1) + pad * 2;
  const markY = (height - markSize) / 2;
  const baseline = (height - (box.y1 + box.y2)) / 2;
  const textX = markSize + gap;
  const letters = textPaths(text, textX, baseline, size);
  const width = textX + textW + pad;
  const body = `
    ${markSvg(pad / 2, markY, markSize)}
    <path fill="${CREAM}" d="${letters.cream.join(" ")}"/>
    <path fill="${BRASS}" d="${letters.brass.join(" ")}"/>`;
  return { width: width + pad / 2, height, body };
}

function xml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;");
}

function svgDoc(viewBox, body, title, desc) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" role="img" aria-labelledby="t d">
  <title id="t">${xml(title)}</title>
  <desc id="d">${xml(desc)}</desc>
  ${body}
</svg>`;
}

function tidy(svg) {
  const tmp = path.join("/tmp", `wv-logo-${process.pid}.svg`);
  fs.writeFileSync(tmp, svg);
  execFileSync("npx", ["--yes", "svgo", "--config", "/tmp/wv-svgo.config.js", tmp, "-o", tmp], { stdio: "pipe" });
  return fs.readFileSync(tmp, "utf8");
}

function writeSvg(name, svg) {
  const clean = tidy(svg);
  fs.writeFileSync(path.join(outDir, name), clean);
  return { name, bytes: Buffer.byteLength(clean) };
}

function writePng(name, svg) {
  const resvg = new Resvg(svg, { fitTo: { mode: "width", value: 1200 } });
  const png = resvg.render().asPng();
  fs.writeFileSync(path.join(outDir, name), png);
  return png.length;
}

const pour = lockup(pourMark, 78, "Wine & Vinyl", 16);
const bowl = lockup(bowlMark, 78, "Wine & Vinyl", 14);
const seal = lockup((ox, oy, s) => sealMark(ox, oy, s, 0), 78, "Wine & Vinyl", 16);

const files = [];

files.push(writeSvg("01-pour-lockup.svg", svgDoc(
  `0 0 ${pour.width.toFixed(1)} ${pour.height.toFixed(1)}`,
  pour.body,
  "Wine & Vinyl, Pour",
  "A record whose label is a glass of wine, seen from above, beside the name."
)));
files.push(writeSvg("01-pour-mark.svg", svgDoc(
  "0 0 80 80",
  pourMark(2, 2, 76),
  "Wine & Vinyl mark, Pour",
  "A record whose label is a glass of wine, seen from above."
)));

files.push(writeSvg("02-bowl-lockup.svg", svgDoc(
  `0 0 ${bowl.width.toFixed(1)} ${bowl.height.toFixed(1)}`,
  bowl.body,
  "Wine & Vinyl, Bowl",
  "A wine glass whose bowl is a record, beside the name."
)));
files.push(writeSvg("02-bowl-mark.svg", svgDoc(
  "0 0 80 80",
  bowlMark(2, 2, 76),
  "Wine & Vinyl mark, Bowl",
  "A wine glass whose bowl is a record."
)));

files.push(writeSvg("03-seal-lockup.svg", svgDoc(
  `0 0 ${seal.width.toFixed(1)} ${seal.height.toFixed(1)}`,
  seal.body,
  "Wine & Vinyl, Seal",
  "A W and V monogram in a groove ring, beside the name."
)));
files.push(writeSvg("03-seal-mark.svg", svgDoc(
  "0 0 80 80",
  sealMark(2, 2, 76),
  "Wine & Vinyl mark, Seal",
  "A W and V monogram inside a groove ring."
)));

const favicon = tidy(svgDoc(
  "0 0 32 32",
  pourMark(1, 1, 30, false),
  "Wine & Vinyl",
  "Record and glass mark."
));
fs.writeFileSync(path.join(root, "favicon.svg"), favicon);

const pngs = [
  ["01-pour-lockup.svg", "01-pour-lockup.png"],
  ["01-pour-mark.svg", "01-pour-mark.png"],
  ["02-bowl-lockup.svg", "02-bowl-lockup.png"],
  ["02-bowl-mark.svg", "02-bowl-mark.png"],
  ["03-seal-lockup.svg", "03-seal-lockup.png"],
  ["03-seal-mark.svg", "03-seal-mark.png"]
];
for (const [svgName, pngName] of pngs) {
  const svg = fs.readFileSync(path.join(outDir, svgName));
  const n = writePng(pngName, svg);
  console.log(pngName, n);
}

for (const file of files) console.log(file.name, file.bytes);
console.log("favicon", Buffer.byteLength(favicon));
console.log("pour", pour.width.toFixed(1), pour.height.toFixed(1));
console.log("bowl", bowl.width.toFixed(1), bowl.height.toFixed(1));
console.log("seal", seal.width.toFixed(1), seal.height.toFixed(1));
