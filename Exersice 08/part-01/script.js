let topBox = document.getElementById("topBox");
let mid1 = document.getElementById("mid1");
let mid2 = document.getElementById("mid2");
let mid3 = document.getElementById("mid3");
let mid4 = document.getElementById("mid4");
let bottomBox = document.getElementById("bottomBox");

let positions = [topBox, mid1, mid2, mid3, mid4, bottomBox];

let colors = ["red", "green", "blue", "yellow", "pink", "purple"];

function renderQueue() {
  for (let i = 0; i < positions.length; i++) {
    positions[i].className = "box";
    if (positions[i] === topBox) positions[i].classList.add("top-box");
    if (positions[i] === bottomBox) positions[i].classList.add("bottom-box");
    positions[i].classList.add(colors[i]);
  }
}

function moveQueue() {
  let lastColor = colors[colors.length - 1];
  colors.pop();
  colors.unshift(lastColor);
  renderQueue();
}

renderQueue();
setInterval(moveQueue, 1000);