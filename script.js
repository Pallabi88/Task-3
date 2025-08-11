
/* ------------ Quiz Data ------------ */
const quizData = [
  { question: "What is JavaScript primarily used for?", options: ["Styling", "Markup", "Behavior", "Database"], answer: "Behavior" },
  { question: "Which company developed JavaScript?", options: ["Google", "Netscape", "Microsoft", "Apple"], answer: "Netscape" },
  { question: "Inside which HTML element do we put JavaScript?", options: ["<script>", "<js>", "<code>", "<javascript>"], answer: "<script>" },
  { question: "What does 'DOM' stand for?", options: ["Data Object Model", "Document Object Model", "Digital Object Map", "Dynamic Object Method"], answer: "Document Object Model" },
  { question: "Which keyword is used to declare a constant?", options: ["const", "let", "var", "fixed"], answer: "const" },
  { question: "Which of these is not a JavaScript data type?", options: ["Boolean", "Number", "Character", "String"], answer: "Character" },
  { question: "Which symbol is used for comments in JavaScript?", options: ["//", "/*", "#", "--"], answer: "//" },
  { question: "How do you create a function in JavaScript?", options: ["def func()", "function = myFunc()", "function myFunc()", "create.myFunc()"], answer: "function myFunc()" },
  { question: "How to write an if condition in JS?", options: ["if i = 5", "if i == 5 then", "if (i == 5)", "if i = 5 then"], answer: "if (i == 5)" },
  { question: "How do you round a number?", options: ["Math.ceil()", "Math.round()", "Math.floor()", "All of these"], answer: "All of these" },

  { question: "Which function converts a string to an integer?", options: ["parseInt()", "toInt()", "Number()", "int()"], answer: "parseInt()" },
  { question: "How do you declare an array?", options: ["let arr = {}", "let arr = []", "let arr = ()", "let arr = <>"], answer: "let arr = []" },
  { question: "How do you add an element to an array?", options: [".push()", ".add()", ".insert()", ".append()"], answer: ".push()" },
  { question: "What is the output of typeof null?", options: ["null", "undefined", "object", "number"], answer: "object" },
  { question: "Which operator is used for strict equality?", options: ["==", "===", "!=", "!=="], answer: "===" },
  { question: "Which method joins array elements into a string?", options: ["join()", "combine()", "connect()", "merge()"], answer: "join()" },
  { question: "What is a callback function?", options: ["Function inside a class", "Function passed as argument", "Return value of function", "Built-in function"], answer: "Function passed as argument" },
  { question: "Which event runs JavaScript when a button is clicked?", options: ["onload", "onchange", "onclick", "onpress"], answer: "onclick" },
  { question: "Which method removes the last array item?", options: ["remove()", "pop()", "delete()", "splice()"], answer: "pop()" },
  { question: "Which loop will always run at least once?", options: ["for", "while", "do...while", "foreach"], answer: "do...while" },

  { question: "How do you comment multiple lines in JS?", options: ["// comment", "/* comment */", "# comment", "-- comment"], answer: "/* comment */" },
  { question: "What does NaN stand for?", options: ["Not a Name", "New and Null", "Not a Number", "Negative and Null"], answer: "Not a Number" },
  { question: "Which method can be used to select an element?", options: ["getElementById()", "querySelector()", "getElementsByClassName()", "All of these"], answer: "All of these" },
  { question: "What is localStorage?", options: ["Temporary cache", "Persistent browser storage", "Session data", "External file"], answer: "Persistent browser storage" },
  { question: "What will 2 + '2' return?", options: ["4", "22", "NaN", "Error"], answer: "22" },
  { question: "What will 2 - '2' return?", options: ["0", "22", "NaN", "Error"], answer: "0" },
  { question: "Which method repeats a string?", options: ["repeat()", "repeats()", "clone()", "copy()"], answer: "repeat()" },
  { question: "Which method converts to uppercase?", options: ["upper()", "uppercase()", "toUpperCase()", "cap()"], answer: "toUpperCase()" },
  { question: "How do you prevent a form from submitting?", options: ["e.preventDefault()", "return false", "stopForm()", "cancelSubmit()"], answer: "e.preventDefault()" },
  { question: "What is event bubbling?", options: ["Events going up DOM", "Events stopping at child", "Reverse propagation", "Only for mouse events"], answer: "Events going up DOM" },

  { question: "Which statement is used for exception handling?", options: ["try-catch", "throw-catch", "error-catch", "handle-error"], answer: "try-catch" },
  { question: "Which method removes whitespace from both ends?", options: ["trim()", "strip()", "clean()", "cut()"], answer: "trim()" },
  { question: "What is a promise in JS?", options: ["A variable", "A callback", "An object for async", "A loop"], answer: "An object for async" },
  { question: "What does `this` keyword refer to in a method?", options: ["Global", "Parent class", "Current object", "Undefined"], answer: "Current object" },
  { question: "What is the purpose of `return`?", options: ["Print result", "Stop loop", "Return value from function", "Store value"], answer: "Return value from function" },
  { question: "Which array method filters values?", options: ["filter()", "map()", "reduce()", "slice()"], answer: "filter()" },
  { question: "Which method changes every item in an array?", options: ["map()", "filter()", "forEach()", "some()"], answer: "map()" },
  { question: "What is JSON?", options: ["Java Standard Object Notation", "JavaScript Object Notation", "Java Source Object Notation", "JS Output Note"], answer: "JavaScript Object Notation" },
  { question: "How do you convert JSON to JS object?", options: ["JSON.decode()", "JSON.parse()", "JSON.convert()", "JSON.read()"], answer: "JSON.parse()" },
  { question: "What does `let` do?", options: ["Declare a global var", "Declare block-scoped var", "Declare class", "Loop iterator"], answer: "Declare block-scoped var" }
];


