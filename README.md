# A Secret Code 🔐💌

A PIN-locked digital gift page, rebuilt from the `htm.creates` reel.

**Live:** <https://secret-code-gift.netlify.app>
**QR code:** [`qr/qr-heart.png`](qr/qr-heart.png) — the code itself is the heart.
See [The heart QR](#the-heart-qr).

Someone scans a heart-shaped QR code → lands on a locked pink page → types your
secret code → three gift boxes pop open:

1. **Your Favorite Tulips** — a bouquet ringed with little love notes
2. **A Playlist Made For You** — a spinning vinyl and a song card
3. **A Letter From My Heart** — a handwritten letter that types itself out

No build step, no dependencies. Plain HTML, CSS and JS.

## Run it

```bash
python3 -m http.server 5173
```

Then open <http://localhost:5173>. (Opening `index.html` straight off disk works
too, but a server keeps image paths predictable.)

## Make it yours

Everything you'd want to change lives in **`js/config.js`** — one file, commented
top to bottom:

| Section | What it controls |
|---|---|
| `secretCode` | the PIN. Any number of digits; the heart dots adapt |
| `codeHint` | shown after two wrong tries |
| `lock.photos` | the two photos in the lace heart frames |
| `flowers.notes` | the love notes floating around the bouquet |
| `playlist.tracks` | title, artist, cover image, audio file |
| `letter.paragraphs` | the letter itself, one string per paragraph |
| `ending` | the closing screen |

### Photos
Drop your own files in `assets/` and point at them:

```js
lock: { photos: ["assets/us-1.jpg", "assets/us-2.jpg"] }
```

They're cropped to a heart, so square-ish images look best.

### Music
Currently playing **Loverboy** by **A-Wall** (`assets/loverboy.mp3`, 3:44).

Add more tracks, or swap this one, in `playlist.tracks`:

```js
tracks: [{ title: "Loverboy", artist: "A-Wall",
           cover: "assets/cover.jpg", src: "assets/loverboy.mp3" }]
```

Use **MP3**, not FLAC or WAV — Safari and iOS won't play FLAC, and lossless
files are far too heavy for a page someone opens on their phone. To convert:

```bash
ffmpeg -i song.flac -vn -c:a libmp3lame -q:a 2 assets/song.mp3
```

Leave `src: ""` and the record still spins — the page just won't make noise.
Browsers block autoplay, so the first play always needs a tap on ▶.
`cover` is optional; without one the card prints the title and artist.

### The letter
`typeSpeed` is milliseconds per character. Set it to `0` to skip the typewriter
and show the whole letter at once. Tapping the paper skips ahead either way.

## Publishing it

Already on Netlify as the `secret-code-gift` project. Pushing to `main` does not
redeploy on its own — this project is deployed directly, not linked to the repo.
To ship a change, re-run the Netlify deploy (or link the repo in the Netlify UI
so pushes deploy themselves).

### The heart QR

The code *is* the heart — not a square code sitting on a heart.

A heart is, geometrically, a square rotated 45° with a semicircle on each of its
two upper edges. So the QR is rotated 45°: its three finder patterns land as
diamonds at the top, left and right, and the alignment pattern falls on the
bottom point. The two lobes are decorative modules on the same grid, which is
why the texture runs continuously across the whole shape.

| File | Use it when |
|---|---|
| `qr/qr-heart.png` | the one to use — 1600×1730, white background |
| `qr/qr-heart-safe.png` | identical but a wider seam at the lobes, more scanning margin |
| `qr/qr-plain.png` | plain black and white, if anything has trouble |

**The lobes must not touch the code.** With the lobes flush against it the
silhouette is seamless and nothing scans at all — the decoration eats the quiet
zone and scanners can't locate the symbol. `qr-heart.png` leaves a one-module
light seam, `qr-heart-safe.png` leaves two. Both decoded in testing from 220px
up to 1000px wide.

Test-scan with a real phone before sending. Printing, glare and distance all eat
into the margin.

To rebuild them for a different URL, see [`tools/`](tools).

> The code is in the page source, so this keeps a surprise, not a secret. Don't
> put anything behind it you'd mind a determined person reading.

## Layout

```
index.html        screens: lock → gifts → flowers → playlist → letter → end
css/style.css     all styling, including the SVG-free decorations
js/config.js      ← the only file you need to edit
js/app.js         router, keypad, player, typewriter, inline SVG artwork
assets/           photos and the mp3
qr/               QR codes for the live URL
tools/            scripts that regenerate the QR codes
```

Keyboard works on the lock screen: digits, Backspace, Enter.
Honours `prefers-reduced-motion`.
