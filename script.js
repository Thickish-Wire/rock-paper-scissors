function getHumanChoice() {
    return prompt("Enter your Choice (rock, Paper, or Scissors): ");
}

function getComputerChoice() {
    const choices = ["rock", "paper", "scissors"];
    const randomChoice = choices[Math.floor(Math.random() * choices.length)];
    return randomChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
      humanChoice = humanChoice.toLowerCase()

    if(humanChoice == computerChoice) {
        console.log("Tie");
    }
    else if(humanChoice == "rock" && computerChoice == "scissors" ||
            humanChoice == "paper" && computerChoice == "rock" ||
            humanChoice == "scissors" && computerChoice == "paper"
    ) {
        console.log("Human");
        humanScore++;
    } else {
        console.log("Robot");
        computerScore++;
    }  
    }  

    playRound(getHumanChoice(), getComputerChoice());
    playRound(getHumanChoice(), getComputerChoice());

    if(humanScore > computerScore) {
        return "congratulations, You win";
    } else if(humanScore < computerScore){
        return "sorry, your lost";
    } 
}

console.log(playGame());




