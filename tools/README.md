# QR generators

Two small scripts that rebuild the codes in `../qr/` — use them if the live URL
ever changes.

```bash
npm install qrcode          # the only dependency
node make-heart-qr.js "https://your-url" out.svg rounded 52 41
node make-qr.js       "https://your-url" out.svg
```

`make-heart-qr.js` arguments: `<url> <out.svg> <rounded|hearts> <panelSize> <panelCentreY>`.

Both write SVG. To get a PNG, render the SVG in a browser — ImageMagick's SVG
renderer mangles the gradients and produces a code that will not scan:

```bash
google-chrome --headless=new --window-size=1800,1656 --default-background-color=00000000 \
  --screenshot=out.png wrapper.html
```

where `wrapper.html` is just an `<img>` pointing at the SVG, sized to those pixels.

## Two things learned the hard way

- **Module shape matters.** Circles and heart glyphs leave too much white
  between modules and scanners fail to binarise them. Use full-size rounded
  squares; `hearts` is included but does not reliably scan.
- **Finder patterns.** The 1-module ring is drawn with a stroke, so the rect
  must be inset by half a module or the corners come out a module too wide and
  nothing scans.
