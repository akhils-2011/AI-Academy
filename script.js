// XP and Leveling Up System

let totalXP = Number(localStorage.getItem("totalXP")) || 0;

function getLevel(){
    return Math.floor(totalXP / 300) + 1;
}

function updateXP(){
    const xpDisplay = document.getElementById("xp-display");
    const levelDisplay = document.getElementById("level-display");
    const xpProgress = document.getElementById("xp-progress");
    const xpProgressText = document.getElementById("xp-progress-text");
    const xpRemaining = document.getElementById("xp-remaining");
    const currentLevel = document.getElementById("current-level");
    const nextLevel = document.getElementById("next-level");


    const level = getLevel();
    const progress = totalXP % 300;
    const remaining = 300 - progress;

    if (xpDisplay) xpDisplay.textContent = totalXP;

    if (levelDisplay) levelDisplay.textContent = level;

    if (xpProgress) {
        xpProgress.style.width = (progress / 300 * 100) + "%";
    }

    if (xpProgressText) {
        xpProgressText.textContent = `${progress} / 300 XP`;
    }

    if (xpRemaining) {
        xpRemaining.textContent = `${remaining} XP until Level ${level + 1}`;
    }

    if (currentLevel) {
        currentLevel.textContent = `Level ${level}`;
    }

    if (nextLevel) {
        nextLevel.textContent = `Level ${level + 1}`;
    }

    
}

function awardXP(correctAnswers, totalQuestions){
        if (totalQuestions <= 0) return;
        const oldLevel = getLevel();
        const xpEarned = Math.round(correctAnswers/totalQuestions * 100);
        totalXP += xpEarned;
        localStorage.setItem("totalXP", totalXP);
        updateXP();
        alert(`You earned ${xpEarned} XP!`);
        if (getLevel() > oldLevel) {
            alert(`Congratulations! You have reached level ${getLevel()}!`);
        }
}

document.addEventListener("DOMContentLoaded", updateXP);



//Quiz Question Here

