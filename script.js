let humanscore = 0;
let computerScore = 0;



function getHumanChoice() {
    let user = parseInt(prompt("Enter the following: Rock, Paper, Scissors: "));
    return user;
}

function getComputerChoice() {

    const word = ["Rock", "Paper", "Scissors"];
    let computerChoice = Math.floor(Math.random()*words.length + 1);
    return computerChoice;
}

function playGame() {

}

function playRound(humanChoice, computerChoice) {
    let userResult = user.tolowercase();
    let comptResult = computerChoice.tolowercase();
    
    if(userResult == comptResult) {
        console.log("it is a tie, Please go again")
    }
    if(userResult != comptResult) {
        console.log("congradulations, You won")
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
