
console.log("Hello and Welcome to the Rock/Paper/Scissors game")

let humanScore = 0
let computerScore = 0


function getComputerChoice() {
    let number_to_decide = Math.floor(Math.random() * 3)
    if (number_to_decide === 0) return "rock"
    else if (number_to_decide === 1) return "paper"
    else return "scissors"
}

function getHumanChoice() {
    let user_choice = prompt("In order to play , choose one rock/paper/scissors").toLowerCase()
    return user_choice;
}

function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) { alert("it is a tie round") }
    else if ((humanChoice === "rock" && computerChoice === "scissors") || (humanChoice === "paper" && computerChoice === "rock")||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        alert("+1 to you , good job")
        humanScore++
    }
    else {
        alert("+1 to the computer")
        computerScore++
    }
}




function declareWinner(score_one, score_two) {
    let winner = (score_one > score_two) ? alert("The winner of the game is ....You!! Congratulations!!") : (score_one < score_two) ? alert("The winner of the game is the computer ... Try hard next time") : alert("Alright it is a game tie , see you the next time ")
}



function playGame() {
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())
    playRound(getHumanChoice(), getComputerChoice())

}


playGame()
declareWinner(humanScore, computerScore)
console.log(`Your score is :${humanScore} , and the computer score is: ${computerScore}`)

