// Builds every logo file (SVG with letters as shapes, plus PNGs) from the brand fonts.
// Layout copies the approved "Logo-Final" board on the Claude Design canvas.
// Run: node scripts/build-logos.mjs            (writes public/ and public/brand/)
//      node scripts/build-logos.mjs --out DIR   (writes somewhere else, e.g. to compare)
import fs from 'node:fs';
import path from 'node:path';
import * as fontkit from 'fontkit';
import sharp from 'sharp';

// ---- what the logo says ----
const NAME = 'Find the Others';
const LINE_1 = 'Find'; // Fraunces 600
const LINE_2 = 'the Others'; // Fraunces italic 400, followed by a pink full stop
const BADGE = 'FTO'; // Bricolage Grotesque 800, followed by a pink full stop

// ---- brand colours (CLAUDE.md) ----
const DARK = { ground: '#0A2472', text: '#F7F3EA', brass: '#E8B04B', pop: '#FF4F9A', accent: '#4FD1FF' };
const LIGHT = { ground: '#0A2472', text: '#0A2472', brass: '#A86E0E', pop: '#D6246E', accent: '#0B7FA8' };
const RING = '#3B57B8';

// ---- fonts, set exactly as on the board (WONK and SOFT off) ----
const fontDir = 'node_modules/@fontsource-variable';
const open = (file, axes) => fontkit.openSync(path.join(fontDir, file)).getVariation(axes);
const fraunces = open('fraunces/files/fraunces-latin-full-normal.woff2', { opsz: 66, wght: 600, SOFT: 0, WONK: 0 });
const frauncesItalic = open('fraunces/files/fraunces-latin-full-italic.woff2', { opsz: 66, wght: 400, SOFT: 0, WONK: 0 });
const bricolage = open('bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2', { opsz: 86, wght: 800 });

const r2 = (n) => Number(n.toFixed(2));

// Lays out one run of text; returns its glyph shapes and its width (CSS-style letter-spacing after every letter).
function run(font, text, size, x, baseline, letterSpacingEm, fill) {
  const s = size / font.unitsPerEm;
  const { glyphs, positions } = font.layout(text);
  const paths = [];
  let pen = x;
  glyphs.forEach((g, i) => {
    const d = g.path.scale(s, -s).translate(pen + positions[i].xOffset * s, baseline).toSVG();
    if (d) paths.push(`<path fill="${fill}" d="${d.replace(/-?\d+\.\d+/g, (n) => r2(+n))}"/>`);
    pen += positions[i].xAdvance * s + letterSpacingEm * size;
  });
  return { svg: paths.join(''), width: pen - x };
}

// Where the baseline sits in a CSS line box of the given line-height (font's own ascent/descent).
const baselineIn = (font, size, lineHeight) => {
  const asc = font.ascent / font.unitsPerEm;
  const desc = -font.descent / font.unitsPerEm;
  return ((lineHeight - (asc + desc)) / 2 + asc) * size;
};

// Stacked wordmark at font size fs, top-left corner (x, y). Board: 76px font, 0.92 line-height,
// -0.02em letter-spacing, second line indented 48px, 10px gap, then an 8px cyan bar running under the whole
// second line (not the full stop). Changed December 6, 2026 from the board's fixed 210px bar.
function wordmark(fs, x, y, c) {
  const k = fs / 76;
  const lh = 0.92 * fs;
  const b1 = y + baselineIn(fraunces, fs, 0.92);
  const b2 = y + lh + baselineIn(frauncesItalic, fs, 0.92);
  const indent = 48 * k;
  const l1 = run(fraunces, LINE_1, fs, x, b1, -0.02, c.text);
  const l2 = run(frauncesItalic, LINE_2, fs, x + indent, b2, -0.02, c.brass);
  const dot = run(fraunces, '.', fs, x + indent + l2.width, b2, -0.02, c.pop);
  const barY = y + 2 * lh + 10 * k;
  const barWidth = l2.width + 0.02 * fs; // the words' width, without the letter-spacing after the last letter
  const bar = `<rect x="${r2(x + indent)}" y="${r2(barY)}" width="${r2(barWidth)}" height="${r2(8 * k)}" rx="${r2(4 * k)}" fill="${c.accent}"/>`;
  return {
    svg: l1.svg + l2.svg + dot.svg + bar,
    width: Math.max(l1.width, indent + l2.width + dot.width),
    height: barY + 8 * k - y,
  };
}

