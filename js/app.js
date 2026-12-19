// ----- Screens -----
const screens = document.querySelectorAll(".screen");
function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}
// ----- Settings -----
const TIME_PER_QUESTION = 15;
// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;
let timeLeft = TIME_PER_QUESTION;
let timerId = null;
let selectedCategory = "All";
let selectedDifficulty = "All";
let activeQuestions = [];
// ----- Timer -----
function updateTimerDisplay() {
  document.getElementById("timer").textContent = `Time: ${timeLeft}`;
}
function stopTimer() {
  clearInterval(timerId);
}
function startTimer() {
  stopTimer();
  timeLeft = TIME_PER_QUESTION;
  updateTimerDisplay();
  timerId = setInterval(function () {
    timeLeft = timeLeft - 1;
    updateTimerDisplay();
    if (timeLeft === 0) {
      timeUp();
    }
  }, 1000);
}
function timeUp() {
  stopTimer();
  answered = true;
  document.getElementById("timer").textContent = "Time's up!";
  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  optionButtons[correctIndex].classList.add("correct");
  document.getElementById("next-btn").classList.remove("hidden");
}
// ----- Best score (saved in the browser) -----
function getBestScore() {
  const saved = localStorage.getItem("quizmasterBest");
  if (saved === null) {
    return 0;
  }
  return Number(saved);
}
function saveBestScore(newScore) {
  localStorage.setItem("quizmasterBest", newScore);
}
function showBestOnHome() {
  document.getElementById("home-best").textContent = getBestScore();
}
// ----- Show one question -----
function showQuestion(index) {
  const q = questions[index];
  answered = false;
  document.getElementById("question-number").textContent =
    `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question-category").textContent =
    `${q.category} - ${q.difficulty}`;
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("question-text").textContent = q.question;
  const nextBtn = document.getElementById("next-btn");
  nextBtn.classList.add("hidden");
  if (index === questions.length - 1) {
    nextBtn.textContent = "See Results";
  } else {
    nextBtn.textContent = "Next";
  }
  const optionsBox = document.getElementById("options");
  optionsBox.innerHTML = "";
  q.options.forEach(function (optionText, i) {
    const btn = document.createElement("button");
    btn.textContent = optionText;
    btn.classList.add("option-btn");
    btn.addEventListener("click", function () {
      checkAnswer(i, btn);
    });
    optionsBox.appendChild(btn);
  });
  startTimer();
}
// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;
  stopTimer();
  const correctIndex = questions[currentIndex].answer;
  const optionButtons = document.querySelectorAll("#options .option-btn");
  if (chosenIndex === correctIndex) {
    score = score + 1;
    clickedBtn.classList.add("correct");
  } else {
    clickedBtn.classList.add("wrong");
    optionButtons[correctIndex].classList.add("correct");
  }
  document.getElementById("live-score").textContent = `Score: ${score}`;
  document.getElementById("next-btn").classList.remove("hidden");
}
// ----- Result screen -----
function showResult() {
  stopTimer();
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;
  let best = getBestScore();
  const message = document.getElementById("high-score-message");
  if (score > best) {
    saveBestScore(score);
    best = score;
    message.textContent = "New high score!";
  } else {
    message.textContent = "";
  }
  document.getElementById("best-score").textContent = best;
  showBestOnHome();
  showScreen("result-screen");
}
// ----- Setup Screen ------
function getCategories() {
  const names = [];
  questions.forEach(function (q) {
    if (!names.includes(q.category)) {
      names.push(q.category);
    }
  });
  return names;
}

// ----- Start a new game -----
function startQuiz() {
  currentIndex = 0;
  score = 0;
  showQuestion(currentIndex);
  showScreen("quiz-screen");
}
// ----- Buttons -----
document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("next-btn").addEventListener("click", function () {
  if (currentIndex < questions.length - 1) {
    currentIndex = currentIndex + 1;
    showQuestion(currentIndex);
  } else {
    showResult();
  }
});
document.getElementById("home-btn").addEventListener("click", function () {
  showScreen("home-screen");
});
// ----- Run when the page opens -----
showBestOnHome();
