const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyper Transfer Markup Language",
      "None"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "CSS is used for?",
    options: ["Styling", "Logic", "Database", "Server"],
    answer: "Styling"
  },
  {
    question: "JavaScript is used for?",
    options: ["Programming", "Styling", "Database", "Hardware"],
    answer: "Programming"
  },
  {
    question: "Which tag is used for heading in HTML?",
    options: ["<p>", "<h1>", "<div>", "<span>"],
    answer: "<h1>"
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    options: ["//", "<!-- -->", "#", "**"],
    answer: "//"
  },
  {
    question: "Which is a database language?",
    options: ["HTML", "CSS", "SQL", "Python"],
    answer: "SQL"
  },
  {
    question: "Which company created JavaScript?",
    options: ["Microsoft", "Netscape", "Google", "Apple"],
    answer: "Netscape"
  },
  {
    question: "Which HTML tag creates a link?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    answer: "<a>"
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style System",
      "Color Style Sheet",
      "Creative Style Syntax"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which is a JavaScript framework?",
    options: ["Laravel", "Django", "React", "Bootstrap"],
    answer: "React"
  },
  {
    question: "Which HTML tag is used for image?",
    options: ["<img>", "<image>", "<pic>", "<src>"],
    answer: "<img>"
  },
  {
    question: "Which keyword is used to declare a variable in JS?",
    options: ["var", "int", "string", "define"],
    answer: "var"
  },
  {
    question: "Which is NOT a programming language?",
    options: ["Python", "Java", "HTML", "C++"],
    answer: "HTML"
  },
  {
    question: "Which is used to style web pages?",
    options: ["HTML", "CSS", "SQL", "PHP"],
    answer: "CSS"
  },
  {
    question: "Which operator is used for addition in JS?",
    options: ["+", "-", "*", "/"],
    answer: "+"
  }
];
let index = 0;
let score = 0;
let time = 10;
let timer;

// START
function startQuiz() {
  document.getElementById("start-screen").classList.add("hide");
  document.getElementById("quiz-screen").classList.remove("hide");

  loadQuestion();
  startTimer();
  updateProgress();
}

// LOAD QUESTION
function loadQuestion() {
  const q = questions[index];
  document.getElementById("question").innerText = q.question;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  q.options.forEach(option => {
    const btn = document.createElement("button");
    btn.innerText = option;
    btn.classList.add("option");

    btn.onclick = () => selectAnswer(btn, option);

    optionsDiv.appendChild(btn);
  });
}

// ANSWER CHECK
function selectAnswer(btn, selected) {
  const correct = questions[index].answer;
  const all = document.querySelectorAll(".option");

  all.forEach(b => b.disabled = true);

  if (selected === correct) {
    btn.classList.add("correct");
    score++;
  } else {
    btn.classList.add("wrong");
    all.forEach(b => {
      if (b.innerText === correct) b.classList.add("correct");
    });
  }
}

// TIMER
function startTimer() {
  time = 10;
  document.getElementById("timer").innerText = `⏱ ${time}`;

  timer = setInterval(() => {
    time--;
    document.getElementById("timer").innerText = `⏱ ${time}`;

    if (time === 0) {
      nextQuestion();
    }
  }, 1000);
}

// PROGRESS
function updateProgress() {
  let progress = (index / questions.length) * 100;
  document.getElementById("progress-bar").style.width = progress + "%";
}

// NEXT
document.getElementById("next-btn").addEventListener("click", nextQuestion);

function nextQuestion() {
  clearInterval(timer);
  index++;

  if (index < questions.length) {
    loadQuestion();
    startTimer();
    updateProgress();
  } else {
    showResult();
  }
}

// RESULT
function showResult() {
  document.getElementById("quiz-screen").classList.add("hide");
  document.getElementById("result-screen").classList.remove("hide");

  document.getElementById("score").innerText =
    `Your Score: ${score} / ${questions.length}`;
}

// RESTART
function restartQuiz() {
  index = 0;
  score = 0;
  document.location.reload();
}