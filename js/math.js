const TOTAL = 10;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const fillEl = document.getElementById("rocket-fill");
const rocketEl = document.getElementById("rocket");
const scoreEl = document.getElementById("score");
const overlay = document.getElementById("win-overlay");

let score = 0;
let current = null;

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeQuestion() {
  const useAdd = Math.random() < 0.5;
  let answer;
  let text;

  if (useAdd) {
    const a = randInt(1, 10);
    const b = randInt(1, 10);
    answer = a + b;
    text = a + " + " + b + " = ?";
  } else {
    const a = randInt(3, 15);
    const b = randInt(1, a);
    answer = a - b;
    text = a + " − " + b + " = ?";
  }

  const choices = new Set([answer]);
  while (choices.size < 3) {
    const candidate = answer + randInt(1, 5) * (Math.random() < 0.5 ? -1 : 1);
    if (candidate >= 0) choices.add(candidate);
  }

  return { text, answer, choices: shuffle(Array.from(choices)) };
}

function renderQuestion() {
  current = makeQuestion();
  questionEl.textContent = current.text;
  answersEl.innerHTML = "";
  current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-btn";
    button.textContent = String(choice);
    button.addEventListener("click", () => answer(button, choice));
    answersEl.appendChild(button);
  });
}

function answer(button, value) {
  if (!current || button.disabled) return;

  if (value === current.answer) {
    button.classList.add("correct");
    answersEl.querySelectorAll("button").forEach((b) => {
      b.disabled = true;
    });
    score++;
    scoreEl.textContent = score + " / " + TOTAL;
    const percent = (score / TOTAL) * 100;
    fillEl.style.width = percent + "%";
    rocketEl.style.left = Math.min(percent, 96) + "%";

    setTimeout(() => {
      if (score >= TOTAL) {
        overlay.hidden = false;
        document.getElementById("play-again").focus();
      } else {
        renderQuestion();
      }
    }, 650);
  } else {
    button.classList.add("wrong");
    setTimeout(() => button.classList.remove("wrong"), 350);
  }
}

function reset() {
  overlay.hidden = true;
  score = 0;
  scoreEl.textContent = "0 / " + TOTAL;
  fillEl.style.width = "0%";
  rocketEl.style.left = "0%";
  renderQuestion();
}

document.getElementById("reset").addEventListener("click", reset);
document.getElementById("play-again").addEventListener("click", reset);

renderQuestion();
