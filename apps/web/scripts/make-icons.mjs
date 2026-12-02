// Regenerates the install icons from the logo. Run: node scripts/make-icons.mjs
import sharp from "sharp";
const A = "#544af7";
const glyph = (s, x, y) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M12 2C8.5 6 6 9.5 6 13.5a6 6 0 0 0 12 0c0-4-2.5-7.5-6-11.5z" fill="#fff"/><circle cx="12" cy="14" r="2.5" fill="${A}"/></g>`;
// Rounded tile, for the "any" purpose.
const any = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="9" fill="${A}"/>${glyph(1.05, 3.4, 4.71)}</svg>`;
// Full-bleed, glyph kept inside the central 80% safe zone, for maskable and Apple.
const full = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${A}"/>${glyph(0.95, 4.6, 5.8)}</svg>`;
const out = (svg, size, file) => sharp(Buffer.from(svg), { density: 600 }).resize(size, size).png().toFile(`public/icons/${file}`);
await Promise.all([
  out(any, 192, "icon-192.png"), out(any, 512, "icon-512.png"),
  out(full, 512, "maskable-512.png"), out(full, 180, "apple-touch-icon.png"),
]);
