/* ============================================================
   EDIT ME — this is the only file you need to touch.
   Everything below controls what your gift says and shows.
   ============================================================ */

window.GIFT_CONFIG = {

  /* ---- 1. THE SECRET CODE ------------------------------- */
  // Any length you like (4 is the classic). Digits only.
  secretCode: "0404",
  // Shown under the dots after 2 wrong tries. Set to "" for no hint.
  codeHint: "the day we first talked 💭",

  /* ---- 2. LOCK SCREEN ----------------------------------- */
  lock: {
    title: "Enter our secret code",
    // Two photos in the lace heart frames. Swap in your own jpg/png.
    photos: ["assets/photo-1.svg", "assets/photo-2.svg"],
    wrongMessage: "not quite, try again 🥺"
  },

  /* ---- 3. UNLOCKED SCREEN ------------------------------- */
  unlocked: {
    title: "You unlocked it",
    subtitle: "Your surprises are waiting for you",
    // Labels under each gift box, in order.
    giftLabels: ["for you", "press play", "read me"]
  },

  /* ---- 4. GIFT ONE — THE FLOWERS ------------------------ */
  flowers: {
    title: "Your Favorite Tulips",
    // Little love notes that float around the bouquet (6 is the sweet spot).
    notes: [
      "You make my heart bloom",
      "I choose you every day",
      "Life feels sweeter with you",
      "My love for you keeps growing",
      "You make every moment tender",
      "My heart will always choose you"
    ]
  },

  /* ---- 5. GIFT TWO — THE PLAYLIST ----------------------- */
  playlist: {
    title: "A Playlist Made For You",
    subtitle: "songs that somehow sound like us",
    // `src` is optional. Drop mp3 files in assets/ and point to them,
    // or leave src empty and the record just spins while you hum along.
    tracks: [
      { title: "Lover",            artist: "Taylor Swift",  cover: "", src: "" },
      { title: "Die With A Smile", artist: "Lady Gaga",     cover: "", src: "" },
      { title: "Until I Found You", artist: "Stephen Sanchez", cover: "", src: "" }
    ]
  },

  /* ---- 6. GIFT THREE — THE LETTER ----------------------- */
  letter: {
    title: "A Letter From My Heart",
    // Each string is one paragraph. It types itself out on screen.
    paragraphs: [
      "You make my life feel more beautiful and meaningful, and I feel so lucky to have you. I love you wholeheartedly, and I can't wait to continue loving you for the rest of my life.",
      "You make me smile, you make me feel safe, and you bring so much happiness into my world. I know I tell you this every day, but you truly are the most beautiful person in my eyes.",
      "Thank you for being you and for filling my heart with so much love. No matter what happens, I will always choose you."
    ],
    signoff: "Always, forever. ♥",
    // Speed of the typewriter, ms per character. 0 = show instantly.
    typeSpeed: 22
  },

  /* ---- 7. THE ENDING ------------------------------------ */
  ending: {
    title: "That's all of it",
    subtitle: "every bit of it was made for you",
    buttonLabel: "open it again"
  },

  /* ---- 8. EXTRAS ---------------------------------------- */
  // Falling petals in the background.
  petals: true,
  // Remember the unlock until the browser tab is closed.
  rememberUnlock: true
};
