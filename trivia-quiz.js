const questions = [
    {
        question: "How many hearts does an octopus have?",
        answers: ["1", "2", "3", "4"],
        correct: "3"
    },
    {
       question: "What is the only gemstone produced by a living creature?",
        answers: ["Pearl", "Diamond", "Lapis", "Tigers Eye"],
        correct: "Pearl"
    },
    {
       question: "How many squares are on a checkerboard?",
        answers: ["52", "68", "64", "70"],
        correct: "64" 
    },
    {
       question: "What is the only sport that has been played on the moon?",
        answers: ["Golf", "Baseball", "Football", "Wrestling"],
        correct: "Golf"
    },
    {
       question: "What is the most popular pizza chain in the US?",
        answers: ["Papa Johns", "Domino's", "Little Ceasers", "Pizza Hut"],
        correct: "Domino's" 
    },
] 

let currentQuestion = 0;
let score = 0;
let answered = false;

function showQuestion() {

    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question").textContent =
        q.question;

    document.getElementById("feedback").textContent = "";

    document.getElementById("score").textContent =
        "Score: " + score;

    const answersDiv = document.getElementById("answers");

    answersDiv.innerHTML = "";

    q.answers.forEach(answer => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.onclick = function() {
            checkAnswer(answer);
        };

        answersDiv.appendChild(button);

    });
}

// Check the selected answer
function checkAnswer(answer) {

    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;

    if (answer === correctAnswer) {

        score++;

        document.getElementById("feedback").textContent =
            "Correct! Great job!";

    } else {

        document.getElementById("feedback").textContent =
            "Incorrect! The answer was " + correctAnswer;

    }

    document.getElementById("score").textContent =
        "Score: " + score;
}

// Move to the next question
function nextQuestion() {

    if (!answered) {
        document.getElementById("feedback").textContent =
            "Please select an answer first!";
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        document.getElementById("question").textContent =
            "Quiz Complete!";

        document.getElementById("answers").innerHTML = "";

        document.getElementById("feedback").textContent =
            "You scored " + score + " out of " + questions.length;

        document.getElementById("nextBtn").style.display = "none";

    }
}

// Start the quiz
showQuestion();
