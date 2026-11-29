# A Secret Code 🔐💌

A PIN-locked digital gift page, rebuilt from the `htm.creates` reel.

**Live:** <https://secret-code-gift.netlify.app>
**QR codes:** in [`qr/`](qr) — a heart-shaped one, a pink square one, and a plain
black-and-white fallback. See [Which QR to use](#which-qr-to-use).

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

### Which QR to use

All three point at the live URL and are error-correction level H, with a heart
covering the middle ~3.6% of the modules (the error correction absorbs that).

| File | Looks like | Use it when |
|---|---|---|
| `qr/qr-heart-shape.png` | pink heart with the code on it | the pretty one — **print or display it large** |
| `qr/qr-pink-square.png` | pink square code, heart in the middle | you want pretty but compact |
| `qr/qr-plain.png` | plain black and white | anything has trouble scanning |

**The heart one needs size.** The code only fills about half the image, so show
it at roughly twice the size you'd give a normal QR. It decoded cleanly in
testing down to ~560px wide and failed below ~500px; the square ones hold up to
about 180px.

Always test-scan with a real phone before sending. Printing, screen glare and
distance all eat into the margin.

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
