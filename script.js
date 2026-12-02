let playerName = prompt("What's your name?")

if (playerName === "" || playerName === null) {
    playerName = "Player"
}

document.getElementById("greeting").textContent = "Welcome, " + playerName + "!"
document.getElementById("playerLabel").textContent = playerName