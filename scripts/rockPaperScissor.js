let score = JSON.parse(localStorage.getItem('score')) || {
    wins: 0,
    loses: 0,
    ties: 0
}

updateScoreElement();

function resetScore() {
    score.wins = 0;
    score.loses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement()
}

function updateScoreElement() {
    document.querySelector('.js-score').innerHTML = `Wins: ${score.wins} Loses: ${score.loses} Ties: ${score.ties}`;

}


document.body.addEventListener('keydown', (e) => {
    if (e.key === 'r') {
        rockPaperScissors('rock')
    } else if (e.key === 'p') {
        rockPaperScissors('paper') 
    } else if (e.key === 's') {
        rockPaperScissors('scissor')
    }
})

function pickComputerMove() {
    const moves = ["rock", "paper", "scissor"];
    return moves[Math.floor(Math.random() * 3)];
}

function rockPaperScissors(playerMove) {

    let result = "";

    const computerMove = pickComputerMove();

    if (playerMove === computerMove) {
        result = "It's a tie";
    } else if (
        (playerMove === "rock" && computerMove === "scissors") ||
        (playerMove === "paper" && computerMove === "rock") ||
        (playerMove === "scissors" && computerMove === "paper")
    ) {
        result = "You win";
    } else {
        result = "You lost";
    }

    if (result === "You win") {
        score.wins += 1
    } else if (result === "You lost") {
        score.loses += 1
    } else if (result === "It's a tie") {
        score.ties += 1
    }

    localStorage.setItem('score', JSON.stringify(score))

    updateScoreElement();
    document.querySelector('.js-result').innerHTML = result;
    document.querySelector('.js-moves').innerHTML = `You <img src="./assets/${playerMove}.png" class="move-icon"> <img src="./assets/${computerMove}.png" class="move-icon"> Computer`;
}

let isAutoPlaying = false;

let intervalId;

function autoPlay() {
    if (!isAutoPlaying) {
        intervalId = setInterval(() => {
            const playerMove = pickComputerMove();
            rockPaperScissors(playerMove);
        }, 1000)
        isAutoPlaying = true
    } else {
        clearInterval(intervalId);
        isAutoPlaying = false;
    }
}