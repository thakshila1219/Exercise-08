let queue = document.getElementById("queue");
let houseBox = document.getElementById("houseBox");

let letters = ["D", "E", "F", "A", "B", "C"];
let isNight = false;

function createPerson(letter) {
  return `
    <div class="person-wrap">
      <img src="assets/12.gif" alt="person">
      <div class="label">${letter}</div>
    </div>
  `;
}

function renderQueue() {
  queue.innerHTML = "";

  for (let i = 0; i < letters.length; i++) {
    queue.innerHTML += createPerson(letters[i]);
  }
}

function rotateQueue() {
  let lastLetter = letters.pop();
  letters.unshift(lastLetter);

  renderQueue();

  isNight = !isNight;
  houseBox.classList.toggle("night", isNight);
}

renderQueue();
setInterval(rotateQueue, 1300);