const quizzes = {

    //Fundamentals of AI Quizzes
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

    ],

    // Ethics Quizzes
    introductionToAIEthics: [
        {
            question: "What is AI ethics?",
            answers: [
                "a. A type of AI that generates new content based on learned patterns",
                "b. A model of AI that only analyzes existing data",
                "c. A field where moral principles and values are applied to the development and use of AI",
                "d. A type of programming language"
            ],
            correct: 2,
            explanation: "AI ethics is a field where moral principles and values are applied to the development and use of AI."
        },
        {
            question: "Why is AI ethics important?",
            answers: [
                "a. It helps ensure that AI systems are fair and to mitigate biases.",
                "b. It only applies to AI systems that generate new content",
                "c. It is not relevant to the development of AI",
                "d. It is a type of programming language"
            ],
            correct: 0,
            explanation: "AI ethics is important because it helps ensure that AI systems are fair and to mitigate biases."
        },

        {
            question: "Why do comapanies want to use AI? What is a negative consequence?",
            answers: [
                "a. To replace all human workers",
                "b. To increase efficiency and reduce costs",
                "c. To create biased AI systems",
                "d. To make AI systems more complex"
            ],
            correct: 1,
            explanation: "Companies use AI to increase efficiency and reduce costs, but a negative consequence can be the creation of biased AI systems."
        },
        {
            question:"How does AI make itself biased?",
            answers: [
                "a. By using only numerical data",
                "b. By being programmed to be biased",
                "c. By randomly making decisions",
                "d. By learning from biased data"
            ],
            correct: 3,
            explanation: "AI can become biased by learning from biased data."
        },

        {
            question: "What can be done to mitigate AI bias?",
            answers: [
                "a. By using diverse and representative data",
                "b. By ignoring the issue",
                "c. By making AI systems more complex",
                "d. By using only numerical data"
            ],
            correct: 0,
            explanation: "Using diverse and representative data helps mitigate AI bias."
        },


    ],

    algorithmicBiasAndFairness: [
        {
            question: "What is algorithmic bias?",
            answers: [
                "a. When AI systems make decisions based on biased data",
                "b. When AI systems are programmed to be biased",
                "c. When AI systems make random decisions",
                "d. When AI systems are too complex"
            ],
            correct: 0,
            explanation: "Algorithmic bias occurs when AI systems make decisions based on biased data."
        },

        {
            question: "How does algorithmic bias affect AI systems?",
            answers: [
                "a. It can lead to unfair decisions",
                "b. It can improve AI accuracy",
                "c. It has no impact on AI systems",
                "d. It can lead to unfair decisions"
            ],
            correct: 3,
            explanation: "Algorithmic bias can lead to unfair decisions by AI systems."

        },

        {
            question: "What is biases in data?",
            answers: [
                "a. When data is biased",
                "b. When data is completely random",
                "c. When data contains unfair or unrepresentative samples",
                "d. When data is too small"
            ],
            correct: 2,
            explanation: "Biases in data occur when the data contains unfair or unrepresentative samples."
        },

        {
            question:"What is biases in algorithmic design?",
            answers: [
                "a. When the algorithm is perfect",
                "b. When the algorithm is designed with biased assumptions",
                "c. When the algorithm is too complex",
                "d. When the algorithm is too simple"
            ],
            correct: 1,
            explanation: "Biases in algorithmic design occur when the algorithm is designed with biased assumptions."
        },

        {
            question: "What is biases in proxy data?",
            answers: [
                "a. When seemingly unbiased data points create unfair or unrepresentative outcomes",
                "b. When proxy data is completely random",
                "c. When proxy data is biased",
                "d. When proxy data is too small"
            ],
            correct: 0,
            explanation: "Biases in proxy data occur when the proxy data contains unfair or unrepresentative samples. Proxy data is often unintentional"
        }

    ],
    
    dataPrivacyAndSecurity: [
        {
            question: "What is one of the main privacy concerns associated with AI hiring systems?",
            answers: [
                "a. AI systems make hiring decisions too slowly.",
                "b. Applicants' personal information may be collected and used without their knowledge.",
                "c. Companies receive too many applications.",
                "d. AI systems eliminate the need for personal information."
            ],
            correct: 1,
            explanation: "One of the main privacy concerns associated with AI hiring systems is that applicants' personal information may be collected and used without their knowledge."
        },

        {
            question: "Why is it important for companies to protect applicants' personal information?",
            answers: [
                "a. To make hiring decisions faster.",
                "b. To increase the amount of information collected.",
                "c. To prevent personal information from being exposed or misused.",
                "d. To eliminate the use of AI in recruitment."
            ],
            correct: 2,
            explanation: "It is important for companies to protect applicants' personal information to comply with legal regulations, maintain trust and reputation, and prevent unauthorized access and potential data breaches."  

        },

        {
            question: "What is one concern about how AI recruitment companies collect information?",
            answers: [
                "a. They may collect more personal information than necessary.",
                "b. They do not collect enough resumes.",
                "c. They only use information from interviews.",
                "d. They avoid using applicant information."
                
            ],
            correct: 0,
            explanation: "One concern about how AI recruitment companies collect information is that they may collect more personal information than necessary."
        },

        {
            question: "How should companies handle applicants' personal information?",
            answers: [
                "a. Share it with unrelated organizations.",
                "b. Keep it permanently.",
                "c. Allow everyone to access it.",
                "d. Only use it for appropriate purposes and protect it from unauthorized access."
            ],
            correct: 3,
            explanation: "Companies should only collect necessary information and protect it to respect applicants' privacy and comply with regulations."
        },

        {
            question: "What measures can companies take to reduce data privacy risks?",
            answers: [
                "a. Collect as much personal information as possible.",
                "b. Limit access to information, use security measures, and remove data when it is no longer needed.",
                "c. Share data freely with third parties.",
                "d. Avoid explaining how applicant information is used."
            ],
            correct: 1,
            explanation: "Companies can reduce data privacy risks by implementing strong data protection policies, using encryption, and complying with privacy regulations."
        }
        
    ],

    buildingResponsibleAI: [
        {
            question: "Why can AI systems unintentionally reproduce existing patterns of discrimination?",
            answers: [
                "a. They rely entirely on human decisions.",
                "b. They do not use training data.",
                "c. They learn from data that may already contain biases.",
                "d. They automatically eliminate discrimination."
            ],
            correct: 2,
            explanation: "AI systems can unintentionally reproduce existing patterns of discrimination if they are trained on biased data."
        },

        {
            question: "What should companies do to reduce bias in AI hiring systems?",
            answers: [
                "a. Regularly examine training data and test algorithms for discrimination.",
                "b. Allow AI to make every hiring decision.",
                "c. Avoid updating their AI systems.",
                "d. Focus only on making hiring faster."
            ],
            correct: 0,
            explanation: "Companies should regularly evaluate their training data, test their algorithms for potential bias, and make adjustments when unfair patterns are identified."
        }, 

        {
            question: "Why is it important to use diverse and representative datasets?",
            answers: [
                "a. To increase the number of rejected applicants.",
                "b. To make AI systems more complicated.",
                "c. To eliminate the need for recruiters.",
                "d. To help ensure applicants are evaluated based on relevant qualifications and experience."
            ],
            correct: 3,
            explanation: "Using diverse and representative datasets helps ensure that AI systems evaluate applicants based on relevant qualifications and experience, reducing the risk of bias."
        },
        
        {
            question: "Why should companies maintain human oversight when using AI for hiring?",
            answers: [
                "a. Humans make the hiring process completely automatic.",
                "b. Recruiters can review AI-generated results and identify potentially unfair outcomes.",
                "c. AI systems cannot process applications.",
                "d. Human oversight prevents companies from using technology."
            ],
            correct: 1,
            explanation: "Human oversight is crucial to ensure that AI systems are used ethically and that potentially unfair outcomes are identified and corrected."
        },
        {
            question: "What is the main goal of developing responsible AI?",
            answers: [
                "a. To replace all human recruiters.",
                "b. To make hiring decisions as quickly as possible.",
                "c. To ensure AI is used ethically while reducing unfair disadvantages and discrimination.",
                "d. To eliminate the need for training data."
                

            ],
            correct: 2,
            explanation: "Combining AI with human oversight helps ensure that AI systems are used ethically and that potentially unfair outcomes are identified and corrected."

        }

    ],

    // Tools Quizzes

    introductionToAITools: [
        {
            question: "How does generative AI differ from earlier machine learning models that mostly handled classification and prediction?",
            answers: [

                "a. It can only sort data into categories.",
                "b. It creates new content such as text, images, audio, and code.",
                "c. It does not need any training data.",
                "d. It only works with images."

            ],
            correct: 1,
            explanation: "Generative AI can create new content, such as text, images, or music, unlike earlier machine learning models that mostly handled classification and prediction."
        },

        {
            question: "According to Microsoft Learn, what is one common way people use generative AI?",
            answers: [
                "a. Through chat applications.",
                "b. Only through spreadsheet formulas.",
                "c. Only through printed manuals.",
                "d. Only through specialized hardware."
            ],
            correct: 0,
            explanation: "Generative AI is commonly used in chat applications."
        },

        {
            question: "According to IEEE Spectrum, what is true of many generative AI models trained on enough data?",
            answers: [
                "A. They can only do one narrow task.",
                "B. They cannot produce images.",
                "C. They are competent at a wide variety of tasks.",
                "D. They must be retrained for every new question."
            ],
            correct: 2,
            explanation: "Many generative AI models, when trained on sufficient data, demonstrating their versatility and capability to handle a wide range of tasks."
        },

        {
            question: "Midjourney, DALL-E, Adobe Firefly, Runway, and Sora are examples of which type of AI tool?",
            answers: [
                "a. Chat assistants.",
                "b. Coding assistants.",
                "c. Research tools.",
                "d. Image and video generators."
            ],
            correct: 3,
            explanation: "Midjourney, DALL-E, Adobe Firefly, Runway, and Sora are examples of image and video generators."

        },

        {
            question: "Why should the product examples in this lesson be double-checked before publishing?",
            answers: [

                "a. They are all known to be outdated.",
                "b. They come from general knowledge rather than a single cited source, and the exact products change often.",
                "c. They are all protected by copyright.",
                "d. They only work in one country."

            ],
            correct: 1,
            explanation: "Double-checking product examples before publishing helps ensure accuracy and correctness."
        }

    ],

    promptEngineering: [
        {
            question: "How does an Amazon Web Services blog post define prompt engineering?",
            answers: [
                "a. Building the hardware that runs AI models.",
                "b. Training a new AI model from scratch.",
                "c. Carefully designing the prompts or instructions given to generative AI models to produce the desired outputs.",
                "d. Translating AI answers into other languages."

            ],
            correct: 2,
            explanation: "Prompt engineering is the process of designing and optimizing prompts to get better results from AI models."
        },

        {
            question: "According to IBM Research, why did prompt engineering become a new discipline?",
            answers: [
                "a. Many generative models are sensitive to how their instructions are formatted.",
                "b. Models only respond in one language.",
                "c. Models never respond to prompts.",
                "d. Models only need a single word to work well."
            ],
            correct: 0,
            explanation: "Prompt engineering became a new discipline because many generative models are sensitive to how their instructions are formatted."
        },

        {
            question: "What is the recommended approach for prompt engineering according to GitLab's guide?",
            answers: [
                "a. Keeping every prompt as short as possible.",
                "b. Avoiding examples.",
                "c. Leaving out any reasoning.",
                "d. Adding instructions in sequential steps, including relevant examples, and asking the model to think in steps."
            ],
            correct: 3,
            explanation: "GitLab's prompt engineering guide recommends adding instructions in sequential steps, including relevant examples, and asking the model to think in steps."


        },

        {
            question: "According to the Business Insider article summarizing Anthropic's guidance, what does giving examples, sometimes called multi-shot prompting, do?",
            answers: [
                "a. It makes responses longer.",
                "b. It reduces misinterpretation and enforces a consistent structure and style.",
                "c. It guarantees the answer is factually correct.",
                "d. It removes the need for clear instructions."
            ],
            correct: 1,
            explanation: "Giving examples helps the model understand the task better and produce more accurate outputs."
        },
        {
            question: "Which techniques does Anthropic's prompt engineering overview list?",
            answers: [
                "a. Using only one-word prompts.",

                "b. Avoiding any structure in prompts.",

                "c. Being clear and direct, using XML tags to structure prompts, and chaining prompts to divide complex tasks into smaller steps.",

                "d. Asking the model to repeat the prompt back."
            ],
            correct: 2,
            explanation: "Anthropic's prompt engineering overview lists being clear and direct, using XML tags to structure prompts, and chaining prompts to divide complex tasks into smaller steps as key techniques."
        }

    ],

    aiContentGeneration: [
        {
            question: "According to Microsoft Learn, what is used when the desired output is audio or images?",
            answers: [
                "a. Only the language model.",
                "b. Additional models beyond the language model that provide the data and patterns for that format.",
                "c. A human editor.",
                "d. A printed template."
            ],
            correct: 1,
            explanation: "Microsoft Learn states that when the desired output is audio or images, both text-to-image and text-to-audio models are used."
        },
        {
            question: "According to Microsoft Learn, what can users often do with these tools?",
            answers: [
                "a. Only edit text.",
                "b. Only upload existing images.",
                "c. Only choose from fixed templates.",
                "d. Describe the people or things they want in an image and synthesize natural-sounding voices from input text."
            ],
            correct: 3,
            explanation: "Microsoft Learn states that users can often generate text, images, and audio with these tools."
        },
        {
            question: "According to IBM's explainer, how are diffusion models trained?",
            answers: [
                "a. They progressively add random noise to images and then learn to reverse that process.",
                "b. They memorize every image on the internet.",
                "c. They are trained only on text.",
                "d. They are trained by copying photographs pixel by pixel."
            ],
            correct: 0,
            explanation: "IBM's explainer states that diffusion models are trained by adding noise to images and learning to reverse the process."
        },
        {
            question: "How can a trained diffusion model generate a new image?",
            answers: [
                "a. By searching the internet for a matching picture.",
                "b. By pasting together pieces of existing photographs.",
                "c. By denoising samples of pure noise.",
                "d. By drawing from a fixed template."
            ],
            correct: 2,
            explanation: "IBM's explainer states that diffusion models generate images by starting with random noise and iteratively refining it."
        },
        {
            question: "Which of these does IBM name among the best-known text-to-image models built with diffusion?",
            answers: [
                "a. Suno and ElevenLabs.",
                "b. Stable Diffusion, DALL-E, and Midjourney.",
                "c. Grammarly and Notion AI.",
                "d. GitHub Copilot and Cursor."

            ],
            correct: 1,
            explanation: "IBM's explainer mentions DALL-E, Midjourney, and Stable Diffusion as well-known text-to-image models built with diffusion."
        }

    ],

    aiForCoding: [

        {
            question: "Which features does GitHub's documentation describe?",
            answers: [
                "a. Only a spell checker.",
                "b. Only a tool for editing photos.",
                "c. Only a tool for scheduling meetings.",
                "d. Autocomplete-style inline suggestions, a chat feature, AI-generated code review suggestions, and an agent mode in editors."
            ],
            correct: 3,
            explanation: "GitHub's documentation describes the features of GitHub."
        },
        {
            question: "According to the GitHub Copilot documentation, what can chat in the editor do?",
            answers: [
                "a. Give code suggestions, explain code, generate unit tests, and suggest code fixes.",
                "b. Only translate human languages.",
                "c. Only design computer hardware.",
                "d. Only store files."
            ],
            correct: 0,
            explanation: "The GitHub Copilot documentation states that chat in the editor can provide code suggestions."
        },
        {
            question: "Why should details about assistants like Claude Code and Cursor be verified before publishing?",
            answers: [
                "a. They no longer exist.",
                "b. They are not coding tools.",
                "c. Product details change often.",
                "d. They only work offline."
            ],
            correct: 2,
            explanation: "Details about assistants like Claude Code and Cursor should be verified before publishing to ensure accuracy, compliance, and user trust."
        },
        {
            question: "According to GitHub's best practices page, what are inline suggestions best for?",
            answers: [
                "a. Answering questions about code in natural language.",
                "b. Completing code snippets, variable names, and functions, generating repetitive code, generating code from natural-language comments, and generating tests.",
                "c. Replacing the need for any testing.",
                "d. Writing only documentation."
            ],
            correct: 1,
            explanation: "Inline suggestions are best for code snippets, variable names, functions, repetitive code, code from natural-language comments, and tests."
            
        },
        {
            question: "According to the GitHub blog post, why do variable and function names matter?",
            answers: [
                "a. They make the file smaller.",
                "b. The AI ignores names completely.",
                "c. GitHub requires them.",
                "d. Vague names like foo or bar make it hard for the tool to infer intent."
            ],
            correct: 3,
            explanation: "Variable and function names matter because they affect code readability and maintainability."
        }


    ],

    challenge1: [
        {
            question: "Which image is AI?",
            answers: [

                {
                    image: "images/ai-academy-ai-dog-img.webp",
                    text: "Dog 1"
                },
                {
                    image: "images/ai-academy-real-dog-img.jpeg",
                    text: "Dog 2"
                }

            ],
            correct: 0,
            explanation: "The first image is AI."
        },

        {
            question: "Which image is AI?",
            answers: [
                {
                    image: "images/ai-academy-ai-person-running-img.webp",
                    text: "Person 1"
                },
                {
                    image: "images/ai-academy-real-person-running.jpg",
                    text: "Person 2"
                },
            ],
            correct: 0,
            explanation: "The first image is AI."
        },

        {
            question: "Which image is AI?",
            answers: [
                {
                    image: "images/ai-academy-real-icecream-img.jpeg",
                    text: "Ice Cream 1"
                },
                {
                    image: "images/ai-academy-ai-icecream-img.webp",
                    text: "Ice Cream 2"
                }
            ],
            correct: 1,
            explanation: "The second image is AI."
        }


    ],

    challenge2: [
        {
            question: "A company trains its AI hiring system using historical employment data in which most previously hired employees were men. The system then begins favoring male applicants with similar qualifications. Which explanation BEST describes why this happens?",
            answers: [
                "a. The algorithm automatically gives men higher scores because of its programming language.",
                "b. The system learns patterns from historically biased data and carries those patterns into future predictions.",
                "c. The system is unable to compare applicants with different educational backgrounds.",
                "d. The company has collected too much personal information from applicants."
            ],
            correct: 1,
            explanation: "The system learns from trianing data. If tthat data is biased then the result will be too."
        },

        {
            question: "An AI hiring system does not directly consider an applicant's economic background. However, it uses their ZIP code to make predictions, potentially disadvantaging applicants from certain communities. What type of bias does this BEST represent?",
            answers: [
                "a. Bias in algorithmic design",
                "b. Bias in representative training data",
                "c. Bias in proxy data",
                "d. Bias caused by humans"
            ],
            correct: 2,
            explanation: "ZIP code is a proxy for economic background."
        },
        {
            question: "A hiring algorithm repeatedly selects applicants from one particular demographic group. Its future training data then reflects those same hiring decisions, causing the system to continue favoring that group. Which concept BEST explains this cycle?",
            answers:[
                "a. Algorithmic transparency",
                "b. A feedback loop that reinforces existing bias",
                "c. Data privacy protection",
                "d. Representative data collection"
            ],
            correct: 1,
            explanation: "The system reinforces its own bias."
        }

    

    ],

    challenge3: [
        {
            question: "You want an AI to write product descriptions in your brand's very specific voice, but every result sounds generic. Which change is most likely to fix this?",
            answers: [
                "a. Make the prompt longer by repeating the same instruction",
                "b. Include two or three example descriptions written in your brand voice",
                'c. Ask the AI to be "more creative"',
                "d. Run the same prompt several times and pick the best resul"
            ],
            correct: 1,
            explanation: "Examples can help AI understand the prompt better."
        },
        {
            question: 'Your first prompt is "Write about climate change" Which revision is strongest?',
            answers: [
                'a. "You are a writer. Write something detailed about climate change."',
                'b."Write a long essay about climate change, its history, solutions, and politics, and also quiz me on it."',
                'c."You are a science teacher. Explain two main causes of climate change to 8th graders in under 120 words, using one analogy and ending with a one-sentence takeaway."',
                'd."Climate change, please make it good and accurate."'
            ],
            correct: 2,
            explanation: "Giving the AI a role and specific instructions helps it respond better."
        },
        {
            question: "You ask one prompt to summarize an article, translate it into Spanish, write a tweet about it, and suggest five titles. The result is messy. What is the best fix?",
            answers: [
                'a. Add "be accurate" to the end of the prompt',
                "b. Break the job into a series of smaller prompts where each answer feeds the next",
                "c. Ask the AI to do all four tasks faster",
                "d. Remove the translation request and hope for the best"
            ],
            correct: 1,
            explanation: "Too many tasks at once confuse the AI. Breaking them up helps with comprehension."
        },
        {
            question: "You show your prompt to a colleague who has no context, and they ask you three clarifying questions before they can follow it. What does this tell you?",
            answers: [
                "a. The colleague is not skilled enough",
                "b. The prompt is probably ambiguous, so the AI will likely be confused too",
                "c. The prompt is ready to use as is",
                "d. The prompt needs to be shorter"
            ],
            correct: 1,
            explanation: "Unclear or vague prompts confuse the AI."
        },
        {
            question: "An AI keeps getting a multi-step math word problem wrong when you ask for just the answer. Which change should help most?",
            answers: [
                "a. Ask it to work through the problem step by step before giving its answer",
                "b. Make the prompt shorter",
                "c. Tell it to act as a calculator and reply with only a number",
                "d. Ask for the answer in bold"
            ],
            correct: 0,
            explanation: "Step-by-step reasoning helps the AI solve complex problems."
        }
    ]

};



