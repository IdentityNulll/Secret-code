# A Secret Code 🔐💌

A PIN-locked digital gift page, rebuilt from the `htm.creates` reel.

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

It's static, so anything works: Netlify drop, GitHub Pages, Vercel, Cloudflare
Pages. Once it's live:

1. Make a QR code for the URL (any generator).
2. For the heart shape in the reel, use a QR generator that supports custom
   shapes/logos, or drop the QR into a heart mask in Figma/Canva — keep the
   three corner squares and plenty of quiet space or phones won't read it.
3. Test the scan yourself before you send it.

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