while (quizData.length < 40) {
  quizData.push(...quizData.slice(0, 40 - quizData.length)); 
}

let currentQuestion = 0;
let score = 0;
const userAnswers = Array(quizData.length).fill(null);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const backBtn = document.getElementById("back-btn");
const scoreBtn = document.getElementById("score-btn");
const scoreEl = document.getElementById("score");
const progressEl = document.getElementById("progress");

function loadQuestion() {
  const current = quizData[currentQuestion];
  questionEl.textContent = `Q${currentQuestion + 1}: ${current.question}`;
  progressEl.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  optionsEl.innerHTML = "";

  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.classList.add("option-btn");
    btn.textContent = option;
    btn.onclick = () => selectAnswer(btn, option);

    if (userAnswers[currentQuestion] === option) {
      btn.style.backgroundColor = "#c8e6c9";
    }

    optionsEl.appendChild(btn);
  });

  backBtn.style.display = currentQuestion > 0 ? "inline-block" : "none";
  nextBtn.textContent = currentQuestion === quizData.length - 1 ? "Finish" : "Next";
}

function selectAnswer(button, selected) {
  userAnswers[currentQuestion] = selected;
  const buttons = document.querySelectorAll(".option-btn");

  buttons.forEach(btn => {
    btn.style.backgroundColor = btn.textContent === selected ? "#c8e6c9" : "#f0f0f0";
  });

  updateScore();
}

function updateScore() {
  score = 0;
  userAnswers.forEach((ans, idx) => {
    if (ans === quizData[idx].answer) score++;
  });
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion < quizData.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showScore();
  }
});

backBtn.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
});

scoreBtn.addEventListener("click", showScore);

function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;");
}

function showScore() {
  updateScore();
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  nextBtn.style.display = "none";
  backBtn.style.display = "none";
  scoreBtn.style.display = "none";
  progressEl.style.display = "none";

  const totalAttempted = userAnswers.filter(ans => ans !== null).length;

  let reviewHTML = `<p><strong>You attempted</strong> ${totalAttempted} out of ${quizData.length} questions.</p>`;
  reviewHTML += `<p><strong>Your Score:</strong> ${score} / ${quizData.length}</p>`;

  if (totalAttempted === 0) {
    reviewHTML += `<p style="color: var(--error); font-weight: 700;">You did not attempt any questions.</p>`;
  } else {
    let incorrectCount = 0;
    reviewHTML += "<h3>Review of Incorrect Answers:</h3>";

    quizData.forEach((q, idx) => {
      const userAns = userAnswers[idx];
      const correctAns = q.answer;

      if (userAns !== null && userAns !== correctAns) {
        incorrectCount++;
        reviewHTML += `
          <div class="review-block">
            <p><strong>Q${idx + 1}:</strong> ${escapeHTML(q.question)}</p>
            <p><strong>Your Answer:</strong> <span class="incorrect">${escapeHTML(userAns)} ❌</span></p>
            <p><strong>Correct Answer:</strong> <span class="correct">${escapeHTML(correctAns)} ✅</span></p>
          </div>
        `;
      }
    });

    if (incorrectCount === 0) {
      reviewHTML += `<p style="color: var(--success); font-weight: 700;">Excellent! All your attempted answers were correct ✅</p>`;
    }
  }

  reviewHTML += `<br><button class="btn green" onclick="restartQuiz()">Restart Quiz</button>`;
  scoreEl.innerHTML = reviewHTML;
}




function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  userAnswers.fill(null);
  scoreEl.innerHTML = "";
  nextBtn.style.display = "inline-block";
  scoreBtn.style.display = "inline-block";
  progressEl.style.display = "block";
  loadQuestion();
}

loadQuestion();


/* ------------ Random Joke Generator ------------ */
const jokeBtn = document.getElementById("jokeBtn");
const jokeDisplay = document.getElementById("jokeDisplay");

jokeBtn.addEventListener("click", async () => {
  jokeDisplay.textContent = "Loading...";
  try {
    const res = await fetch("https://official-joke-api.appspot.com/random_joke");
    const data = await res.json();
    jokeDisplay.innerHTML = `<strong>${data.setup}</strong>${data.punchline}`;
  } catch (err) {
    jokeDisplay.textContent = "Failed to fetch joke. Please try again.";
  }
});

/* ------------ Tab Switching ------------ */
const quizTab = document.getElementById("quizTab");
const jokeTab = document.getElementById("jokeTab");
const quizSection = document.getElementById("quizSection");
const jokeSection = document.getElementById("jokeSection");

quizTab.addEventListener("click", () => {
  quizTab.classList.add("active");
  jokeTab.classList.remove("active");
  quizSection.style.display = "block";
  jokeSection.style.display = "none";
});

jokeTab.addEventListener("click", () => {
  jokeTab.classList.add("active");
  quizTab.classList.remove("active");
  quizSection.style.display = "none";
  jokeSection.style.display = "block";
});
