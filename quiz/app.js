const QUESTION_TIME = 15;
const TIMER_CIRCUMFERENCE = 2 * Math.PI * 18;

const loadingElement = document.querySelector("#loading");
const errorElement = document.querySelector("#error");
const gameElement = document.querySelector("#game");
const resultsElement = document.querySelector("#results");
const retryButton = document.querySelector("#retry-button");
const restartButton = document.querySelector("#restart-button");
const nextButton = document.querySelector("#next-button");
const nextLabel = document.querySelector("#next-label");
const questionCount = document.querySelector("#question-count");
const questionCategory = document.querySelector("#question-category");
const questionText = document.querySelector("#question-text");
const answersElement = document.querySelector("#answers");
const feedbackElement = document.querySelector("#feedback");
const feedbackIcon = document.querySelector("#feedback-icon");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackDetail = document.querySelector("#feedback-detail");
const timerElement = document.querySelector("#timer");
const timerValue = document.querySelector("#timer-value");
const timerCircle = document.querySelector("#timer-circle");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");

let questionBank = [];
let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = QUESTION_TIME;
let timerInterval;
let answered = false;

async function loadQuestions() {
  clearInterval(timerInterval);
  loadingElement.hidden = false;
  errorElement.hidden = true;
  gameElement.hidden = true;
  resultsElement.hidden = true;

  try {
    const response = await fetch("./questions.json");
    if (!response.ok) {
      throw new Error(`O pedido das perguntas falhou (${response.status}).`);
    }

    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0 || !data.every(isValidQuestion)) {
      throw new Error("O ficheiro de perguntas tem um formato inválido.");
    }

    questionBank = data;
    startQuiz();
  } catch (error) {
    console.error("Não foi possível iniciar o quiz:", error);
    loadingElement.hidden = true;
    errorElement.hidden = false;
  }
}

function isValidQuestion(question) {
  return question
    && typeof question.category === "string"
    && typeof question.question === "string"
    && Array.isArray(question.options)
    && question.options.length >= 2
    && question.options.every((option) => typeof option === "string")
    && Number.isInteger(question.answer)
    && question.answer >= 0
    && question.answer < question.options.length
    && typeof question.explanation === "string";
}

function shuffle(items) {
  const shuffled = [...items];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }
  return shuffled;
}

function startQuiz() {
  questions = shuffle(questionBank).map((question) => {
    const options = shuffle(question.options.map((text, index) => ({ text, index })));
    return {
      ...question,
      options: options.map((option) => option.text),
      answer: options.findIndex((option) => option.index === question.answer),
    };
  });
  currentQuestion = 0;
  score = 0;
  loadingElement.hidden = true;
  resultsElement.hidden = true;
  gameElement.hidden = false;
  renderQuestion();
}

function renderQuestion(focusQuestion = false) {
  clearInterval(timerInterval);
  answered = false;
  timeLeft = QUESTION_TIME;
  const question = questions[currentQuestion];

  questionCount.innerHTML = `PERGUNTA ${currentQuestion + 1} <span>/ ${questions.length}</span>`;
  questionCategory.textContent = question.category;
  questionText.textContent = question.question;
  if (focusQuestion) {
    questionText.focus();
  }
  answersElement.replaceChildren();
  feedbackElement.hidden = true;
  feedbackElement.classList.remove("is-wrong");
  nextButton.hidden = true;
  progressTrack.setAttribute("aria-valuemax", String(questions.length));
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion));
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  updateTimer();

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.dataset.index = String(index);

    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = String.fromCharCode(65 + index);

    const label = document.createElement("span");
    label.textContent = option;
    button.append(letter, label);
    button.addEventListener("click", () => submitAnswer(index));
    answersElement.append(button);
  });

  timerElement.setAttribute("aria-label", `${timeLeft} segundos restantes`);
  timerInterval = setInterval(() => {
    timeLeft -= 1;
    updateTimer();
    timerElement.setAttribute("aria-label", `${timeLeft} segundos restantes`);
    if (timeLeft <= 0) {
      submitAnswer(null);
    }
  }, 1000);
}

function updateTimer() {
  timerValue.textContent = String(timeLeft);
  timerCircle.style.strokeDashoffset = String(
    TIMER_CIRCUMFERENCE * (1 - timeLeft / QUESTION_TIME),
  );
  timerElement.classList.toggle("is-low", timeLeft <= 5);
}

function submitAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  clearInterval(timerInterval);
  timerElement.setAttribute("aria-label", selectedIndex === null ? "Tempo esgotado" : "Resposta registada");
  const question = questions[currentQuestion];
  const isCorrect = selectedIndex === question.answer;
  if (isCorrect) {
    score += 1;
  }

  Array.from(answersElement.children).forEach((button) => {
    const index = Number(button.dataset.index);
    button.disabled = true;
    if (index === question.answer) {
      button.classList.add("is-correct");
    } else if (index === selectedIndex) {
      button.classList.add("is-wrong");
    }
  });

  feedbackElement.hidden = false;
  feedbackElement.classList.toggle("is-wrong", !isCorrect);
  feedbackIcon.textContent = isCorrect ? "✓" : "×";
  feedbackTitle.textContent = selectedIndex === null
    ? "O tempo acabou!"
    : isCorrect ? "Resposta certa!" : "Não foi desta.";
  feedbackDetail.textContent = selectedIndex === null
    ? `A resposta certa era: ${question.options[question.answer]}. ${question.explanation}`
    : isCorrect
      ? question.explanation
      : `A resposta certa era: ${question.options[question.answer]}. ${question.explanation}`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  nextLabel.textContent = currentQuestion === questions.length - 1 ? "Ver resultado" : "Continuar";
  nextButton.hidden = false;
  nextButton.focus();
}

function showResults() {
  gameElement.hidden = true;
  resultsElement.hidden = false;
  const percentage = score / questions.length;
  const resultTitle = document.querySelector("#result-title");
  const resultScore = document.querySelector("#result-score");
  const resultMessage = document.querySelector("#result-message");

  resultScore.innerHTML = `${score}<small> / ${questions.length}</small>`;
  if (percentage === 1) {
    resultTitle.textContent = "Impecável!";
    resultMessage.textContent = "Acertaste em tudo. Tens uma memória incrível.";
  } else if (percentage >= 0.6) {
    resultTitle.textContent = "Muito bem!";
    resultMessage.textContent = "Bom resultado — já sabes bastante. Mais uma ronda?";
  } else {
    resultTitle.textContent = "Boa tentativa!";
    resultMessage.textContent = "Agora já sabes mais. Queres tentar outra vez?";
  }
  restartButton.focus();
}

nextButton.addEventListener("click", () => {
  if (currentQuestion === questions.length - 1) {
    showResults();
    return;
  }
  currentQuestion += 1;
  renderQuestion(true);
});

restartButton.addEventListener("click", startQuiz);
retryButton.addEventListener("click", loadQuestions);

loadQuestions();
