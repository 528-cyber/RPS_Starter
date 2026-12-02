//Get Username to use in site
    let playerName = prompt("What's your name?")

    if (playerName === "" || playerName === null) {
        playerName = "Player"
    }

    document.getElementById("greeting").textContent = "Welcome, " + playerName + "!"
    document.getElementById("playerLabel").textContent = playerName

//Set Scoring Variables
    let playerWins = 0
    let computerWins = 0

//Function that plays the round
    function playRound(playerChoice) {
        console.log("Player has picked: " + playerChoice)

        //Get Computers Choice
        let randomNumber = Math.floor(Math.random() * 3)
        let computerChoice

        if (randomNumber === 0) {
            computerChoice = "rock"
        } else if (randomNumber === 1) {
            computerChoice = "paper"
        } else {
            computerChoice = "scissors"
        }
        console.log("Computer had picked " + computerChoice)
        
    }