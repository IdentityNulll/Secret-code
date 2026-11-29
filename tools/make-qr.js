const QR = require("qrcode");
const fs = require("fs");

const URL_ = process.argv[2];
const OUT  = process.argv[3];

const qr = QR.create(URL_, { errorCorrectionLevel: "H" });
const size = qr.modules.size, data = qr.modules.data;
const at = (r, c) => (r < 0 || c < 0 || r >= size || c >= size) ? 0 : data[r * size + c];

const MS = 12, Q = 4, W = (size + Q * 2) * MS;
const px = n => (n + Q) * MS;

// finder-pattern cells, drawn separately
const inFinder = (r, c) =>
  (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

// knock a hole in the middle for the heart (ECC H absorbs it)
const mid = Math.floor(size / 2), HOLE = size >= 41 ? 4 : 3;
const inHole = (r, c) => Math.abs(r - mid) <= HOLE && Math.abs(c - mid) <= HOLE;

let dots = "";
for (let r = 0; r < size; r++) {
  for (let c = 0; c < size; c++) {
    if (!at(r, c) || inFinder(r, c) || inHole(r, c)) continue;
    // full-size modules so neighbours touch — a scanner's binariser needs the
    // coverage. Isolated modules just get rounder corners.
    const n = at(r - 1, c), s = at(r + 1, c), e = at(r, c + 1), w = at(r, c - 1);
    const lone = !n && !s && !e && !w;
    const x = px(c), y = px(r);
    dots += `<rect x="${x}" y="${y}" width="${MS}" height="${MS}" rx="${lone ? MS * 0.45 : MS * 0.26}"/>`;
  }
}

const finder = (r, c) => {
  const x = px(c), y = px(r), s7 = MS * 7;
  // stroke is centred on the path, so inset by half a module to land the
  // 1-module-thick ring exactly on the outer edge of the 7x7 box
  return `<g>
    <rect x="${x + MS / 2}" y="${y + MS / 2}" width="${MS * 6}" height="${MS * 6}" rx="${MS * 1.1}" fill="none" stroke="url(#deep)" stroke-width="${MS}"/>
    <rect x="${x + MS * 2}" y="${y + MS * 2}" width="${MS * 3}" height="${MS * 3}" rx="${MS * 0.7}" fill="url(#deep)"/>
  </g>`;
};

const hx = px(mid) + MS / 2, hy = px(mid) + MS / 2, hs = (HOLE * 2 + 1) * MS * 0.95;
const heart = `
  <g transform="translate(${hx} ${hy}) scale(${hs / 100}) translate(-50 -46)">
    <path d="M50 88C20 65 5 45 5 30 5 14 18 5 32 5c9 0 16 5 18 11 2-6 9-11 18-11 14 0 27 9 27 25 0 15-15 35-45 58Z"
          fill="url(#deep)"/>
    <path d="M30 22c-6 2-9 7-9 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${W}" width="${W}" height="${W}" role="img" aria-label="QR code">
  <defs>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ef7fa1"/><stop offset="1" stop-color="#d14a75"/>
    </linearGradient>
    <linearGradient id="deep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e05c87"/><stop offset="1" stop-color="#b8305a"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${W}" rx="${MS * 3}" fill="#ffffff"/>
  <g fill="url(#dot)">${dots}</g>
  ${finder(0, 0)}${finder(0, size - 7)}${finder(size - 7, 0)}
  ${heart}
</svg>`;

fs.writeFileSync(OUT, svg);
console.log(`modules ${size}x${size} · ${W}px · ${OUT}`);
