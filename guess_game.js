let maxNum = prompt("Enter the maximum number");

const randomNum = Math.floor(Math.random() * maxNum) + 1;

let guess = prompt("Guess the number (or type 'quit' to exit)");

while (true) {

  if (guess === "quit") {
    console.log("Thanks for playing the game.");
    break;
  }

  guess = Number(guess);

  if (guess === randomNum) {
    console.log("Congrats! You guessed the number correctly.");
    break;
  } else {
    console.log("Sorry, the guessed number is wrong. Try again ..!!");
  }
}

