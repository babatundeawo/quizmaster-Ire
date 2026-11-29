// ----- Screens -----
const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
  screens.forEach(function (screen) {
    screen.classList.remove("active");
  });
  document.getElementById(screenId).classList.add("active");
}

// ----- Quiz state -----
let currentIndex = 0;
let score = 0;
let answered = false;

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
}

// ----- Check the chosen answer -----
function checkAnswer(chosenIndex, clickedBtn) {
  if (answered) {
    return;
  }
  answered = true;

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
  document.getElementById("final-score").textContent =
    `${score} out of ${questions.length}`;
  showScreen("result-screen");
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