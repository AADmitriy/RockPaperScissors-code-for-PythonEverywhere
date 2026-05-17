const ITEMS = ['rock', 'paper', 'scissors'];
const ONE_SHAKE_DURATION = 600

window.onload = () => {
  updateScore()
};

document.getElementById("resetBtn").addEventListener("click", () => {
  const scoreData = {
    won: 0,
    draw: 0,
    lost: 0
  }
  sessionStorage.setItem("scoreData", JSON.stringify(scoreData))

  updateScoreUI(scoreData)
})

document.getElementById("rockBtn").addEventListener("click", () => {
  startRound("rock")
})

document.getElementById("paperBtn").addEventListener("click", () => {
  startRound("paper")
})

document.getElementById("scissorsBtn").addEventListener("click", () => {
  startRound("scissors")
})

document.getElementById("roundResult").addEventListener("click", () => {
  document.getElementById("roundResult").style.display = "none"
  document.getElementById("choicesMenu").style.display = "block"
})

function startRound(playerChoice) {
  document.getElementById("choicesMenu").style.display = "none"
  document.getElementById("roundAnimation").style.display = "flex"
  
  let resultData = null
  setTimeout(() => {
    document.getElementById("roundAnimation").style.display = "none"
    document.getElementById("roundResult").style.display = "block"
    if (resultData) {
      updateScore(resultData.score)
    }
    else {
      console.log("No resultData")
    }
  }, ONE_SHAKE_DURATION * 3)

  const computerChoice = ITEMS[Math.floor(Math.random() * ITEMS.length)];
  resultData = getRoundResult(playerChoice, computerChoice)

  document.getElementById("resultMainTitle").textContent = resultData.mainTitle
  document.getElementById("resultSubTitle").textContent = resultData.subTitle
  document.querySelector(".choosenLeftHand img").src = `/static/images/hands_${playerChoice}.jpg`
  document.querySelector(".choosenRightHand img").src = `/static/images/hands_${computerChoice}.jpg`
}

function getResultData(result, playerChoice, computerChoice) {
  if (result === 0) {
    return {
      mainTitle: "Draw!",
      subTitle: "",
      score: [0, 1, 0]
    }
  }
  else if (result === -1) {
    return {
      mainTitle: "You Lost!",
      subTitle: `${capitalize(computerChoice)} beats ${capitalize(playerChoice)}`,
      score: [0, 0, 1]
    }
  }
  else {
    return {
      mainTitle: "You Won!",
      subTitle: `${capitalize(playerChoice)} beats ${capitalize(computerChoice)}`,
      score: [1, 0, 0]
    }
  }
}

function getRoundResult(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return getResultData(0, playerChoice, computerChoice)
  }

  const compIdx = ITEMS.indexOf(computerChoice)
  const playerIdx = ITEMS.indexOf(playerChoice)

  const playerVictory = (playerIdx - compIdx === 1) || (playerIdx - compIdx === -2)

  const result = playerVictory ? 1 : -1

  return getResultData(result, playerChoice, computerChoice)
}


function updateScore(scoreArray=[0, 0, 0]) {
  const scoreDataStr = sessionStorage.getItem("scoreData")
  const scoreData = scoreDataStr ? JSON.parse(scoreDataStr) : {
    won: 0,
    draw: 0,
    lost: 0
  }

  scoreData.won += scoreArray[0]
  scoreData.draw += scoreArray[1]
  scoreData.lost += scoreArray[2]

  updateScoreUI(scoreData)

  sessionStorage.setItem("scoreData", JSON.stringify(scoreData))
}

function updateScoreUI(scoreData) {
  document.getElementById("wonScore").textContent = scoreData.won
  document.getElementById("drawScore").textContent = scoreData.draw
  document.getElementById("lostScore").textContent = scoreData.lost
}

function capitalize(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}