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
        return "Tie";
    }
    else if(humanChoice == "paper" && computerChoice == "rock" || 
            humanChoice == "scissors" && computerChoice == "paper" ||
            humanChoice == "rock" && computerChoice == "scissors") {
                return "Human" ;
            }
    else {
        return "Robot";
    }
}
function playgame() {
    let humanscore = 0;
    let computerScore = 0;
    
    /*for(let i = 0; i < 5; i++){
        let tally = playRound(getHumanChoice().toLowerCase(),getComputerChoice());
        if(tally == "Human") {
            console.log("you won this round")
            humanscore += 1;
        } else if(tally == "Robot"){
            console.log("The robot won this round ")
            computerScore += 1;
        } else {
            console.log("This round was a tie")
        }
    }*/

    if(humanscore > computerScore) {
        return "Congratulations, You are the winner 🎉";
    } else if (humanscore < computerScore) {
        return "The robot won this time 😢";
    } else {
        return "It was a Tie 🤝";
    }
} 

const btns = document.querySelectorAll("button");
btn.addEventListener("click", playRound(humanChoice, computerChoice)) {
    console.log(playgame());
}

