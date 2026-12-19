const WORDS = [
  { word: "CAT", emoji: "🐱" },
  { word: "DOG", emoji: "🐶" },
  { word: "SUN", emoji: "☀️" },
  { word: "FISH", emoji: "🐟" },
  { word: "STAR", emoji: "⭐" },
  { word: "BIRD", emoji: "🐦" },
  { word: "CAKE", emoji: "🍰" },
  { word: "MOON", emoji: "🌙" },
  { word: "TREE", emoji: "🌳" },
  { word: "BOAT", emoji: "⛵" },
  { word: "FROG", emoji: "🐸" },
  { word: "BEE", emoji: "🐝" }
];

const ROUND = 8;
const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const slotsEl = document.getElementById("slots");
const bubblesEl = document.getElementById("bubbles");
const emojiEl = document.getElementById("emoji-hint");
const wordCountEl = document.getElementById("word-count");
const overlay = document.getElementById("win-overlay");

let queue = [];
let index = 0;
let current = null;
let filled = 0;

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function loadWord() {
  current = queue[index];
  filled = 0;
  wordCountEl.textContent = "Word " + (index + 1) + " of " + ROUND;
  emojiEl.textContent = current.emoji;

  slotsEl.innerHTML = "";
  for (let i = 0; i < current.word.length; i++) {
    const slot = document.createElement("span");
    slot.className = "slot";
    slotsEl.appendChild(slot);
  }

  const letters = current.word.split("");
  letters.push(ALPHABET[Math.floor(Math.random() * ALPHABET.length)]);

  bubblesEl.innerHTML = "";
  shuffle(letters).forEach((letter) => {
    const bubble = document.createElement("button");
    bubble.type = "button";
    bubble.className = "bubble";
    bubble.textContent = letter;
    bubble.dataset.letter = letter;
    bubble.setAttribute("aria-label", "Letter " + letter);
    bubble.addEventListener("click", () => pick(bubble));
    bubblesEl.appendChild(bubble);
  });
}

function pick(bubble) {
  if (!current || bubble.classList.contains("pop")) return;

  if (bubble.dataset.letter === current.word[filled]) {
    const slot = slotsEl.querySelectorAll(".slot")[filled];
    slot.textContent = bubble.dataset.letter;
    slot.classList.add("filled");
    bubble.classList.add("pop");
    filled++;

    if (filled === current.word.length) {
      current = null;
      setTimeout(() => {
        index++;
        if (index >= ROUND) {
          overlay.hidden = false;
          document.getElementById("play-again").focus();
        } else {
          loadWord();
        }
      }, 900);
    }
  } else {
    bubble.classList.add("wrong");
    setTimeout(() => bubble.classList.remove("wrong"), 350);
  }
}

function startRound() {
  overlay.hidden = true;
  queue = shuffle(WORDS).slice(0, ROUND);
  index = 0;
  current = null;
  loadWord();
}

document.getElementById("reset").addEventListener("click", startRound);
document.getElementById("play-again").addEventListener("click", startRound);

startRound();
