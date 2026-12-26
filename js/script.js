/* =========================================================
   A LITTLE SOMETHING FOR ANGGUNLY — script.js
   All content arrays below are meant to be edited by hand:
   swap placeholder text / photo paths once real photos and
   stories are ready.
   ========================================================= */

/* ---------------------------------------------------------
   1. EDITABLE CONTENT
   --------------------------------------------------------- */

// Photo gallery placeholders.
// Once real photos are in assets/images/, replace `src: null`
// with e.g. src: "assets/images/photo-01.jpg"
const galleryPhotos = [
  { src: "assets/images/photo-01.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-02.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-03.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-04.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-05.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-06.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-07.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-08.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-09.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-10.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-11.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-12.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-13.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-14.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-15.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-16.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-17.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-18.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-19.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-20.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-21.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-22.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-23.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-24.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-25.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-26.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-27.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-28.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-29.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-30.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-31.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-32.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-33.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-34.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-35.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-36.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-37.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-38.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-39.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-40.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-41.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-42.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-43.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-44.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-45.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-46.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-47.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-48.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-49.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-50.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-51.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-52.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-53.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-54.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-55.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-56.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-57.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-58.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-59.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-60.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-61.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-62.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-63.jpg", caption: "a moment that stuck around" },
  { src: "assets/images/photo-64.jpg", caption: "nothing fancy, just nice" },
  { src: "assets/images/photo-65.jpg", caption: "a little moment worth keeping" },
  { src: "assets/images/photo-66.jpg", caption: "somewhere nice, back then" },
  { src: "assets/images/photo-67.jpg", caption: "a smile caught on camera" },
  { src: "assets/images/photo-68.jpg", caption: "just a regular day, made brighter" },
  { src: "assets/images/photo-69.jpg", caption: "a quiet little memory" },
  { src: "assets/images/photo-70.jpg", caption: "one of the good days" },
  { src: "assets/images/photo-71.jpg", caption: "a moment that stuck around" },
];

// Timeline placeholders — edit date + text freely.
const timelineEvents = [
  { date: "someday", text: "A little moment worth remembering goes here." },
  { date: "another day", text: "Another small story, waiting to be written in." },
  { date: "and another", text: "This space is yours to fill with the real memories." },
];

// Random sweet messages for the surprise button.
const surpriseMessages = [
  "You just made this little corner of the internet a bit brighter.",
  "Here's a small reminder: you're doing better than you think.",
  "Somewhere, someone is quietly glad you exist. It's me.",
  "Take a deep breath. You're allowed to feel good today.",
  "Small surprise, same message: you matter.",
];

/* ---------------------------------------------------------
   2. WELCOME SCREEN -> SITE
   --------------------------------------------------------- */

const welcomeScreen = document.getElementById("welcome");
const siteMain = document.getElementById("site");
const openBtn = document.getElementById("openSurpriseBtn");

openBtn.addEventListener("click", () => {
  welcomeScreen.classList.add("is-closing");
  siteMain.hidden = false;
  setTimeout(() => {
    welcomeScreen.hidden = true;
    initReveal(); // re-check what's visible once site is shown
  }, 650);
});

/* ---------------------------------------------------------
   3. MOBILE NAV
   --------------------------------------------------------- */

const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("[data-nav]").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* ---------------------------------------------------------
   4. FLOATING HEARTS / PETALS BACKGROUND
   --------------------------------------------------------- */

const floatiesLayer = document.getElementById("floaties");
const floatieSymbols = ["\u2661", "\u2765", "\u273F"]; // heart, heart, flower-ish

function spawnFloatie() {
  const el = document.createElement("span");
  el.className = "floatie";
  el.textContent =
    floatieSymbols[Math.floor(Math.random() * floatieSymbols.length)];
  el.style.left = Math.random() * 100 + "vw";
  el.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
  el.style.fontSize = 0.8 + Math.random() * 1.2 + "rem";
  const duration = 10 + Math.random() * 8;
  el.style.animationDuration = duration + "s";
  floatiesLayer.appendChild(el);
  setTimeout(() => el.remove(), duration * 1000);
}

// Gentle, low-frequency spawn so it stays lightweight.
setInterval(spawnFloatie, 1800);
for (let i = 0; i < 3; i++) setTimeout(spawnFloatie, i * 500);

/* ---------------------------------------------------------
   5. FADE-IN ON SCROLL
   --------------------------------------------------------- */

let revealObserver;

function initReveal() {
  const targets = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!targets.length) return;

  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
  }

  targets.forEach((t) => revealObserver.observe(t));
}

