//Quiz Question Here

const quizzes = {


    introductionToAI: [
        {
            question: "How are AI models built?",
            answers: [
                "Through training", 
                "Through manual programming", 
                "Through random guessing",
                 "Through copying other models"
                ],
            correct: 0,
            explanation: "AI models are built through training, where they learn from data and improve over time."

            },

        {

            question: "What is the first step in building an AI model?",
            answers: [
                "Deploying the model",
                "Training the model",
                "Gathering and preparing data",
                "Evaluating the model"
            ],
            correct: 2,
            explanation: "The first step in building an AI model is to gather and prepare data, as the model can only learn from the data it is provided."
        },

        {
            question: "What is the process of using an AI model to make predictions called?",
            answers: [
                "Training",
                "Inferencing",
                "Deploying",
                "Evaluating"
            ],
            correct: 1,
            explanation: "The process of using an AI model to make predictions is called inferencing."
        },

        {
            question: "What is the process of improving an AI model over time called?",
            answers: [
                "Training",
                "Inferencing",
                "Deploying",
                "Evaluating"
            ],
            correct: 0,
            explanation: "The process of improving an AI model over time is called training."
        },

        {
            question: "How does an AI model become better over time?",
            answers: [
                "By having a human work on it",
                "Through manual programming",
                "Through random guessing",
                "By getting feedback from its attempts"
            ],
            correct: 3,
            explanation: "An AI model becomes better over time by getting feedback from its attempts, which helps it improve its performance."
        }
    

        },
    ]
};





// Quiz Functionality
function createQuiz(questions) {
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers");
    const feedbackElement = document.getElementById("feedback");
    const nextButton = document.getElementById("next-button");
    const scoreElement = document.getElementById("score");

    // Display questions
    function showQuestion() {

        answered = false;

        const q = questions[currentQuestion];

        questionElement.textContent = q.question;

        answersElement.innerHTML = "";

        feedbackElement.textContent = "";

        nextButton.disabled = true;

        // Create answer buttons
        q.answers.forEach((answer, index) => {

            const button = document.createElement("button");

            button.textContent = answer;

            button.classList.add("answer");

            button.addEventListener("click", () => {

                checkAnswer(index);

            });

            answersElement.appendChild(button);

        });

        // Update question number
        scoreElement.textContent =
            `Question ${currentQuestion + 1} of ${questions.length}`;

    }


    // Check selected answer
    function checkAnswer(selectedIndex) {

        if (answered) return;

        answered = true;

        const q = questions[currentQuestion];

        const buttons = answersElement.querySelectorAll(".answer");

        if (selectedIndex === q.correct) {

            score++;

            feedbackElement.textContent =
                "Correct! " + q.explanation;

            buttons[selectedIndex].classList.add("correct");

        } else {

            feedbackElement.textContent =
                "Incorrect! " + q.explanation;

            buttons[selectedIndex].classList.add("incorrect");

            buttons[q.correct].classList.add("correct");

        }

        // Disable all answer buttons
        buttons.forEach(button => {

            button.disabled = true;

        });

        nextButton.disabled = false;

    }


    // Move to next question
    nextButton.addEventListener("click", () => {

        if (!answered) return;

        currentQuestion++;

        if (currentQuestion < questions.length) {

            showQuestion();

        } else {

            showResults();

        }

    });


    // Display final results
    function showResults() {

        questionElement.textContent = "Quiz Complete!";

        answersElement.innerHTML = "";

        feedbackElement.textContent =
            `You scored ${score} out of ${questions.length}!`;

        scoreElement.textContent = "";

        nextButton.style.display = "none";

    }


    // Start quiz
    showQuestion();

}



// Initialize the quiz 

const quizName = document.body.dataset.quiz;

if (quizzes[quizName]){
    createQuiz(quizzes[quizName]);
}
else {
    console.error(`Quiz "${quizName}" not found.`);
}

