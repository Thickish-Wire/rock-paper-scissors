let humanScore = 0;
let computerScore = 0; 

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    return randomChoice;
}

  function playRound(humanChoice, computerChoice) {
    const results = document.querySelector(".results")
    let roundResultMessage = "";

    if(humanChoice == computerChoice) {
        roundResultMessage = `Its a tie ! Both  chose ${humanChoice} `;
    }
    else if(humanChoice == "rock" && computerChoice == "scissors" ||
            humanChoice == "paper" && computerChoice == "rock" ||
            humanChoice == "scissors" && computerChoice == "paper"
    ) { 
        humanScore++;
        roundResultMessage = `You win this round, you chose ${humanChoice}  while robot chose ${computerChoice}`
        
    } else {
        computerScore++;
        roundResultMessage = `You lose this round, You chose ${humanChoice} While robot chose ${computerChoice}`
        
    }
    results.innerHTML = `
    <p>${roundResultMessage}</p>
    <p><strong>Score:</strong> Human: ${humanScore} | Robot: ${computerScore}</p>`;
    if(humanScore === 5) {
       results.innerHTML += `<h3>🥳 Game Over! Congratulations, You Won the match! </h3>`
       disableButtons();
    } else if(computerScore === 5) {
        results.innerHTML += `<h3>🤖 Game Over! The Robot  Won the match! </h3>`
        disableButtons();
        } 
    } 

const rockBtn = document.getElementById("rock");
const paperBtn = document.getElementById("paper");
const scissorsBtn = document.getElementById("scissors");

rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
paperBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
scissorsBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));

function disableButtons() {
    rockBtn.disabled = true;
    paperBtn.disabled = true;
    scissorsBtn.disabled = true;

}