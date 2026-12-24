// Calculator Function
function calculate() {

    let number1 = document.getElementById("num1").value;
    let number2 = document.getElementById("num2").value;
    let operation = document.getElementById("operation").value;

    let result;

    if (number1 === "" || number2 === "") {

        document.getElementById("calcResult").innerText =
            "Please enter both numbers!";

        return;
    }

    number1 = Number(number1);
    number2 = Number(number2);

    if (operation === "+") {

        result = number1 + number2;

    }
    else if (operation === "-") {

        result = number1 - number2;

    }
    else if (operation === "*") {

        result = number1 * number2;

    }
    else if (operation === "/") {

        if (number2 === 0) {

            document.getElementById("calcResult").innerText =
                "Cannot divide by zero!";

            return;
        }

        result = number1 / number2;
    }

    document.getElementById("calcResult").innerText =
        "Your Answer: " + result;
}


// Select Calculator Operation
function showCalculator(operator) {

    document.getElementById("operation").value = operator;

    document.getElementById("calculator").scrollIntoView({
        behavior: "smooth"
    });
}


// Multiplication Table Function
function generateTable() {

    let number = document.getElementById("tableNumber").value;

    let output = document.getElementById("tableOutput");

    output.innerHTML = "";

    if (
        number === "" ||
        Number(number) < 1 ||
        Number(number) > 100 ||
        !Number.isInteger(Number(number))
    ) {

        let errorMessage = document.createElement("div");

        errorMessage.textContent =
            "Please enter a whole number from 1 to 100.";

        output.appendChild(errorMessage);

        return;
    }

    number = Number(number);

    for (let i = 1; i <= 10; i++) {

        let answer = number * i;

        let tableLine = document.createElement("div");

        tableLine.textContent =
            number + " × " + i + " = " + answer;

        output.appendChild(tableLine);
    }
}


// Quiz Variables
let currentQuestion = 1;

let totalQuestions = 10;

let score = 0;

let correctAnswer = 0;

let answered = false;


// Generate Quiz Question
function generateQuestion() {

    let num1 = Math.floor(Math.random() * 10) + 1;

    let num2 = Math.floor(Math.random() * 10) + 1;

    let operations = ["+", "-", "*"];

    let operation =
        operations[Math.floor(Math.random() * operations.length)];

    if (operation === "+") {

        correctAnswer = num1 + num2;

    }
    else if (operation === "-") {

        if (num1 < num2) {

            let temp = num1;

            num1 = num2;

            num2 = temp;
        }

        correctAnswer = num1 - num2;

    }
    else {

        correctAnswer = num1 * num2;

    }

    document.getElementById("question").innerText =
        num1 + " " + operation + " " + num2 + " = ?";

    document.getElementById("questionCount").innerText =
        currentQuestion;

    document.getElementById("quizAnswer").value = "";

    document.getElementById("quizResult").innerText = "";

    document.getElementById("quizProgress").innerText =
        "Choose your answer and check it!";

    document.getElementById("checkBtn").style.display = "block";

    document.getElementById("nextBtn").hidden = true;

    document.getElementById("quizAnswer").disabled = false;

    answered = false;
}


// Check Quiz Answer
function checkAnswer() {

    if (answered) {

        return;
    }

    let userAnswer =
        document.getElementById("quizAnswer").value;

    if (userAnswer === "") {

        document.getElementById("quizResult").innerText =
            "Please enter your answer!";

        return;
    }

    answered = true;

    if (Number(userAnswer) === correctAnswer) {

        score++;

        document.getElementById("quizResult").innerText =
            "🎉 Correct Answer! Well Done!";

    }
    else {

        document.getElementById("quizResult").innerText =
            "Not quite! The correct answer is " + correctAnswer;

    }

    document.getElementById("score").innerText = score;

    document.getElementById("quizProgress").innerText =
        "You have completed " + currentQuestion + " question(s).";

    document.getElementById("quizAnswer").disabled = true;

    document.getElementById("checkBtn").style.display = "none";

    if (currentQuestion < totalQuestions) {

        document.getElementById("nextBtn").hidden = false;

    }
    else {

        finishQuiz();

    }
}


// Next Quiz Question
function nextQuestion() {

    if (currentQuestion < totalQuestions) {

        currentQuestion++;

        generateQuestion();

    }
}


// Finish Quiz
function finishQuiz() {

    document.getElementById("question").innerText =
        "Quiz Completed! 🎉";

    document.getElementById("quizResult").innerText =
        "Your Final Score: " + score + " / " + totalQuestions;

    if (score >= 8) {

        document.getElementById("quizProgress").innerText =
            "Excellent Work! 🌟";

    }
    else if (score >= 5) {

        document.getElementById("quizProgress").innerText =
            "Good Job! Keep Practicing! 👏";

    }
    else {

        document.getElementById("quizProgress").innerText =
            "Keep Learning and Try Again! 💪";

    }

    document.getElementById("nextBtn").hidden = true;

    document.getElementById("checkBtn").style.display = "none";

    document.getElementById("restartBtn").hidden = false;
}


// Restart Quiz
function restartQuiz() {

    currentQuestion = 1;

    score = 0;

    document.getElementById("score").innerText = score;

    document.getElementById("restartBtn").hidden = true;

    generateQuestion();
}


// Start First Quiz Question
generateQuestion();