/* Heart QR — the QR itself IS the heart.
 *
 * A heart is, geometrically, a square rotated 45 degrees with a semicircle on
 * each of its two upper edges. So: rotate the QR 45 degrees (its three finder
 * patterns land at top / left / right as diamonds, the alignment pattern at the
 * bottom point) and fill the two semicircles with decorative modules sitting on
 * the same grid. The silhouette is a heart and the code is untouched.
 */
const QR = require("qrcode");
const fs = require("fs");

const URL_   = process.argv[2];
const OUT    = process.argv[3];
const GAP    = parseFloat(process.argv[4] || "0");    // light modules between QR and lobes
const DENS   = parseFloat(process.argv[5] || "0.52"); // lobe fill density

const qr = QR.create(URL_, { errorCorrectionLevel: "H" });
const N = qr.modules.size, data = qr.modules.data;
const at = (r, c) => (r < 0 || c < 0 || r >= N || c >= N) ? 0 : data[r * N + c];

const M = 10;                   // module size
const S = N * M;                // QR side
const R = S / Math.SQRT2;       // half-diagonal = heart half-width
const LOBE = R / Math.SQRT2;    // lobe radius

// deterministic PRNG so the art is stable between runs
let seed = 0x2f6e2b1;
const rnd = () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;

// QR space is centred on the origin, then the whole group is rotated 45deg.
const qx = (c) => c * M - S / 2;
const qy = (r) => r * M - S / 2;

const cellRect = (x, y, rx) =>
  `<rect x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${M}" height="${M}" rx="${rx}"/>`;

/* ---- real QR modules ---- */
const inFinder = (r, c) =>
  (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7);

let mods = "";
for (let r = 0; r < N; r++)
  for (let c = 0; c < N; c++) {
    if (!at(r, c) || inFinder(r, c)) continue;
    const lone = !at(r-1,c) && !at(r+1,c) && !at(r,c-1) && !at(r,c+1);
    mods += cellRect(qx(c), qy(r), M * (lone ? 0.45 : 0.24));
  }

/* finder patterns: 1-module ring (stroke inset by half a module) + 3x3 core */
const finder = (r, c) => {
  const x = qx(c), y = qy(r);
  return `<rect x="${x + M/2}" y="${y + M/2}" width="${M*6}" height="${M*6}" rx="${M*1.0}"
            fill="none" stroke="url(#deep)" stroke-width="${M}"/>
          <rect x="${x + M*2}" y="${y + M*2}" width="${M*3}" height="${M*3}" rx="${M*0.6}"
            fill="url(#deep)"/>`;
};

/* ---- decorative lobe modules, same grid, clipped to the heart ---- */
// left lobe sits beyond the QR's left edge, right lobe beyond its top edge
const reach = Math.ceil(N * 0.78) + 2;
let lobes = "";
for (let r = -reach; r < N + 2; r++)
  for (let c = -reach; c < N + 2; c++) {
    const insideQR = r >= 0 && c >= 0 && r < N && c < N;
    if (insideQR) continue;
    if (GAP && ((c < 0 && c >= -GAP) || (r < 0 && r >= -GAP))) continue;
    if (rnd() > DENS) continue;
    lobes += cellRect(qx(c), qy(r), M * 0.24);
  }

/* ---- heart outline, in rotated (screen) space ---- */
const f = (n) => n.toFixed(3);
const HEART = `M 0 ${f(R)} L ${f(-R)} 0 A ${f(LOBE)} ${f(LOBE)} 0 0 1 0 ${f(-R)} ` +
              `A ${f(LOBE)} ${f(LOBE)} 0 0 1 ${f(R)} 0 Z`;

const PAD = M * 7;
const minX = -R - PAD, maxX = R + PAD;
const minY = -R / 2 - LOBE - PAD, maxY = R + PAD;
const W = maxX - minX, H = maxY - minY;

const svg = `<svg xmlns="http://www.w3.org/2000/svg"
  viewBox="${f(minX)} ${f(minY)} ${f(W)} ${f(H)}"
  width="${Math.round(W)}" height="${Math.round(H)}">
  <defs>
    <linearGradient id="dot" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ec6f95"/><stop offset="1" stop-color="#c33a66"/>
    </linearGradient>
    <linearGradient id="deep" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#d9507c"/><stop offset="1" stop-color="#a82a54"/>
    </linearGradient>
    <clipPath id="heart"><path d="${HEART}"/></clipPath>
  </defs>
  <rect x="${f(minX)}" y="${f(minY)}" width="${f(W)}" height="${f(H)}" fill="#ffffff"/>
  <g clip-path="url(#heart)">
    <g transform="rotate(45)" fill="url(#dot)">${lobes}</g>
  </g>
  <g transform="rotate(45)">
    <g fill="url(#dot)">${mods}</g>
    ${finder(0, 0)}${finder(0, N - 7)}${finder(N - 7, 0)}
  </g>
</svg>`;

fs.writeFileSync(OUT, svg);
console.log(`${N} modules · gap ${GAP} · density ${DENS} · ${Math.round(W)}x${Math.round(H)} · ${OUT}`);
