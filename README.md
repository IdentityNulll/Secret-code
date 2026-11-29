# A Secret Code 🔐💌

A PIN-locked digital gift page, rebuilt from the `htm.creates` reel.

**Live:** <https://secret-code-gift.netlify.app>
**QR code:** [`qr/secret-code-qr-heart.png`](qr/secret-code-qr-heart.png) (pink, heart in
the middle) and [`qr/secret-code-qr.png`](qr/secret-code-qr.png) (plain black and white —
use this one if any scanner struggles).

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
Drop `.mp3` files in `assets/` and reference them:

```js
tracks: [{ title: "Lover", artist: "Taylor Swift",
           cover: "assets/lover.jpg", src: "assets/lover.mp3" }]
```

Leave `src: ""` and the record still spins — the page just won't make noise.
Browsers block autoplay, so the first play always needs a tap on ▶.

### The letter
`typeSpeed` is milliseconds per character. Set it to `0` to skip the typewriter
and show the whole letter at once. Tapping the paper skips ahead either way.

## Publishing it

Already on Netlify as the `secret-code-gift` project. Pushing to `main` does not
redeploy on its own — this project is deployed directly, not linked to the repo.
To ship a change, re-run the Netlify deploy (or link the repo in the Netlify UI
so pushes deploy themselves).

### Regenerating the QR

The QR codes in `qr/` point at the live URL. If the URL changes, make new ones —
any generator works. The pink one here is error-correction level H with a heart
covering the middle ~3.6% of the modules, which the error correction absorbs.

Always test-scan with a real phone before sending. A styled QR is a valid QR,
but printing, screen glare and distance all eat into the margin.

> The code is in the page source, so this keeps a surprise, not a secret. Don't
> put anything behind it you'd mind a determined person reading.

## Layout

```
index.html        screens: lock → gifts → flowers → playlist → letter → end
css/style.css     all styling, including the SVG-free decorations
js/config.js      ← the only file you need to edit
js/app.js         router, keypad, player, typewriter, inline SVG artwork
assets/           placeholder photos; put yours here
```

Keyboard works on the lock screen: digits, Backspace, Enter.
Honours `prefers-reduced-motion`.
