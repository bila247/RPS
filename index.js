

let userChoice = document.querySelector('.userChoices')
let user_choice
let computerChoice = document.querySelector('.computerHandChoice')
let Result = document.querySelector('.result')
let winnerDeclaration = document.querySelector('h1')

let humanScore = 0
let computerScore = 0


function getComputerChoice() {
    
    computerChoice.textContent=''
     
    let number_to_decide = Math.floor(Math.random() * 3)
    if (number_to_decide === 0) {
        let handChoice = document.createElement('button')
        handChoice.textContent = "✊"
        computerChoice.appendChild(handChoice)
        return "✊"
    }
    else if (number_to_decide === 1) {
        let handChoice = document.createElement('button')
        handChoice.textContent = "✋"
        computerChoice.appendChild(handChoice)

        return "✋"
    }
    else {
        let handChoice = document.createElement('button')
        handChoice.textContent = "✌️"
        computerChoice.appendChild(handChoice)

        return "✌️"
    }
    
}



function playRound(humanChoice, computerChoice) {

    if (humanChoice === computerChoice) { alert("it is a tie round") }
    else if ((humanChoice === "✊" && computerChoice === "✌️") || (humanChoice === "✋" && computerChoice === "✊") ||
        (humanChoice === "✌️" && computerChoice === "✋")
    ) {
        humanScore++
    }
    else {
      
        computerScore++
    }
}




function declareWinner(score_one, score_two) {
    if (score_one === 5 || score_two === 5) {
        if (score_one > score_two) winnerDeclaration.textContent = "The winner of the game is ....You!! Congratulations!!"

        else if (score_one < score_two) winnerDeclaration.textContent = "The winner of the game is the computer ... Try hard next time"
        else winnerDeclaration.textContent = "Alright it is a game tie , see you the next time "
    }
}




function updateScore(score_one , score_two){
    Result.textContent= ` ${score_one}:${score_two}`
}


userChoice.addEventListener("click", function (e) {
    user_choice = (e.target.textContent).toLowerCase()

    playRound(user_choice, getComputerChoice())
    updateScore(humanScore,computerScore)
    declareWinner(humanScore, computerScore)
})