// Quiz Functionality
function createQuiz(questions) {
    let currentQuestion = 0;
    let score = 0;
    let answered = false;

    const questionElement = document.getElementById("question");
    const answersElement = document.getElementById("answers") || document.getElementById("img-answers");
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

            button.classList.add("answer");

            // Check whether this is an image answer or a regular text answer
            if (typeof answer === "object") {

                button.classList.add("image-answer");

                const img = document.createElement("img");
                img.src = answer.image;
                img.alt = answer.text;

                const label = document.createElement("p");
                label.textContent = answer.text;

                button.appendChild(img);
                button.appendChild(label);

            } else {

                button.textContent = answer;

            }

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

        //Award XP
        awardXP(score, questions.length);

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

//Interactive Example for Deep Learning

let aiTrained = false;

function trainAI() {
    aiTrained = true;
    document.getElementById("training-result").innerHTML =
    "The AI has studied the examples and has been trained.";
}

function testAI() {
    if (aiTrained == false) {
        document.getElementById("prediction").innerHTML =
        "Train the AI first."
        return;
    }

    let ears = document.getElementById("ears").value;
    let whiskers = document.getElementById("whiskers").value;
    let snout = document.getElementById("snout").value;

    let prediction = document.getElementById("prediction");


    let catScore = 0;
    let dogScore = 0;

    // Check cat features
    if (ears === "yes") {
        catScore++;
    }

    if (whiskers === "yes") {
        catScore++;
    }

    // Check dog features
    if (snout === "yes") {
        dogScore++;
    }

    if (whiskers === "no") {
        dogScore++;
    }

    // Make prediction
    if (catScore > dogScore) {
        document.getElementById("prediction").innerHTML =
            "🐱 The AI predicts: Cat!";
    }
    else if (dogScore > catScore) {
        document.getElementById("prediction").innerHTML =
            "🐶 The AI predicts: Dog!";
    }
    else {
        document.getElementById("prediction").innerHTML =
            "The AI is unsure!";
    }
}



// Interactive Example for Introduction to AI Tools

let categories = document.querySelectorAll(".category");
let dropZones = document.querySelectorAll(".drop-zone");

let draggedItem = null;

// Drag the category
categories.forEach(category => {

    category.addEventListener("dragstart", function() {
        draggedItem = this;
    });

});

// Allow dropping
dropZones.forEach(zone => {

    zone.addEventListener("dragover", function(event) {
        event.preventDefault();
    });

    zone.addEventListener("drop", function() {

        if (draggedItem != null) {

            // Return previously placed category
            if (this.firstElementChild) {
                document.querySelector(".categories")
                    .appendChild(this.firstElementChild);
            }

            this.innerHTML = "";
            this.appendChild(draggedItem);

            draggedItem = null;
        }

    });

});

// Check answers
function checkAnswers() {

    let correct = 0;

    document.querySelectorAll(".question").forEach(question => {

        let answer = question.dataset.answer;
        let dropped = question.querySelector(".category");

        if (dropped && dropped.id === answer) {
            correct++;
        }

    });

    document.getElementById("result").innerText =
        "You got " + correct + " out of 4 correct!";

}

// Interactive Example for AI Content Generation Prompt Challenge

const promptInput = document.getElementById("student-prompt");
const errorMessage = document.getElementById("prompt-error");
const results = document.getElementById("score-results");

// Update character counter
promptInput.addEventListener("input", function() {
    document.getElementById("character-count").textContent =
        promptInput.value.length;
});

// Evaluate the student's prompt
function evaluatePrompt() {

    const prompt = promptInput.value.trim().toLowerCase();

    errorMessage.textContent = "";
    results.style.display = "none";

    // ERROR HANDLING

    if (prompt === "") {
        errorMessage.textContent = "Please enter a prompt first!";
        return;
    }

    if (prompt.length < 10) {
        errorMessage.textContent = "Your prompt is too short. Add more details!";
        return;
    }

    if (prompt.length > 500) {
        errorMessage.textContent = "Your prompt is too long!";
        return;
    }

    // Scoring categories

    const categories = [
        {
            name: "Subject",
            words: ["city", "building", "skyscraper", "architecture"]
        },
        {
            name: "Details",
            words: ["cars", "trees", "people", "robots", "windows", "roads", "bridges", "lights"]
        },
        {
            name: "Setting",
            words: ["sky", "mountains", "ocean", "clouds", "streets", "background"]
        },
        {
            name: "Lighting and Colors",
            words: ["blue", "red", "purple", "golden", "sunset", "sunrise", "neon", "bright", "dark", "glowing"]
        },
        {
            name: "Atmosphere",
            words: ["futuristic", "peaceful", "mysterious", "magical", "busy", "modern", "beautiful", "realistic"]
        }
    ];

    let totalScore = 0;
    let breakdown = "";

    // Calculate score for each category

    categories.forEach(category => {

        let matches = category.words.filter(word =>
            new RegExp("\\b" + word + "\\b", "i").test(prompt)
        );

        let categoryScore = 0;

        if (matches.length === 1) {
            categoryScore = 1;
        } else if (matches.length >= 2) {
            categoryScore = 2;
        }

        totalScore += categoryScore;

        breakdown += `
            <div class="score-item">
                ${category.name}
                <span>${categoryScore}/2</span>
            </div>
        `;

    });

    // Display score

    document.getElementById("score-number").textContent = totalScore;

    document.getElementById("score-breakdown").innerHTML = breakdown;

    // Feedback based on score

    const feedback = document.getElementById("score-feedback");

    if (totalScore >= 9) {
        feedback.textContent =
            "Excellent! Your prompt is very descriptive!";
    } else if (totalScore >= 7) {
        feedback.textContent =
            "Great job! Your prompt includes plenty of details.";
    } else if (totalScore >= 5) {
        feedback.textContent =
            "Good start! Try adding more visual details.";
    } else {
        feedback.textContent =
            "Your prompt needs improvement. Try describing the environment, objects, and colors.";
    }

    results.style.display = "block";

    // Scroll to results
    results.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


