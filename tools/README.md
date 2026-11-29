# QR generators

Two scripts that rebuild the codes in `../qr/` — use them if the live URL changes.

```bash
npm install qrcode          # the only dependency
node make-heart-qr.js "https://your-url" out.svg 1 0.58
node make-qr.js       "https://your-url" out.svg
```

`make-heart-qr.js <url> <out.svg> <gap> <lobeDensity>` — `gap` is how many light
modules separate the decorative lobes from the code itself.

Both write SVG. To get a PNG, render the SVG in a browser — ImageMagick's SVG
renderer mangles the gradients and produces a code that will not scan:

```bash
google-chrome --headless=new --window-size=1600,1730 \
  --screenshot=out.png wrapper.html
```

where `wrapper.html` is just an `<img>` pointing at the SVG, sized to those pixels.

## How the heart works

A heart is a square rotated 45° with a semicircle on each upper edge. Rotating
the QR 45° puts its three finder patterns at the top, left and right as diamonds
and the alignment pattern on the bottom point; the lobes are decorative modules
on the same grid, so the texture runs unbroken across the shape.

## Three things learned the hard way

- **The lobes must not touch the code.** Flush against it, the heart is seamless
  and *nothing scans* — the decoration destroys the quiet zone and scanners
  cannot locate the symbol. One light module of separation is enough.
- **Module shape matters.** Circles and heart glyphs leave too much white
  between modules for scanners to binarise. Use full-size rounded squares.
- **Finder patterns.** The 1-module ring is drawn with a stroke, so the rect
  must be inset by half a module, or the corners come out a module too wide and
  nothing scans.
