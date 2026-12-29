// Store the game choices in an array
const choices = ["rock", "paper", "scissors"];

// Create an object to track scores
let score = {
    player: 0,
    computer: 0
};

// Main game function
function playGame(playerChoice) {

    // Computer randomly selects a choice
    const computerChoice = choices[
        Math.floor(Math.random() * choices.length)
    ];

    // Display both choices
    document.getElementById("playerChoice").textContent =
        "You chose: " + playerChoice;

    document.getElementById("computerChoice").textContent =
        "Computer chose: " + computerChoice;

    // Determine the winner
    if (playerChoice === computerChoice) {

        document.getElementById("result").textContent =
            "🤝 It's a Tie!";

    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {

        score.player++;

        document.getElementById("result").textContent =
            "🎉 You Win!";

    } else {

        score.computer++;

        document.getElementById("result").textContent =
            "💻 Computer Wins!";

    }

    // Update the score on the page
    document.getElementById("playerScore").textContent =
        score.player;

    document.getElementById("computerScore").textContent =
        score.computer;

    // Update whose turn it is
    document.getElementById("turn").textContent =
        "Round complete! Choose again.";
}

// Reset the game
function resetGame() {

    score.player = 0;
    score.computer = 0;

    document.getElementById("playerScore").textContent = 0;
    document.getElementById("computerScore").textContent = 0;

    document.getElementById("playerChoice").textContent =
        "You chose: -";

    document.getElementById("computerChoice").textContent =
        "Computer chose: -";

    document.getElementById("result").textContent =
        "Let's Play!";

    document.getElementById("turn").textContent =
        "Your turn! Choose your move.";
}