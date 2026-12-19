const EMOJIS = ["🐶", "🐱", "🐸", "🦊", "🐼", "🦁", "🐵", "🐷"];

const board = document.getElementById("memory-board");
const movesEl = document.getElementById("moves");
const pairsEl = document.getElementById("pairs");
const overlay = document.getElementById("win-overlay");
const winText = document.getElementById("win-text");

let firstCard = null;
let secondCard = null;
let lock = false;
let moves = 0;
let matched = 0;

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildBoard() {
  board.innerHTML = "";
  const deck = shuffle(EMOJIS.concat(EMOJIS));
  deck.forEach((emoji, index) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "memory-card";
    card.dataset.emoji = emoji;
    card.setAttribute("aria-label", "Hidden card " + (index + 1));
    card.innerHTML =
      '<span class="inner">' +
        '<span class="face front" aria-hidden="true">?</span>' +
        '<span class="face back" aria-hidden="true">' + emoji + "</span>" +
      "</span>";
    card.addEventListener("click", () => flip(card));
    board.appendChild(card);
  });
}

function flip(card) {
  if (lock || card.classList.contains("flipped") || card.classList.contains("matched")) {
    return;
  }
  card.classList.add("flipped");

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  moves++;
  movesEl.textContent = String(moves);
  lock = true;

  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    const a = firstCard;
    const b = secondCard;
    setTimeout(() => {
      a.classList.add("matched");
      b.classList.add("matched");
      firstCard = null;
      secondCard = null;
      lock = false;
      matched++;
      pairsEl.textContent = matched + " / " + EMOJIS.length;
      if (matched === EMOJIS.length) {
        setTimeout(win, 450);
      }
    }, 350);
  } else {
    setTimeout(() => {
      firstCard.classList.remove("flipped");
      secondCard.classList.remove("flipped");
      firstCard = null;
      secondCard = null;
      lock = false;
    }, 800);
  }
}

function win() {
  const stars = moves <= 12 ? "⭐⭐⭐" : moves <= 18 ? "⭐⭐" : "⭐";
  winText.textContent = "You found all the animals in " + moves + " moves! " + stars;
  overlay.hidden = false;
  document.getElementById("play-again").focus();
}

function reset() {
  overlay.hidden = true;
  firstCard = null;
  secondCard = null;
  lock = false;
  moves = 0;
  matched = 0;
  movesEl.textContent = "0";
  pairsEl.textContent = "0 / " + EMOJIS.length;
  buildBoard();
}

document.getElementById("reset").addEventListener("click", reset);
document.getElementById("play-again").addEventListener("click", reset);

buildBoard();
