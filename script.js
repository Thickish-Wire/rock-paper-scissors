let humanscore = 0;
let computerScore = 0;

function getHumanChoice() {
    let user = prompt("Enter the following: Rock, Paper, Scissors: ");
    return user;
}

let humanAnswer = getHumanChoice();
let lowCaseUser = humanAnswer.toLowerCase();

function getComputerChoice() {
    const words = ["rock", "paper", "scissors"];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    return randomWord;
}

let comptAnswer = getComputerChoice();

function playRound(humanResult, comptResult) {
    if(lowCaseUser == "paper" && comptAnswer == "rock" || lowCaseUser == "rock" && comptAnswer == "scissors" || lowCaseUser == "scissors" && comptAnswer == "paper") {
        return "You are the Winner !"
    }
     if (lowCaseUser == comptAnswer) {
        return "It's a tie!";
    }
    else {
        return "The robot is the winner";
    }
}

console.log(comptAnswer)
console.log(lowCaseUser)
console.log(playRound());
