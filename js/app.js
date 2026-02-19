const memes = [
  { name: "babyyoda", image: "babyyoda.jpeg" },
  { name: "badluckbrian", image: "badluckbrian.gif" },
  { name: "cat", image: "cat.avif" },
  { name: "cryingmichaeljordan", image: "cryingmichaeljordan.jpeg" },
  { name: "distractedboyfriend", image: "distractedboyfriend.webp" },
  { name: "evilkermit", image: "evilkermit.gif" },
  { name: "happyleo", image: "happyleo.jpeg" },
  { name: "homerbacksinbush", image: "homerbacksinbush.gif" },
  { name: "overlyattachedgirlfriend", image: "overlyattachedgirlfriend.gif" },
  { name: "pepethefrog", image: "pepethefrog.avif" },
  { name: "spidermanpointing", image: "spidermanpointing.jpeg" },
  { name: "successkid", image: "successkid.gif" },
  { name: "thatdbegreat", image: "thatdbegreat.jpeg" },
  { name: "thinkaboutit", image: "thinkaboutit.gif" },
  { name: "thisisfine", image: "thisisfine.gif" },
];

const board = document.querySelector(".board");
const move = document.getElementById("moves");
const time = document.getElementById("time");
const result = document.getElementById("result");
const reset = document.getElementById("reset");

let first = null;
let second = null;
let lock = false;
let moves = 0;
let matchedPairs = 0;
let seconds = 0;
let interval = null; 
let timerStarted = false;

const pairsNeeded = 15;

// Fisher-Yates Shuffle
function shuffle(deck) {
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

function startTimer() {
  if (timerStarted) return;
  timerStarted = true;
  interval = setInterval(function() {
    seconds++;
    time.textContent = "Time: " + seconds + "s";
  }, 1000);
}

function init() {
  clearInterval(interval);
  [first, second, lock, timerStarted] = [null, null, false, false];
  [seconds, moves, matchedPairs] = [0, 0, 0];
  
  time.textContent = "Time: 0s";
  move.textContent = "Moves: 0";
  result.textContent = "";
  board.innerHTML = ""; 

  const deck = shuffle([...memes, ...memes]);

  deck.forEach(function(meme) {
    const card = document.createElement("div");
    card.className = "card";
    card.dataset.name = meme.name;
    
    card.innerHTML = `
      <div class="card-inner">
        <div class="card-back"></div>
        <div class="card-front" style="background-image: url('assets/images/${meme.image}')"></div>
      </div>
    `;

    card.addEventListener("click", cardClick);
    board.appendChild(card); 
  });
}

function cardClick() {
  if (lock || this === first || this.classList.contains("flip")) return;

  startTimer();
  this.classList.add("flip");

  if (!first) {
    first = this;
    return;
  }

  second = this;
  moves++;
  move.textContent = "Moves: " + moves;

  checkForMatch();
}

function checkForMatch() {
  const isMatch = first.dataset.name === second.dataset.name;

  if (isMatch) {
    disableCards();
  } else {
    unflipCards();
  }
}

function disableCards() {
  first.classList.add("matched");
  second.classList.add("matched");
  matchedPairs++;

  if (matchedPairs === pairsNeeded) {
    clearInterval(interval);
    result.textContent = "You won! ⏱️ " + seconds + "s • 🎯 " + moves + " moves";
  }

  resetTurn();
}

function unflipCards() {
  lock = true; 
  setTimeout(function() {
    first.classList.remove("flip");
    second.classList.remove("flip");
    resetTurn();
  }, 300);
}

function resetTurn() {
  [first, second, lock] = [null, null, false];
}

reset.addEventListener("click", init);
window.addEventListener("load", init);