// Round badge of diameter d, centred at (cx, cy). Board: 220px circle, 86px text, -0.04em letter-spacing.
function badge(d, cx, cy, { ring = false, circle = true } = {}) {
  let fs = (86 / 220) * d;
  const measure = (size) => run(bricolage, BADGE + '.', size, 0, 0, -0.04, 'none').width;
  const maxWidth = 0.76 * d; // keep three letters comfortably inside the circle
  if (measure(fs) > maxWidth) fs *= maxWidth / measure(fs);
  const baseline = cy - (fs * 1.2) / 2 + baselineIn(bricolage, fs, 1.2);
  const x = cx - measure(fs) / 2;
  const letters = run(bricolage, BADGE, fs, x, baseline, -0.04, DARK.brass);
  const dot = run(bricolage, '.', fs, x + letters.width, baseline, -0.04, DARK.pop);
  const r = d / 2;
  const shapes = [
    circle && `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" fill="${DARK.ground}"/>`,
    ring && `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r * 0.97)}" fill="none" stroke="${RING}" stroke-width="${r2(d * 0.03)}"/>`,
  ].filter(Boolean);
  return shapes.join('') + letters.svg + dot.svg;
}

const svgDoc = (w, h, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(w)} ${r2(h)}" width="${Math.round(w)}" height="${Math.round(h)}" role="img" aria-label="${label}"><title>${label}</title>${body}</svg>\n`;

// Wordmark file: font 100px with padding, like the original set.
function wordmarkFile(c) {
  const fs = 100;
  const pad = { x: 15, top: 10, bottom: 14.5 };
  const wm = wordmark(fs, pad.x, pad.top, c);
  return svgDoc(wm.width + 2 * pad.x, wm.height + pad.top + pad.bottom, NAME, wm.svg);
}

// Lockup: badge beside the wordmark, scaled by `scale` (1 for the brand file, 1.2 for the social card).
function lockupParts(c, { ring, scale = 1, ox = 0, oy = 0 }) {
  const d = 202.5 * scale;
  const pad = 20 * scale;
  const wmX = ox + 235.5 * scale + 15 * scale;
  const wm = wordmark(100 * scale, wmX, oy + 15 * scale, c);
  const body = badge(d, ox + pad + d / 2, oy + pad + d / 2, { ring }) + wm.svg;
  return { body, width: wmX - ox + wm.width + 20 * scale, height: Math.max(d + 2 * pad, 15 * scale + wm.height + 15 * scale) };
}
function lockupFile(c, ring) {
  const l = lockupParts(c, { ring });
  return svgDoc(l.width, l.height, NAME, l.body);
}

function ogFile() {
  const W = 1200, H = 630;
  const probe = lockupParts(DARK, { ring: true, scale: 1.2 });
  const l = lockupParts(DARK, { ring: true, scale: 1.2, ox: (W - probe.width) / 2, oy: (H - probe.height) / 2 });
  return svgDoc(W, H, NAME, `<rect width="${W}" height="${H}" fill="${DARK.ground}"/>` + l.body);
}

const badgeFile = (label) => svgDoc(512, 512, label, badge(512, 256, 256));
const avatarFile = () =>
  svgDoc(1080, 1080, NAME, `<rect width="1080" height="1080" fill="${DARK.ground}"/>` + badge(993.6, 540, 540));

// ---- write everything ----
const outIndex = process.argv.indexOf('--out');
const root = outIndex > -1 ? process.argv[outIndex + 1] : 'public';
const brand = path.join(root, 'brand');
fs.mkdirSync(brand, { recursive: true });

const svgs = {
  [path.join(root, 'favicon.svg')]: badgeFile(NAME),
  [path.join(brand, 'badge.svg')]: badgeFile(`${NAME} badge`),
  [path.join(brand, 'wordmark-on-dark.svg')]: wordmarkFile(DARK),
  [path.join(brand, 'wordmark-on-light.svg')]: wordmarkFile(LIGHT),
  [path.join(brand, 'lockup-on-dark.svg')]: lockupFile(DARK, true),
  [path.join(brand, 'lockup-on-light.svg')]: lockupFile(LIGHT, false),
  [path.join(brand, 'social-avatar.svg')]: avatarFile(),
  [path.join(brand, 'og-default.svg')]: ogFile(),
};
for (const [file, svg] of Object.entries(svgs)) fs.writeFileSync(file, svg);

const png = (svgFile, out, width) =>
  sharp(svgFile, { density: 72 * Math.max(1, width / 512) }).resize({ width }).png().toFile(out);
const fav = path.join(root, 'favicon.svg');
const twice = async (name) => {
  const file = path.join(brand, `${name}.svg`);
  const { width } = await sharp(file).metadata();
  await png(file, path.join(brand, `${name}@2x.png`), width * 2);
};
await Promise.all([
  png(fav, path.join(root, 'favicon-16.png'), 16),
  png(fav, path.join(root, 'favicon-32.png'), 32),
  png(fav, path.join(root, 'apple-touch-icon.png'), 180),
  png(fav, path.join(root, 'icon-192.png'), 192),
  png(fav, path.join(root, 'icon-512.png'), 512),
  png(path.join(brand, 'og-default.svg'), path.join(root, 'og-default.png'), 1200),
  png(path.join(brand, 'social-avatar.svg'), path.join(brand, 'social-avatar-1080.png'), 1080),
  twice('wordmark-on-dark'),
  twice('wordmark-on-light'),
  twice('lockup-on-dark'),
  twice('lockup-on-light'),
]);
console.log(`Logo files written to ${root}/ and ${brand}/`);
