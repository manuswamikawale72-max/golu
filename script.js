const screens = ["welcome", "story", "gallery", "letter"];
let chapterIndex = 0;

const chapters = [
  {
    label: "CHAPTER 01", emoji: "📚", title: "Operation: Notes",
    copy: "I had a crush on you in college, Golu, but I was too shy to walk up and start a conversation. So I came up with a very important academic plan: ask you for notes. 😂",
    choices: [
      ["A. He really needed the notes 📖", "Not quite, Golu! The notes were just my official excuse. I really wanted a reason to talk to you. 😏"],
      ["B. He wanted a reason to talk to you ❤️", "Correct! My real mission was YOU, Pillu. The notes were just a bonus. 😂"],
      ["C. He had forgotten how to study 😭", "Possible... but there was definitely a crush involved. 🙈"]
    ],
    correct: 1
  },
  {
    label: "CHAPTER 02", emoji: "📱", title: "The WhatsApp Era",
    copy: "You sent me the notes! Soon, we started talking regularly on WhatsApp. I could chat comfortably behind a screen, but face-to-face in college? My confidence went missing. 😂",
    choices: [
      ["A. He was suddenly super confident 😎", "Haha, not even close. This boy was still shy in person!"],
      ["B. WhatsApp was his comfort zone 💬", "Exactly! I could chat with you for hours online, but in college I was still shy. 🙈"],
      ["C. He stopped replying 😂", "No way. He was probably waiting for the next notification!"]
    ],
    correct: 1
  },
  {
    label: "CHAPTER 03", emoji: "🦋", title: "Little by Little",
    copy: "I started looking forward to your messages. We shared personal things, got to know each other, and slowly I became more comfortable around you. Seeing you in college still gave me butterflies.",
    choices: [
      ["A. Her messages became the best notifications 💗", "Yes! Seeing your name on my screen could make my whole day."],
      ["B. They only talked about notes 📚", "Golu, the notes chapter was long over! 😂"],
      ["C. He never got shy again 😌", "He became more comfortable with time, but the butterflies stayed."]
    ],
    correct: 0
  },
  {
    label: "CHAPTER 04", emoji: "💌", title: "The Unexpected Confession",
    copy: "We were still talking as friends, and I hadn't confessed my feelings. Then, during an argument, you started talking as if you loved me. So I finally asked: “Why are you talking like you love me?” And you answered...",
    choices: [
      ["A. “Maybe I do.” 🙈", "Close to the plot, but she was even more direct..."],
      ["B. “YES.” ❤️", "THAT'S THE ONE! The answer he secretly wanted to hear. 🥹"],
      ["C. “Send me the notes first.” 😂", "Haha! Wrong story, Pillu."]
    ],
    correct: 1,
    reveal: "You said YES. I was blushing, and I said yes too — because that was exactly what I had secretly been hoping to hear."
  },
  {
    label: "CHAPTER 05", emoji: "❤️", title: "13 December 2024",
    copy: "One simple message asking you for notes. Our regular WhatsApp conversations. Me slowly becoming comfortable around you. Your unexpected confession. And on 13 December 2024, we became a couple. The day our story changed. ❤️",
    choices: [
      ["A. Replay our story ↻", "Our beginning is worth reliving. ❤️"],
      ["B. Visit our memory lane 📸", "Let's look at a few moments we've captured together."],
      ["C. Read my letter 💌", "A little note from your favourite notes-requesting idiot."]
    ],
    correct: 2
  }
];

const captions = [
  "Our first photo together — the navy-blue formal look. ♡",
  "A little selfie, a little smile, a lot of us.",
  "A traditional-day memory to keep forever.",
  "A bright day in our story.",
  "The smiles say enough. ❤️",
  "A favourite close moment.",
  "A hug that feels like home.",
  "A cafe memory with my favourite person.",
  "A little dreamy version of us.",
  "College days — where our story began.",
  "Silly filters, real smiles. 😂",
  "One more beautiful memory together."
];

const photos = [
  "first-memory.webp", "whatsapp-selfie.webp", "traditional-memory.webp",
  "orange-outfit-memory.webp", "bike-smile.webp", "bike-hug.webp",
  "back-hug.webp", "cafe-memory.webp", "couple-watercolor.webp",
  "classroom-memory.webp", "bunny-filter-selfie.webp", "bike-together.webp"
];

function showScreen(id) {
  screens.forEach(screen => document.getElementById(screen).classList.toggle("active", screen === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderChapter() {
  const c = chapters[chapterIndex];
  document.getElementById("chapterLabel").textContent = c.label;
  document.getElementById("progressText").textContent = `${chapterIndex + 1} / ${chapters.length}`;
  document.getElementById("progressBar").style.width = `${((chapterIndex + 1) / chapters.length) * 100}%`;
  document.getElementById("storyEmoji").textContent = c.emoji;
  document.getElementById("storyTitle").textContent = c.title;
  document.getElementById("storyCopy").textContent = c.copy;
  document.getElementById("feedback").textContent = "";
  document.getElementById("continueBtn").classList.add("hidden");

  const area = document.getElementById("choiceArea");
  area.innerHTML = "";
  c.choices.forEach(([label, response], index) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = label;
    button.addEventListener("click", () => {
      document.querySelectorAll(".choice").forEach(b => b.disabled = true);
      const isCorrect = index === c.correct;
      document.getElementById("feedback").textContent =
        isCorrect ? response : response + " Try the other answer! 💗";
      if (!isCorrect) {
        document.querySelectorAll(".choice").forEach((b, i) => {
          if (i !== index) b.disabled = false;
        });
        return;
      }
      if (c.reveal) document.getElementById("feedback").textContent += " " + c.reveal;
      const next = document.getElementById("continueBtn");
      next.textContent = chapterIndex === chapters.length - 1 ? "Open our memory lane 📸" : "Continue our story →";
      next.classList.remove("hidden");
    });
    area.appendChild(button);
  });
}

function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  photos.forEach((photo, index) => {
    const card = document.createElement("button");
    card.className = "memory";
    card.type = "button";
    card.innerHTML = `<img src="images/${photo}" alt="Memory ${index + 1}" loading="lazy"><p>${captions[index]}</p>`;
    card.addEventListener("click", () => {
      document.getElementById("lightboxImage").src = `images/${photo}`;
      document.getElementById("lightboxCaption").textContent = captions[index];
      document.getElementById("lightbox").classList.add("open");
    });
    grid.appendChild(card);
  });
}

document.getElementById("startBtn").addEventListener("click", () => {
  chapterIndex = 0; renderChapter(); showScreen("story");
});
document.getElementById("continueBtn").addEventListener("click", () => {
  if (chapterIndex < chapters.length - 1) {
    chapterIndex++;
    renderChapter();
  } else {
    buildGallery();
    showScreen("gallery");
  }
});
document.getElementById("letterBtn").addEventListener("click", () => showScreen("letter"));
document.getElementById("restartBtn").addEventListener("click", () => showScreen("welcome"));
document.getElementById("closeLightbox").addEventListener("click", () => document.getElementById("lightbox").classList.remove("open"));
document.getElementById("lightbox").addEventListener("click", e => {
  if (e.target.id === "lightbox") e.currentTarget.classList.remove("open");
});

function floatHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = ["♡", "♥", "✦"][Math.floor(Math.random() * 3)];
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${7 + Math.random() * 6}s`;
  document.querySelector(".floating-hearts").appendChild(heart);
  setTimeout(() => heart.remove(), 14000);
}
setInterval(floatHeart, 900);
