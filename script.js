const quizData = [
  {
    question: "What is the capital of France?",
    options: ["Paris", "London", "Berlin", "Madrid"],
    answer: "Paris",
  },
  {
    question: "Which programming language is known as the 'language of the web'?",
    options: ["Python", "JavaScript", "Java", "C++"],
    answer: "JavaScript",
  },
  {
    question: "Which country won the FIFA World Cup in 2018?",
    options: ["Brazil", "Germany", "France", "Argentina"],
    answer: "France",
  },
  {
    question: "What is the fastest land animal?",
    options: ["Lion", "Cheetah", "Leopard", "Horse"],
    answer: "Cheetah",
  },
  {
    question: "Which is the largest ocean on Earth?",
    options: [                              
      "Pacific  Ocean",
      "Indian Ocean",
      "Atlantic Ocean",
      "Arctic Ocean",
    ],
    answer: "Pacific Ocean",
  },
  {
    question: "In which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    answer: "1945",
  },
  {
    question: "Who painted the Mona Lisa?",
    options: [
      "Pablo Picasso",
      "Vincent van Gogh",
      "Leonardo da Vinci",
      "Michelangelo",
    ],
    answer: "Leonardo da Vinci",
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Platinum"],
    answer: "Diamond",
  },
  {
    question: "Which social media platform was founded by Mark Zuckerberg?",
    options: [
      "Twitter",
      "Instagram",
      "Facebook",
      "LinkedIn",
    ],
    answer: "Facebook",
  },
  {
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    answer: "Blue Whale",
  },
  {
    question: "What is the capital of Japan?",
    options: ["Tokyo", "Kyoto", "Osaka", "Nagoya"],
    answer: "Tokyo",
  },
  {
    question: "Which gas makes up approximately 78% of Earth's atmosphere?",
    options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Hydrogen"],
    answer: "Nitrogen",
  },
  {
    question: "Who wrote the Harry Potter book series?",
    options: [
      "J.R.R. Tolkien",
      "J.K. Rowling",
      "Stephen King",
      "George R.R. Martin",
    ],
    answer: "J.K. Rowling",
  },
  {
    question: "What is the smallest country in the world?",
    options: ["Monaco", "San Marino", "Liechtenstein", "Vatican City"],
    answer: "Vatican City",
  },
  {
    question: "Which planet is closest to the Sun?",
    options: ["Venus", "Earth", "Mercury", "Mars"],
    answer: "Mercury",
  },
  {
    question: "What is the currency of the United Kingdom?",
    options: [
      "Euro",
      "Dollar",
      "Pound Sterling",
      "Franc",
    ],
    answer: "Pound Sterling",
  },
  {
    question: "Which continent is the Sahara Desert located on?",
    options: ["Asia", "Africa", "Australia", "Europe"],
    answer: "Africa",
  },
  {
    question: "What does 'HTTP' stand for?",
    options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "Home Tool Transfer Protocol", "HyperText Technical Protocol"],
    answer: "HyperText Transfer Protocol",
  },
  {
    question: "Which streaming service produced the series 'Stranger Things'?",
    options: ["Amazon Prime", "Hulu", "Netflix", "Disney+"],
    answer: "Netflix",
  },
];

const quizContainer = document.getElementById("quiz");
const resultContainer = document.getElementById("result");
const submitButton = document.getElementById("submit");
const retryButton = document.getElementById("retry");
const showAnswerButton = document.getElementById("showAnswer");
const progressBar = document.getElementById("progress");

let currentQuestion = 0;
let score = 0;
let incorrectAnswers = [];

function updateProgressBar() {
  const progress = ((currentQuestion) / quizData.length) * 100;
  progressBar.style.width = progress + "%";
}

function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function displayQuestion() {
  const questionData = quizData[currentQuestion];
  
  // Update progress bar
  updateProgressBar();

  const questionElement = document.createElement("div");
  questionElement.className = "question";
  questionElement.innerHTML = `${currentQuestion + 1}. ${questionData.question}`;

  const optionsElement = document.createElement("div");
  optionsElement.className = "options";

  const shuffledOptions = [...questionData.options];
  shuffleArray(shuffledOptions);

  for (let i = 0; i < shuffledOptions.length; i++) {
    const option = document.createElement("label");
    option.className = "option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "quiz";
    radio.value = shuffledOptions[i];

    const optionText = document.createTextNode(shuffledOptions[i]);

    option.appendChild(radio);
    option.appendChild(optionText);
    optionsElement.appendChild(option);
  }

  // Add smooth transition
  quizContainer.style.opacity = "0";
  setTimeout(() => {
    quizContainer.innerHTML = "";
    quizContainer.appendChild(questionElement);
    quizContainer.appendChild(optionsElement);
    quizContainer.style.opacity = "1";
  }, 150);
}

function checkAnswer() {
  const selectedOption = document.querySelector('input[name="quiz"]:checked');
  if (selectedOption) {
    const answer = selectedOption.value;
    if (answer === quizData[currentQuestion].answer) {
      score++;
    } else {
      incorrectAnswers.push({
        question: quizData[currentQuestion].question,
        incorrectAnswer: answer,
        correctAnswer: quizData[currentQuestion].answer,
      });
    }
    currentQuestion++;
    selectedOption.checked = false;
    if (currentQuestion < quizData.length) {
      displayQuestion();
    } else {
      displayResult();
    }
  }
}

