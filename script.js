const questions = [
  { question: "What does HTML stand for?", options: ["Hyper Text Markup Language", "High Tech Modern Language", "Hyper Transfer Markup Logic", "Home Tool Markup Language"], answer: "Hyper Text Markup Language" },
  { question: "Which language is used to style web pages?", options: ["Python", "CSS", "Java", "C++"], answer: "CSS" },
  { question: "What does CSS stand for?", options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Coded Style Syntax"], answer: "Cascading Style Sheets" },
  { question: "Which tag is used to link a CSS file in HTML?", options: ["<style>", "<css>", "<link>", "<script>"], answer: "<link>" },
  { question: "What does JavaScript primarily do on a webpage?", options: ["Styles elements", "Structures content", "Adds interactivity", "Stores data"], answer: "Adds interactivity" },
  { question: "Which method selects an element by its ID?", options: ["querySelector()", "getElementById()", "getElement()", "selectById()"], answer: "getElementById()" },
  { question: "Which HTML tag is used for the largest heading?", options: ["<h6>", "<heading>", "<h1>", "<head>"], answer: "<h1>" },
  { question: "What symbol is used for comments in JavaScript?", options: ["<!-- -->", "##", "//", "$$"], answer: "//" },
  { question: "Which property makes a container use Flexbox?", options: ["display: block", "display: flex", "layout: flex", "position: flex"], answer: "display: flex" },
  { question: "What does DOM stand for?", options: ["Document Object Model", "Data Output Method", "Display Object Mode", "Dynamic Object Manager"], answer: "Document Object Model" }
];

let currentIndex = 0;
let score = 0;
let shuffledQuestions = [];

const questionText   = document.getElementById('questionText');
const optionsArea    = document.getElementById('optionsArea');
const feedback       = document.getElementById('feedback');
const scoreEl        = document.getElementById('score');
const questionNumber = document.getElementById('questionNumber');
const totalQuestions = document.getElementById('totalQuestions');
const gameArea       = document.getElementById('gameArea');
const resultScreen   = document.getElementById('resultScreen');
const finalScore     = document.getElementById('finalScore');
const resultMessage  = document.getElementById('resultMessage');
const restartBtn     = document.getElementById('restartBtn');

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function startGame() {
  currentIndex = 0;
  score = 0;
  shuffledQuestions = shuffleArray(questions);
  totalQuestions.textContent = shuffledQuestions.length;
  gameArea.style.display = 'block';
  resultScreen.style.display = 'none';
  scoreEl.textContent = score;
  loadQuestion();
}

function loadQuestion() {
  const current = shuffledQuestions[currentIndex];
  questionNumber.textContent = currentIndex + 1;
  questionText.textContent = current.question;
  feedback.textContent = '';
  feedback.className = 'feedback';
  optionsArea.innerHTML = '';

  shuffleArray(current.options).forEach(option => {
    const btn = document.createElement('button');
    btn.classList.add('option-btn');
    btn.textContent = option;
    btn.addEventListener('click', () => selectAnswer(btn, option, current.answer));
    optionsArea.appendChild(btn);
  });
}

function selectAnswer(selectedBtn, selected, correct) {
  const allBtns = optionsArea.querySelectorAll('.option-btn');
  allBtns.forEach(btn => btn.disabled = true);

  if (selected === correct) {
    selectedBtn.classList.add('correct');
    feedback.textContent = 'Correct! Well done.';
    feedback.className = 'feedback correct';
    score++;
    scoreEl.textContent = score;
  } else {
    selectedBtn.classList.add('wrong');
    feedback.textContent = 'Wrong! The answer was: ' + correct;
    feedback.className = 'feedback wrong';
    allBtns.forEach(btn => { if (btn.textContent === correct) btn.classList.add('correct'); });
  }

  setTimeout(() => {
    currentIndex++;
    if (currentIndex < shuffledQuestions.length) {
      loadQuestion();
    } else {
      showResult();
    }
  }, 1800);
}

function showResult() {
  gameArea.style.display = 'none';
  resultScreen.style.display = 'block';
  finalScore.textContent = score;
  if (score === 10) resultMessage.textContent = 'Perfect score! You are a genius!';
  else if (score >= 7) resultMessage.textContent = 'Great job! You really know your stuff.';
  else if (score >= 4) resultMessage.textContent = 'Not bad! Keep practising.';
  else resultMessage.textContent = 'Keep studying - you will get there!';
}

restartBtn.addEventListener('click', startGame);
startGame();
