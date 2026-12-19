const PICTURES = {
  flower: `
    <svg viewBox="0 0 400 400" role="img" aria-label="A flower with a stem and two leaves">
      <rect x="192" y="150" width="16" height="190" rx="8"></rect>
      <ellipse cx="140" cy="280" rx="52" ry="24" transform="rotate(-28 140 280)"></ellipse>
      <ellipse cx="262" cy="250" rx="52" ry="24" transform="rotate(28 262 250)"></ellipse>
      <circle cx="200" cy="96" r="42"></circle>
      <circle cx="246" cy="124" r="42"></circle>
      <circle cx="246" cy="178" r="42"></circle>
      <circle cx="200" cy="206" r="42"></circle>
      <circle cx="154" cy="178" r="42"></circle>
      <circle cx="154" cy="124" r="42"></circle>
      <circle cx="200" cy="150" r="34"></circle>
    </svg>`,
  fish: `
    <svg viewBox="0 0 400 400" role="img" aria-label="A fish with a tail, fins and bubbles">
      <ellipse cx="190" cy="200" rx="110" ry="70"></ellipse>
      <polygon points="300,200 370,150 370,250"></polygon>
      <polygon points="170,135 210,90 235,140"></polygon>
      <polygon points="170,262 205,310 230,258"></polygon>
      <circle cx="130" cy="180" r="12"></circle>
      <circle cx="330" cy="110" r="16"></circle>
      <circle cx="355" cy="70" r="10"></circle>
    </svg>`,
  rocket: `
    <svg viewBox="0 0 400 400" role="img" aria-label="A rocket with a window, fins and a flame">
      <path d="M200 40 C 250 90 265 160 250 250 L 150 250 C 135 160 150 90 200 40 Z"></path>
      <circle cx="200" cy="140" r="34"></circle>
      <path d="M150 200 L 100 290 L 150 270 Z"></path>
      <path d="M250 200 L 300 290 L 250 270 Z"></path>
      <path d="M170 252 L 200 330 L 230 252 Z"></path>
      <circle cx="90" cy="80" r="10"></circle>
      <circle cx="320" cy="60" r="14"></circle>
      <circle cx="330" cy="180" r="8"></circle>
    </svg>`
};

const PALETTE = [
  "#ff6f61", "#ffa94d", "#ffd93b", "#8ce99a",
  "#37cbb2", "#4aa8ff", "#7a5cff", "#ff8fc7",
  "#c98b5e", "#8a5a44", "#283044", "#ffffff"
];

const stage = document.getElementById("coloring-stage");
const paletteEl = document.getElementById("palette");

let currentColor = PALETTE[0];
let currentPicture = "flower";

function renderPicture(name) {
  currentPicture = name;
  stage.innerHTML = PICTURES[name];
  stage.querySelectorAll("svg > *").forEach((shape) => {
    shape.addEventListener("click", () => {
      shape.style.fill = currentColor;
    });
  });
  document.querySelectorAll("[data-picture]").forEach((button) => {
    button.classList.toggle("active", button.dataset.picture === name);
  });
}

PALETTE.forEach((color, index) => {
  const swatch = document.createElement("button");
  swatch.type = "button";
  swatch.className = "swatch";
  swatch.style.background = color;
  swatch.setAttribute(
    "aria-label",
    index === PALETTE.length - 1 ? "Eraser (white)" : "Color " + (index + 1)
  );
  if (index === 0) swatch.classList.add("active");
  swatch.addEventListener("click", () => {
    currentColor = color;
    paletteEl.querySelectorAll(".swatch").forEach((s) => s.classList.remove("active"));
    swatch.classList.add("active");
  });
  paletteEl.appendChild(swatch);
});

document.querySelectorAll("[data-picture]").forEach((button) => {
  button.addEventListener("click", () => renderPicture(button.dataset.picture));
});

document.getElementById("reset").addEventListener("click", () => {
  renderPicture(currentPicture);
});

renderPicture(currentPicture);