/* ---------------------------------------------------------
   6. PHOTO GALLERY (polaroid / scrapbook) + LIGHTBOX
   --------------------------------------------------------- */

const galleryGrid = document.getElementById("galleryGrid");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

function buildGallery() {
  galleryPhotos.forEach((photo, i) => {
    const card = document.createElement("button");
    card.className = "polaroid";
    card.style.setProperty("--tilt", (i % 2 === 0 ? -1 : 1) * (1 + (i % 3)) + "deg");
    card.setAttribute("aria-label", "Buka foto: " + photo.caption);

    if (photo.src) {
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";
      card.appendChild(img);
    } else {
      const placeholder = document.createElement("span");
      placeholder.className = "polaroid-ph";
      placeholder.textContent = "photo coming soon";
      card.appendChild(placeholder);
    }

    const caption = document.createElement("span");
    caption.className = "polaroid-caption";
    caption.textContent = photo.caption;
    card.appendChild(caption);

    card.addEventListener("click", () => openLightbox(photo));
    galleryGrid.appendChild(card);
  });
}

function openLightbox(photo) {
  if (photo.src) {
    lightboxImg.src = photo.src;
    lightboxImg.alt = photo.caption;
    lightboxImg.hidden = false;
  } else {
    lightboxImg.hidden = true;
  }
  lightboxCaption.textContent = photo.caption;
  lightbox.hidden = false;
}

lightboxClose.addEventListener("click", () => (lightbox.hidden = true));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) lightbox.hidden = true;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !lightbox.hidden) lightbox.hidden = true;
});

/* ---------------------------------------------------------
   7. TIMELINE
   --------------------------------------------------------- */

function buildTimeline() {
  const list = document.getElementById("timelineList");
  timelineEvents.forEach((ev) => {
    const li = document.createElement("li");
    li.className = "timeline-item reveal";
    li.innerHTML =
      '<span class="timeline-date">' + ev.date + "</span>" +
      '<p class="timeline-text">' + ev.text + "</p>";
    list.appendChild(li);
  });
}

/* ---------------------------------------------------------
   8. FLIP CARDS (What Makes You Special)
   --------------------------------------------------------- */

document.querySelectorAll(".flip-card").forEach((card) => {
  const face = card.querySelector(".flip-card-face");
  const original = face.textContent;
  card.addEventListener("click", () => {
    const flipped = card.classList.toggle("is-flipped");
    face.textContent = flipped ? card.dataset.msg : original;
  });
});

/* ---------------------------------------------------------
   9. ENVELOPE / LETTER
   --------------------------------------------------------- */

const envelopeBtn = document.getElementById("envelopeBtn");
const letter = document.getElementById("letter");

envelopeBtn.addEventListener("click", () => {
  const isOpen = envelopeBtn.classList.toggle("is-open");
  if (isOpen) {
    letter.hidden = false;
    requestAnimationFrame(() => letter.classList.add("is-visible"));
  } else {
    letter.hidden = true;
  }
});

/* ---------------------------------------------------------
   10. LITTLE SURPRISE (confetti hearts + random message)
   --------------------------------------------------------- */

const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessageEl = document.getElementById("surpriseMessage");

function spawnConfettiHeart() {
  const el = document.createElement("span");
  el.className = "confetti-heart";
  el.textContent = "\u2764";
  el.style.left = Math.random() * 100 + "vw";
  el.style.animationDuration = 2 + Math.random() * 1.5 + "s";
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 4000);
}

surpriseBtn.addEventListener("click", () => {
  for (let i = 0; i < 24; i++) {
    setTimeout(spawnConfettiHeart, i * 60);
  }
  const msg =
    surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
  surpriseMessageEl.textContent = msg;
});

/* ---------------------------------------------------------
   11. BACKGROUND MUSIC TOGGLE (never autoplays)
   --------------------------------------------------------- */

const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const bgMusic = document.getElementById("bgMusic");

musicToggle.addEventListener("click", () => {
  if (!bgMusic.querySelector("source")) {
    musicLabel.textContent = "Add a song in assets/music first";
    return;
  }
  if (bgMusic.paused) {
    bgMusic.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Pause the music";
  } else {
    bgMusic.pause();
    musicToggle.setAttribute("aria-pressed", "false");
    musicLabel.textContent = "Play a little music";
  }
});

/* ---------------------------------------------------------
   12. INIT
   --------------------------------------------------------- */

buildGallery();
buildTimeline();
initReveal();
