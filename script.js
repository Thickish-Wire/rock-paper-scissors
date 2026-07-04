let humanscore = 0;
let computerScore = 0;



function getHumanChoice() {
    let user = prompt("Enter the following; Rock, Paper, Scissors: ");
    return user;
}

console.log(getHumanChoice())

function getComputerChoice() {
    const words = ["Rock", "Paper", "Scissors"];
    const randomWord = words[Math.floor(Math.random() * words.length)];
    return randomWord;
}

