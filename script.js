let humanscore = 0;
let computerScore = 0;

function getHumanChoice() {
    let user = prompt("Enter the following: Rock, Paper, Scissors: ");
    return user;
}

function getComputerChoice() {
    const words = ["rock", "paper", "scissors"];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    return randomWord;
}

function playRound(humanChoice, computerChoice) {
    if(humanChoice == computerChoice) {
        return "it is a tie, Please Try again";
    }
    else if(humanChoice == "paper" && computerChoice == "rock" || 
            humanChoice == "scissors" && computerChoice == "paper" ||
            humanChoice == "rock" && computerChoice == "scissors") {
                return "Congratulations 🥳, You Win" ;
            }
    else {
        return "Sorry, you Lost 😢";
    }
}

console.log(playRound(getHumanChoice().toLowerCase(),getComputerChoice()));

