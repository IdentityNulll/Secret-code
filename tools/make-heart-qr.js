const QR = require("qrcode");
const fs = require("fs");

const URL_  = process.argv[2];
const OUT   = process.argv[3];
const STYLE = process.argv[4] || "rounded";          // rounded | hearts
const PANEL = parseFloat(process.argv[5] || "50");   // panel side, heart units
const PCY   = parseFloat(process.argv[6] || "42");   // panel centre y

const qr = QR.create(URL_, { errorCorrectionLevel: "H" });
const size = qr.modules.size, data = qr.modules.data;
const at = (r, c) => (r < 0 || c < 0 || r >= size || c >= size) ? 0 : data[r * size + c];

const HW = 100, HH = 92, SCALE = 12, Q = 4;
const cells = size + Q * 2, cell = PANEL / cells;
const ox = 50 - PANEL / 2, oy = PCY - PANEL / 2;
const px = (n) => ox + (n + Q) * cell;

const HEART_D = "M50 88C20 65 5 45 5 30 5 14 18 5 32 5c9 0 16 5 18 11 2-6 9-11 18-11 14 0 27 9 27 25 0 15-15 35-45 58Z";

const inFinder = (r, c) =>
  (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
const mid = Math.floor(size / 2), HOLE = 3;
const inHole = (r, c) => Math.abs(r - mid) <= HOLE && Math.abs(c - mid) <= HOLE;

let mods = "";
for (let r = 0; r < size; r++) {
  for (let c = 0; c < size; c++) {
    if (!at(r, c) || inFinder(r, c) || inHole(r, c)) continue;
    const x = px(c), y = px(r);
    if (STYLE === "hearts") {
      mods += `<path transform="translate(${x} ${y}) scale(${cell / 100}) translate(0 2)" d="${HEART_D}"/>`;
    } else {
      const lone = !at(r-1,c) && !at(r+1,c) && !at(r,c-1) && !at(r,c+1);
      mods += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="${cell * (lone ? 0.45 : 0.26)}"/>`;
    }
  }
}

const finder = (r, c) => {
  const x = px(c), y = px(r);
  return `<g>
    <rect x="${x + cell / 2}" y="${y + cell / 2}" width="${cell * 6}" height="${cell * 6}"
          rx="${cell * 1.1}" fill="none" stroke="url(#deep)" stroke-width="${cell}"/>
    <rect x="${x + cell * 2}" y="${y + cell * 2}" width="${cell * 3}" height="${cell * 3}"
          rx="${cell * 0.7}" fill="url(#deep)"/>
  </g>`;
};

const hx = px(mid) + cell / 2, hy = px(mid) + cell / 2, hs = (HOLE * 2 + 1) * cell * 0.92;
const centreHeart = `<g transform="translate(${hx} ${hy}) scale(${hs / 100}) translate(-50 -46)">
    <path d="${HEART_D}" fill="url(#deep)"/>
    <path d="M30 22c-6 2-9 7-9 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
  </g>`;

const pad = cell * 0.4;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${HW} ${HH}" width="${HW * SCALE}" height="${HH * SCALE}">
  <defs>
    <linearGradient id="skin" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0" stop-color="#ffb3c9"/><stop offset="0.55" stop-color="#f68aab"/><stop offset="1" stop-color="#e35c87"/>
    </linearGradient>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ef7fa1"/><stop offset="1" stop-color="#cf4570"/>
    </linearGradient>
    <linearGradient id="deep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#e05c87"/><stop offset="1" stop-color="#b02e58"/>
    </linearGradient>
  </defs>
  <path d="${HEART_D}" fill="url(#skin)"/>
  <path d="${HEART_D}" fill="none" stroke="#fff" stroke-width="1.6" opacity=".75"/>
  <path d="M30 16c-7 3-11 9-11 15" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" opacity=".5"/>
  <rect x="${ox - pad}" y="${oy - pad}" width="${PANEL + pad * 2}" height="${PANEL + pad * 2}"
        rx="${cell * 2}" fill="#ffffff"/>
  <g fill="url(#dot)">${mods}</g>
  ${finder(0, 0)}${finder(0, size - 7)}${finder(size - 7, 0)}
  ${centreHeart}
</svg>`;

fs.writeFileSync(OUT, svg);
console.log(`${STYLE} · ${size} modules · panel ${PANEL} @ y${PCY} · ${OUT}`);
