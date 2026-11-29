/* ===========================================================
   A Secret Code — behaviour
   =========================================================== */
(() => {
"use strict";

const C   = window.GIFT_CONFIG || {};
const $   = (s, r = document) => r.querySelector(s);
const $$  = (s, r = document) => [...r.querySelectorAll(s)];
const el  = (t, c, h) => { const n = document.createElement(t); if (c) n.className = c; if (h != null) n.innerHTML = h; return n; };

/* ----------------------------------------------------------
   Artwork
   ---------------------------------------------------------- */
const HEART = '<svg viewBox="0 0 24 22" fill="#e05c87"><path d="M12 21C5 15.5 1 11.3 1 7.2 1 3.8 3.6 1.3 6.8 1.3 8.9 1.3 10.9 2.4 12 4.2c1.1-1.8 3.1-2.9 5.2-2.9C20.4 1.3 23 3.8 23 7.2 23 11.3 19 15.5 12 21Z"/></svg>';

const GIFT_SVG = (hue) => `
<svg viewBox="0 0 120 132" role="img" aria-label="a wrapped gift">
  <defs>
    <linearGradient id="gb${hue}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#e3f1fb"/><stop offset="1" stop-color="#b9d9ef"/>
    </linearGradient>
    <linearGradient id="gl${hue}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#f3faff"/><stop offset="1" stop-color="#cfe6f6"/>
    </linearGradient>
    <linearGradient id="rb${hue}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffc3d2"/><stop offset="1" stop-color="#f58fab"/>
    </linearGradient>
  </defs>
  <ellipse cx="60" cy="124" rx="40" ry="6" fill="#e8a7bd" opacity=".3"/>
  <rect x="20" y="58" width="80" height="62" rx="7" fill="url(#gb${hue})" stroke="#9cc6e4" stroke-width="2"/>
  <rect x="12" y="42" width="96" height="22" rx="7" fill="url(#gl${hue})" stroke="#9cc6e4" stroke-width="2"/>
  <rect x="52" y="58" width="16" height="62" fill="url(#rb${hue})"/>
  <rect x="52" y="42" width="16" height="22" fill="url(#rb${hue})"/>
  <path d="M58 42C47 28 28 21 19 28c-8 7 0 20 15 21 9 1 18-2 24-7Z"
        fill="url(#rb${hue})" stroke="#e8789b" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M62 42C73 28 92 21 101 28c8 7 0 20-15 21-9 1-18-2-24-7Z"
        fill="url(#rb${hue})" stroke="#e8789b" stroke-width="2.2" stroke-linejoin="round"/>
  <path d="M38 33c7 3 14 7 19 12M82 33c-7 3-14 7-19 12" fill="none" stroke="#ea8ba6" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>
  <path d="M54 48c-5 9-9 16-9 23M66 48c5 9 9 16 9 23" fill="none" stroke="#f3a0b8" stroke-width="3.4" stroke-linecap="round"/>
  <ellipse cx="60" cy="43" rx="9.5" ry="8" fill="#ffd2de" stroke="#e8789b" stroke-width="2.2"/>
  <circle cx="57" cy="40.5" r="2.2" fill="#fff" opacity=".9"/>
  <path d="M99 14l1.6 4.4L105 20l-4.4 1.6L99 26l-1.6-4.4L93 20l4.4-1.6Z" fill="#ffe6a8"/>
</svg>`;

const TULIP = (x, y, s, rot, a, b) => `
<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <path d="M0 13C-13 13-16-2-14-14c-1-7 4-11 8-9-1-6 3-10 6-10s7 4 6 10c4-2 9 2 8 9C16-2 13 13 0 13Z"
        fill="${a}" stroke="#d2537c" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M-6-23C-6-9-4 3 0 13M6-23C6-9 4 3 0 13" fill="none" stroke="#d2537c" stroke-width="1.3" opacity=".65"/>
  <path d="M-9-17c2 6 2 14 1 20" fill="none" stroke="${b}" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>
</g>`;

const BOUQUET_SVG = () => {
  const heads = [
    [62, 62, 1.00, -13], [100, 48, 1.08, 0], [138, 62, 1.00, 13],
    [78, 92, 0.94, -7],  [122, 92, 0.94, 7], [100, 82, 1.02, 0],
    [50, 96, 0.84, -20], [150, 96, 0.84, 20]
  ];
  const shades = ["#f7a8c0", "#f287a8", "#fbc0d2", "#ee7ba0"];
  return `
<svg viewBox="0 0 200 250" role="img" aria-label="a bouquet of tulips">
  <g stroke="#7fae76" stroke-width="3.4" fill="none" stroke-linecap="round">
    <path d="M62 66C70 110 86 140 96 160"/>  <path d="M100 52C100 104 100 136 100 160"/>
    <path d="M138 66C130 110 114 140 104 160"/><path d="M78 96C84 124 92 144 98 160"/>
    <path d="M122 96C116 124 108 144 102 160"/><path d="M50 100C64 130 84 150 96 162"/>
    <path d="M150 100C136 130 116 150 104 162"/>
  </g>
  <path d="M74 118c-16 2-26 16-22 30 12 2 26-10 22-30Z" fill="#9ccb90" stroke="#7fae76" stroke-width="2"/>
  <path d="M126 118c16 2 26 16 22 30-12 2-26-10-22-30Z" fill="#9ccb90" stroke="#7fae76" stroke-width="2"/>
  ${heads.map(([x, y, s, r], i) => TULIP(x, y, s, r, shades[i % shades.length], "#ffffff")).join("")}
  <path d="M58 158h84l-18 72q-24 9-48 0Z" fill="#fff3f7" stroke="#eeb7cb" stroke-width="2.4" stroke-linejoin="round"/>
  <path d="M58 158h84l-5 20H63Z" fill="#fde6ee"/>
  <path d="M100 188c-12-9-26-8-26 2 0 7 14 8 26-2Z" fill="#f49ab6" stroke="#e0708f" stroke-width="2" stroke-linejoin="round"/>
  <path d="M100 188c12-9 26-8 26 2 0 7-14 8-26-2Z" fill="#f49ab6" stroke="#e0708f" stroke-width="2" stroke-linejoin="round"/>
  <path d="M96 192c-5 8-8 16-7 22M104 192c5 8 8 16 7 22" fill="none" stroke="#f49ab6" stroke-width="3" stroke-linecap="round"/>
  <circle cx="100" cy="188" r="6" fill="#ffc6d7" stroke="#e0708f" stroke-width="2"/>
</svg>`;
};

const KITTY_SVG = () => `
<svg viewBox="0 0 130 118" role="img" aria-label="a happy crying cat">
  <g fill="#ef9a52" stroke="#c9702f" stroke-width="2.4" stroke-linejoin="round">
    <path d="M26 40 22 12l25 14Z"/><path d="M92 40 96 12 71 26Z"/>
  </g>
  <path d="M26 40 23.5 21l17 9.5Z" fill="#ffd2b0"/>
  <path d="M92 40 94.5 21l-17 9.5Z" fill="#ffd2b0"/>
  <ellipse cx="59" cy="62" rx="43" ry="37" fill="#f6ab65" stroke="#c9702f" stroke-width="2.4"/>
  <ellipse cx="59" cy="74" rx="26" ry="20" fill="#fff4e6"/>
  <path d="M30 46c6-6 14-6 19-1" fill="none" stroke="#c9702f" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M88 46c-6-6-14-6-19-1" fill="none" stroke="#c9702f" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M38 62c4-7 11-7 15 0" fill="none" stroke="#5a3826" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M65 62c4-7 11-7 15 0" fill="none" stroke="#5a3826" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M45 68c0 9-4 13-4 18a4.5 4.5 0 0 0 9 0c0-5-5-9-5-18Z" fill="#9fd4f0" opacity=".95"/>
  <path d="M73 68c0 9-4 13-4 18a4.5 4.5 0 0 0 9 0c0-5-5-9-5-18Z" fill="#9fd4f0" opacity=".95"/>
  <ellipse cx="29" cy="70" rx="7" ry="5" fill="#f58ba6" opacity=".55"/>
  <ellipse cx="89" cy="70" rx="7" ry="5" fill="#f58ba6" opacity=".55"/>
  <path d="M59 72l-4 3M59 72l4 3" stroke="#5a3826" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <path d="M51 80c3 4 11 4 14 0" fill="none" stroke="#5a3826" stroke-width="2.6" stroke-linecap="round"/>
  <path d="M20 92c14 10 64 10 78 0l4 14c-20 9-66 9-86 0Z" fill="#e4576f" stroke="#bc3a52" stroke-width="2.2" stroke-linejoin="round"/>
  <g fill="#e8536f">
    <path d="M103 24c3-4 9-2 9 3 0 4-5 7-9 11-4-4-9-7-9-11 0-5 6-7 9-3Z"/>
    <path d="M116 46c2-3 6-1 6 2 0 3-3 5-6 8-3-3-6-5-6-8 0-3 4-5 6-2Z" opacity=".85"/>
    <path d="M94 6c2-3 6-1 6 2 0 3-3 5-6 7-3-2-6-4-6-7 0-3 4-5 6-2Z" opacity=".7"/>
  </g>
</svg>`;

/* ----------------------------------------------------------
   Falling petals
   ---------------------------------------------------------- */
function petals() {
  if (C.petals === false || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = $("#petals");
  const art = [
    '<svg viewBox="0 0 24 22" width="14" fill="#f3a3bd"><path d="M12 21C5 15.5 1 11.3 1 7.2 1 3.8 3.6 1.3 6.8 1.3 8.9 1.3 10.9 2.4 12 4.2c1.1-1.8 3.1-2.9 5.2-2.9C20.4 1.3 23 3.8 23 7.2 23 11.3 19 15.5 12 21Z"/></svg>',
    '<svg viewBox="0 0 20 20" width="12" fill="#f8c3d4"><path d="M10 1c5 3 8 7 8 11 0 4-4 7-8 7s-8-3-8-7c0-4 3-8 8-11Z"/></svg>',
    '<svg viewBox="0 0 20 20" width="10" fill="#ffd9e4"><circle cx="10" cy="10" r="8"/></svg>'
  ];
  const spawn = () => {
    const p = el("i", "petal", art[(Math.random() * art.length) | 0]);
    const dur = 9 + Math.random() * 10;
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    p.style.setProperty("--rot", (Math.random() * 720 - 360) + "deg");
    p.style.animationDuration = dur + "s";
    p.style.opacity = 0.35 + Math.random() * 0.45;
    box.appendChild(p);
    setTimeout(() => p.remove(), dur * 1000 + 200);
  };
  for (let i = 0; i < 10; i++) setTimeout(spawn, i * 700);
  setInterval(spawn, 1300);
}

function burst(x, y, n = 18) {
  const box = $("#burst");
  const glyphs = ["♥", "✨", "🌸", "♡"];
  for (let i = 0; i < n; i++) {
    const s = el("span", "spark", glyphs[(Math.random() * glyphs.length) | 0]);
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 190;
    s.style.left = x + "px"; s.style.top = y + "px";
    s.style.setProperty("--sx", Math.cos(a) * d + "px");
    s.style.setProperty("--sy", Math.sin(a) * d + "px");
    s.style.fontSize = 14 + Math.random() * 18 + "px";
    s.style.animationDelay = Math.random() * 0.18 + "s";
    box.appendChild(s);
    setTimeout(() => s.remove(), 1300);
  }
}

/* ----------------------------------------------------------
   Screen router
   ---------------------------------------------------------- */
const PAGES = ["flowers", "playlist", "letter"];
let current = "lock";

function show(name) {
  current = name;
  $$(".screen").forEach(s => s.classList.toggle("is-active", s.id === "screen-" + name));
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  const back = $("#back"), fwd = $("#fwd");
  const i = PAGES.indexOf(name);
  back.hidden = !(i >= 0 || name === "end");
  fwd.hidden  = i < 0;
  if (i >= 0) fwd.textContent = i === PAGES.length - 1 ? "Finish →" : "Next →";

  if (name === "playlist") player.onEnter();
  else player.pause();
  if (name === "letter") typeLetter();
}

$("#back").addEventListener("click", () => show("gifts"));
$("#fwd").addEventListener("click", () => {
  const i = PAGES.indexOf(current);
  show(i === PAGES.length - 1 ? "end" : PAGES[i + 1]);
});

/* ----------------------------------------------------------
   1. Lock screen
   ---------------------------------------------------------- */
const CODE = String(C.secretCode ?? "1412");
let entry = "", tries = 0;

function buildLock() {
  $("#lock-title").textContent = C.lock?.title ?? "Enter our secret code";

  (C.lock?.photos ?? []).slice(0, 2).forEach((src, i) => {
    const img = $(`.lace[data-i="${i}"] .lace__img`);
    if (img && src) img.setAttribute("href", src);
  });

  const dots = $("#dots");
  dots.innerHTML = "";
  for (let i = 0; i < CODE.length; i++) dots.appendChild(el("span", "dot", HEART));

  const keys = $("#keys");
  const layout = ["1","2","3","4","5","6","7","8","9","del","0","go"];
  layout.forEach(k => {
    const b = el("button", "key");
    b.type = "button";
    if (k === "del")      { b.className += " key--del"; b.innerHTML = "⌫"; b.setAttribute("aria-label", "delete"); }
    else if (k === "go")  { b.className += " key--go";  b.innerHTML = "♥";  b.setAttribute("aria-label", "unlock"); }
    else                  { b.textContent = k; }
    b.dataset.k = k;
    b.addEventListener("click", () => press(k));
    keys.appendChild(b);
  });
}

function paintDots() {
  $$(".dot").forEach((d, i) => d.classList.toggle("is-on", i < entry.length));
}

function press(k) {
  const hint = $("#hint");
  if (k === "del") { entry = entry.slice(0, -1); hint.textContent = " "; hint.classList.remove("is-bad"); }
  else if (k === "go") return submit();
  else if (entry.length < CODE.length) entry += k;
  paintDots();
  if (entry.length === CODE.length) setTimeout(submit, 220);
}

function submit() {
  if (entry.length < CODE.length) return;
  if (entry === CODE) return unlock();

  tries++;
  const pad = $("#pad"), hint = $("#hint");
  pad.classList.add("is-wrong");
  setTimeout(() => pad.classList.remove("is-wrong"), 500);
  hint.textContent = (tries >= 2 && C.codeHint) ? `hint — ${C.codeHint}` : (C.lock?.wrongMessage ?? "not quite, try again");
  hint.classList.add("is-bad");
  entry = ""; paintDots();
}

function unlock() {
  const r = $("#pad").getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, 26);
  if (C.rememberUnlock !== false) { try { sessionStorage.setItem("gift-unlocked", "1"); } catch {} }
  setTimeout(() => show("gifts"), 420);
}

document.addEventListener("keydown", e => {
  if (current !== "lock") return;
  if (/^[0-9]$/.test(e.key)) { flash(e.key); press(e.key); }
  else if (e.key === "Backspace") { e.preventDefault(); flash("del"); press("del"); }
  else if (e.key === "Enter") { flash("go"); press("go"); }
});
function flash(k) {
  const b = $(`.key[data-k="${k}"]`);
  if (!b) return;
  b.classList.add("is-hit");
  setTimeout(() => b.classList.remove("is-hit"), 110);
}

/* ----------------------------------------------------------
   2. Gift boxes
   ---------------------------------------------------------- */
function buildGifts() {
  $("#gifts-title").textContent = C.unlocked?.title ?? "You unlocked it";
  $("#gifts-sub").textContent   = C.unlocked?.subtitle ?? "";
  const labels = C.unlocked?.giftLabels ?? [];
  const box = $("#gifts");
  box.innerHTML = "";
  PAGES.forEach((page, i) => {
    const b = el("button", "gift");
    b.type = "button";
    b.innerHTML = GIFT_SVG(i) + `<span class="gift__label">${labels[i] ?? ""}</span>`;
    b.addEventListener("click", ev => {
      b.classList.add("is-open");
      burst(ev.clientX, ev.clientY, 14);
      setTimeout(() => { b.classList.remove("is-open"); show(page); }, 380);
    });
    box.appendChild(b);
  });
}

/* ----------------------------------------------------------
   3. Flowers
   ---------------------------------------------------------- */
function buildFlowers() {
  $("#flowers-title").textContent = C.flowers?.title ?? "Your Favorite Tulips";
  $("#bouquet").innerHTML = BOUQUET_SVG();
  const notes = C.flowers?.notes ?? [];
  const L = $("#notes-l"), R = $("#notes-r");
  L.innerHTML = R.innerHTML = "";
  notes.forEach((txt, i) => {
    const n = el("div", "note", txt);
    n.style.animationDelay = (0.25 + i * 0.13) + "s";
    (i % 2 ? R : L).appendChild(n);
  });
}

/* ----------------------------------------------------------
   4. Playlist
   ---------------------------------------------------------- */
const player = (() => {
  const tracks = (C.playlist?.tracks ?? []).filter(Boolean);
  const audio = new Audio();
  audio.preload = "none";
  let i = 0, playing = false, fake = null, fakeT = 0;

  const vinyl = () => $("#vinyl");
  const FAKE_LEN = 32;

  function paint() {
    const t = tracks[i] || { title: "—", artist: "—" };
    $("#tr-title").textContent  = t.title  || "—";
    $("#tr-artist").textContent = t.artist || "";
    $("#cover").innerHTML = t.cover
      ? `<img src="${t.cover}" alt="">`
      : `<span>${(t.title || "").toUpperCase()}<small>${(t.artist || "").toUpperCase()}</small></span>`;
    $("#tr-note").textContent = t.src ? "" : "no audio file yet — the record still spins ♪";
    $("#bar-fill").style.width = "0%";
  }

  function stopFake() { if (fake) { clearInterval(fake); fake = null; } }

  function play() {
    const t = tracks[i];
    if (!t) return;
    playing = true;
    $("#play").textContent = "❚❚";
    $("#play").setAttribute("aria-label", "pause");
    vinyl().classList.add("is-spinning");
    if (t.src) {
      if (audio.src !== new URL(t.src, location.href).href) audio.src = t.src;
      audio.play().catch(() => {});
    } else {
      stopFake();
      fake = setInterval(() => {
        fakeT = (fakeT + 0.25) % FAKE_LEN;
        $("#bar-fill").style.width = (fakeT / FAKE_LEN * 100) + "%";
      }, 250);
    }
  }

  function pause() {
    playing = false;
    $("#play").textContent = "▶";
    $("#play").setAttribute("aria-label", "play");
    vinyl()?.classList.remove("is-spinning");
    audio.pause();
    stopFake();
  }

  function goto(n) {
    const was = playing;
    pause(); stopFake(); fakeT = 0;
    i = (n + tracks.length) % tracks.length;
    paint();
    if (was) play();
  }

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) $("#bar-fill").style.width = (audio.currentTime / audio.duration * 100) + "%";
  });
  audio.addEventListener("ended", () => goto(i + 1));

  return {
    init() {
      $("#pl-title").textContent = C.playlist?.title ?? "A Playlist Made For You";
      $("#pl-sub").textContent   = C.playlist?.subtitle ?? "";
      $("#play").addEventListener("click", () => (playing ? pause() : play()));
      $("#prev").addEventListener("click", () => goto(i - 1));
      $("#next").addEventListener("click", () => goto(i + 1));
      paint();
    },
    onEnter() { if (!playing) vinyl().classList.remove("is-spinning"); },
    pause
  };
})();

