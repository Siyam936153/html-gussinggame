
const myNumber= 25;

function startGame() {
  window.location.href = "game.html";
}

function checkGuess() {
  const guess = parseInt(document.getElementById("guessInput").value);
  const message = document.getElementById("message");

  if (isNaN(guess)) {
    message.textContent = "Please enter a valid number!";
    return;
  }

  if (guess<myNumber) {
    message.textContent = "Your guessing is small, try again!";
  } else if (guess>myNumber) {
    message.textContent = "Your guessing is large, try again!";
  } else {
    window.location.href = "win.html";
  }
}

function goBack() {
  window.location.href = "index.html";
}
function playAgain() {
  window.location.href = "index.html";
}
