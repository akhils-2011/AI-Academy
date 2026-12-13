//Quiz Question Here

const quizzes = {


    introductionToAI: [
        {
            question: "How are AI models built?",
            answers: [
                "a. Through training",
                "b. Through manual programming", 
                "c. Through random guessing",
                "d. Through copying other models"
                ],
            correct: 0,
            explanation: "AI models are built through training, where they learn from data and improve over time."

            },

        {

            question: "What is the first step in building an AI model?",
            answers: [
                "a. Deploying the model",
                "b. Training the model",
                "c. Gathering and preparing data",
                "d. Evaluating the model"
            ],
            correct: 2,
            explanation: "The first step in building an AI model is to gather and prepare data, as the model can only learn from the data it is provided."
        },

        {
            question: "What is the process of using an AI model to make predictions called?",
            answers: [
                "a. Training",
                "b. Inferencing",
                "c. Deploying",
                "d. Evaluating"
            ],
            correct: 1,
            explanation: "The process of using an AI model to make predictions is called inferencing."
        },

        {
            question: "What is the process of improving an AI model over time called?",
            answers: [
                "a. Training",
                "b. Inferencing",
                "c.Deploying",
                "d. Evaluating"
            ],
            correct: 0,
            explanation: "The process of improving an AI model over time is called training."
        },

        {
            question: "How does an AI model become better over time?",
            answers: [
                "a. By having a human work on it",
                "b. Through manual programming",
                "c. Through random guessing",
                "d. By getting feedback from its attempts"
            ],
            correct: 3,
            explanation: "An AI model becomes better over time by getting feedback from its attempts, which helps it improve its performance."
        }
    
    ],

    understandingData: [
        {
            question: "What is a dataset?",
            answers: [
                "a. A collection of unrelated data",
                "b. A structured collection of related data",
                "c. A single data point",
                "d. A random assortment of information"
            ],
            correct: 1,
            explanation: "A dataset is a structured collection of related data that is organized in rows and columns."
        },
        {
            question: "What does a row in a dataset represent?",
            answers: [
                "b. A single data point",
                "b. Variables and Attributes",
                "c. The input variables used for analysis or prediction",
                "d. Individual records and samples"
            ],

            correct: 3,
            explanation: "A row in a dataset represents an individual record or sample."
        },

        {
            question: "What does a column in a dataset represent?",
            answers: [
                "a. Variables and Attributes",
                "b. Single data point",
                "c. The input variables used for analysis or prediction",
                "d. Individual records and samples"
            ],
            correct: 0,
            explanation: "A column in a dataset represents a variable or attribute."
        },

        {
            question: "What are the main components of a dataset?",
            answers: [
                "a. Rows, columns, features, and labels",
                "b. Only rows and columns",
                "c. Only features and labels",
                "d. Only input variables"
            ],
            correct: 0,
            explanation: "The main components of a dataset are rows, columns, features, and labels."
        },

        {
            question: "What is the difference between features and labels in a dataset?",
            answers: [
                "a. Features are the input variables, while labels are the output variables",
                "b. Features are the output variables, while labels are the input variables",
                "c. Features and labels are the same thing",
                "d. Features are only used for visualization, while labels are used for prediction"
            ],
            correct: 0,
            explanation: "Features are the input variables used for analysis or prediction, while labels are the output variables that the model aims to predict."
        }

    ],

    machineLearning: [
        {
            question: "What is machine learning?",
            answers: [
                "a. The process by which computers recognize patterns and improve their performance",
                "b. A type of programming that follows strict rules",
                "c. A branch of AI that only focuses on data visualization",
                "d. A method of storing data in databases"
            ],
            correct: 0,
            explanation: "Machine learning is the process by which computers recognize patterns and improve their performance."
        },
        {
            question: "What are the main types of machine learning?",
            answers: [
                "a. Training Data and Testing Data",
                "b. Decision Trees",
                "c. Logistic Regression and Neural Networks",
                "d. Supervised, unsupervised, and reinforcement learning"
            ],
            correct: 3,
            explanation: "The main types of machine learning are supervised, unsupervised, and reinforcement learning."
        },
        {
            question: "What is supervised learning?",
            answers: [
                "a. Learning through trial and error",
                "b. Learning without labeled data",
                "c. Learning with a teacher who provides the correct answers",
                "d. Learning only from raw data"
            ],
            correct: 2,
            explanation: "Supervised learning is learning with a teacher who provides the correct answers."
        },
        {
            question: "What is unsupervised learning?",
            answers: [
                "a. Learning with a teacher who provides the correct answers",
                "b. Learning without labeled data",
                "c. Learning through trial and error",
                "d. Learning only from raw data"
            ],
            correct: 1,
            explanation: "Unsupervised learning is learning without labeled data."
        },
        {
            question: "What is reinforcement learning?",
            answers: [
                "a. Learning with a teacher who provides the correct answers",
                "b. Learning without labeled data",
                "c. Learning through trial and error",
                "d. Learning only from raw data"
            ],
            correct: 2,
            explanation: "Reinforcement learning is learning through trial and error."
        }
    ],

    trainingAIModels: [
        {
            question: "How does a model learn from training data?",
            answers: [
                "a. By memorizing the data",
                "b. By using only the testing data",
                "c. By randomly guessing the correct answers",
                "d. By identifying patterns and relationships in the data"
            ],
            correct: 3,
            explanation: "A model learns from training data by identifying patterns and relationships in the data."
        }, 
        {
            question: "What is training data?",
            answers: [
                "a. Data used to check whether or not the trained model can make accurate decisions",
                "b. Data a model receives in order for it to learn",
                "c. Data that is only used for visualization",
                "d. Data that is stored in databases"
            ],
            correct: 1,
            explanation: "Training data is the data a model receives in order for it to learn."
        },

        {
            question: "What is testing data?",
            answers: [
                "a. Data used to check whether or not the trained model can make accurate decisions",
                "b. Data a model receives in order for it to learn",
                "c. Data that is only used for visualization",
                "d. Data that is stored in databases"
            ],
            correct: 0,
            explanation: "Testing data is the data used to check whether or not the trained model can make accurate decisions."
        },
        {
            question: "What is predictive modeling?",
            answers: [
                "a. The process of using a trained model to make accurate predictions on new data",
                "b. The process of training a model using training data",
                "c. The process of testing a model using testing data",
                "d. The process of visualizing data"
            ],
            correct: 0,
            explanation: "Predictive modeling is the process of using a trained model to make accurate predictions on new data."
        },
        {
            question: "What is logistic regression?",
            answers: [
                "a. A type of linear model that analyzes the relationship between input and output variables with a continuous output",
                "b. A type of non-linear model that analyzes the relationship between input and output variables",
                "c. A type of linear model that analyzes the relationship between input and output variables with a categorical output",
                "d. A type of model that only works with numerical data"
            ],
            correct: 2,
            explanation: "Logistic regression is a type of linear model that analyzes the relationship between input and output variables with a categorical output."
        }

    ], 

    deepLearning: [

        {
            question: "What is deep learning?",
            answers: [
                "a. A type of AI that only analyzes existing data",
                "b. A type of programming language",
                "c. A type of database management system",
                "d. A subset of machine learning that mirrors the network of a human brain"
            ],
            correct: 3,
            explanation: "Deep learning is a subset of machine learning that mirrors the network of a human brain."
        },
        {
            question: "What is a neural network?",
            answers: [
                "a. A type of wifi",
                "b. A type of programming language",
                "c. A type of model inspired by the human brain that consists of interconnected layers of neurons",
                "d. A type of operating system"
            ],
            correct: 2,
            explanation: "A neural network is a type of model inspired by the human brain that consists of interconnected layers of neurons."
        },
        {
            question: "How does a neural network work?",
            answers: [
                "a. It receives input from the input layer, processes it through hidden layers, and produces an output",
                "b. It only works with numerical data",
                "c. It does not learn from data",
                "d. It is a type of programming language"
            ],
            correct: 0,
            explanation: "A neural network receives input from the input layer, processes it through hidden layers, and produces an output."
            
        },
        {
            question: "How does a neural network learn?",
            answers: [
                "a. It adjusts its weights and biases during training to improve accuracy",
                "b. It does not learn from data",
                "c. It only works with numerical data",
                "d. It is a type of programming language"
            ],
            correct: 0,
            explanation: "A neural network learns by adjusting its weights and biases during training to improve accuracy."
        },
        {
            question: "What is generative AI?",
            answers: [
                "a. A type of AI that only analyzes existing data",
                "b. A type of AI that generates new content based on learned patterns",
                "c. A type of AI that does not learn from data",
                "d. A type of programming language"
            ],
            correct: 1,
            explanation: "Generative AI is a type of AI that generates new content based on learned patterns."
        }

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