/* ----------------------------------------------------------
   5. Letter
   ---------------------------------------------------------- */
let letterDone = false, letterTimer = null;

function typeLetter() {
  if (letterDone) return;
  const body = $("#letter-body"), sign = $("#letter-signoff");
  const paras = C.letter?.paragraphs ?? [];
  const speed = C.letter?.typeSpeed ?? 22;
  body.innerHTML = ""; sign.classList.remove("is-on");

  if (!speed) return finish();

  let p = 0, c = 0, node = null;
  const cursor = el("span", "cursor");

  (function step() {
    if (p >= paras.length) return finish();
    if (!node) { node = el("p"); node.style.margin = "0 0 32px"; body.appendChild(node); }
    const txt = paras[p];
    node.textContent = txt.slice(0, ++c);
    node.appendChild(cursor);
    if (c >= txt.length) { node.removeChild(cursor); p++; c = 0; node = null; letterTimer = setTimeout(step, 420); }
    else letterTimer = setTimeout(step, speed);
  })();

  function finish() {
    clearTimeout(letterTimer);
    body.innerHTML = paras.map(t => `<p style="margin:0 0 32px">${t}</p>`).join("");
    sign.textContent = C.letter?.signoff ?? "";
    sign.classList.add("is-on");
    letterDone = true;
  }
  body.parentElement.onclick = finish;   // tap the paper to skip ahead
}

/* ----------------------------------------------------------
   6. Ending
   ---------------------------------------------------------- */
function buildEnd() {
  $("#end-title").textContent = C.ending?.title ?? "That's all of it";
  $("#end-sub").textContent   = C.ending?.subtitle ?? "";
  const b = $("#replay");
  b.textContent = C.ending?.buttonLabel ?? "open it again";
  b.addEventListener("click", ev => { burst(ev.clientX, ev.clientY, 16); show("gifts"); });
}

/* ----------------------------------------------------------
   boot
   ---------------------------------------------------------- */
function boot() {
  document.title = (C.lock?.title ? "♡ " : "") + (document.title || "A Secret Code");
  $("#letter-title").textContent = C.letter?.title ?? "A Letter From My Heart";
  $("#kitty").innerHTML = KITTY_SVG();
  buildLock(); buildGifts(); buildFlowers(); player.init(); buildEnd();
  petals();

  let unlocked = false;
  if (C.rememberUnlock !== false) { try { unlocked = sessionStorage.getItem("gift-unlocked") === "1"; } catch {} }
  show(unlocked ? "gifts" : "lock");
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

})();