function displayResult() {
  // Update progress bar to 100%
  progressBar.style.width = "100%";
  
  quizContainer.style.display = "none";
  submitButton.style.display = "none";
  retryButton.style.display = "inline-block";
  showAnswerButton.style.display = "inline-block";
  
  // Calculate percentage
  const percentage = Math.round((score / quizData.length) * 100);
  
  // Determine performance level and message
  let performanceLevel, message, emoji, colorClass;
  
  if (percentage >= 90) {
    performanceLevel = "OUTSTANDING!";
    message = "You're a quiz master! 🏆";
    emoji = "🎉";
    colorClass = "excellent";
  } else if (percentage >= 80) {
    performanceLevel = "EXCELLENT!";
    message = "Great job! You really know your stuff! 👏";
    emoji = "⭐";
    colorClass = "great";
  } else if (percentage >= 70) {
    performanceLevel = "GOOD!";
    message = "Well done! Keep up the good work! 👍";
    emoji = "😊";
    colorClass = "good";
  } else if (percentage >= 60) {
    performanceLevel = "NOT BAD!";
    message = "You're getting there! Practice makes perfect! 💪";
    emoji = "🤔";
    colorClass = "okay";
  } else {
    performanceLevel = "KEEP TRYING!";
    message = "Don't give up! Every expert was once a beginner! 🌱";
    emoji = "💡";
    colorClass = "improve";
  }
  
  // Create animated result display
  resultContainer.innerHTML = `
    <div class="result-animation ${colorClass}">
      <div class="result-emoji">${emoji}</div>
      <div class="result-score">${score}/${quizData.length}</div>
      <div class="result-percentage">${percentage}%</div>
      <div class="result-level">${performanceLevel}</div>
      <div class="result-message">${message}</div>
      <div class="result-stats">
        <div class="stat-item">
          <span class="stat-number">${score}</span>
          <span class="stat-label">Correct</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">${incorrectAnswers.length}</span>
          <span class="stat-label">Wrong</span>
        </div>
        <div class="stat-item">
          <span class="stat-number">${percentage}%</span>
          <span class="stat-label">Score</span>
        </div>
      </div>
    </div>
  `;
  
  // Add confetti effect for high scores
  if (percentage >= 80) {
    createConfetti();
  }
  
  // Add celebration sound effect simulation
  if (percentage >= 90) {
    celebrateWithAnimation();
  }
}

// Confetti effect function
function createConfetti() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4', '#feca57', '#ff9ff3', '#54a0ff'];
  
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.left = Math.random() * 100 + 'vw';
      confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      confetti.style.animationDelay = Math.random() * 2 + 's';
      document.body.appendChild(confetti);
      
      // Remove confetti after animation
      setTimeout(() => {
        confetti.remove();
      }, 4000);
    }, i * 100);
  }
}

// Celebration animation function
function celebrateWithAnimation() {
  const container = document.querySelector('.container');
  container.classList.add('celebrate');
  
  setTimeout(() => {
    container.classList.remove('celebrate');
  }, 1000);
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  incorrectAnswers = [];
  quizContainer.style.display = "block";
  quizContainer.style.opacity = "1";
  submitButton.style.display = "inline-block";
  retryButton.style.display = "none";
  showAnswerButton.style.display = "none";
  resultContainer.innerHTML = "";
  progressBar.style.width = "0%";
  displayQuestion();
}

function showAnswer() {
  quizContainer.style.display = "none";
  submitButton.style.display = "none";
  retryButton.style.display = "inline-block";
  showAnswerButton.style.display = "none";

  let incorrectAnswersHtml = "";
  for (let i = 0; i < incorrectAnswers.length; i++) {
    incorrectAnswersHtml += `
        <p>
          <strong>Question:</strong> ${incorrectAnswers[i].question}<br>
          <strong>Your Answer:</strong> ${incorrectAnswers[i].incorrectAnswer}<br>
          <strong>Correct Answer:</strong> ${incorrectAnswers[i].correctAnswer}
        </p>
      `;
  }

  resultContainer.innerHTML = `
      <p>You scored ${score} out of ${quizData.length}!</p>
      <p>Incorrect Answers:</p>
      ${incorrectAnswersHtml}
    `;
}

submitButton.addEventListener("click", checkAnswer);
retryButton.addEventListener("click", retryQuiz);
showAnswerButton.addEventListener("click", showAnswer);

// Add Enter key functionality
document.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    // Only trigger if quiz is active (submit button is visible)
    if (submitButton.style.display !== "none" && quizContainer.style.display !== "none") {
      event.preventDefault(); // Prevent default form submission behavior
      checkAnswer();
    }
    // If on results screen, Enter key can retry the quiz
    else if (retryButton.style.display === "inline-block") {
      event.preventDefault();
      retryQuiz();
    }
  }
});

displayQuestion();