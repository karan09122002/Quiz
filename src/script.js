let quizData = [];
const answerElm = document.querySelectorAll(".answer");
const [questionElm, option_1, option_2, option_3, option_4] = document.querySelectorAll("#question,#option_1,#option_2,#option_3,#option_4");
const submitBtn = document.querySelector("#submit");
let currentQuiz = 0;
let score = 0;
const quiz = document.body;


const loadDataAndQuiz = async () => {
    try {
        const response = await fetch('./quiz.json');
        quizData = await response.json();
        loadQuiz();
    }
    catch (error) {
        console.log("Error Fetching quiz data from Json ", error);
    }
};


const loadQuiz = () => {
    if (quizData.length === 0) return 0;

    const { question, options } = quizData[currentQuiz];
    questionElm.innerText = `${currentQuiz + 1}:  ${question}`;
    options.forEach((curOption, index) => window[`option_${index + 1}`].innerText = curOption);
};


loadDataAndQuiz();
const getSeletedOption = () => {
    let ans_index;
    answerElm.forEach((curOption, index) => {
        if (curOption.checked) {
            ans_index = index;
        }
    });
    return ans_index;
}; // The closing brace for getSeletedOption function

const deselectedAnswer = () => {
    return answerElm.forEach((curEle) => curEle.checked = false);
};

submitBtn.addEventListener('click', () => {
    const selectedOptionIndex = getSeletedOption();
    if (selectedOptionIndex === quizData[currentQuiz].correct) {
        score++;
    }
    currentQuiz++;
    if (currentQuiz < quizData.length) {
        deselectedAnswer();
        loadQuiz();
    }
    else {
        quiz.innerHTML = `
        <div class="result w-[100%] h-auto p-9 bg-white border rounded-xl shadow-sm shadow-gray-950 flex flex-col gap-8 items-center">
        <h2 class=" text-5xl">🏆 Your Score : ${score}/${quizData.length} Correct Answer </h2>
        <p class="text-3xl">Congratulations on completing the quiz! 🎉</p>
        <button class="reload-button text-3xl" onclick="location.reload()">Play Again 🔄</button>
            </div>
        `;
    }
});



// const answerElm = document.querySelectorAll(".answer");
// const [questionElm, option_1, option_2, option_3, option_4] = document.querySelectorAll("#question,#option_1,#option_2,#option_3,#option_4");
// const submitBtn = document.querySelector("#submit");
// let currentQuiz = 0;
// let score = 0;
// const quiz = document.body;

// let quizData = []; // This will hold the data from the JSON file

// // Use an asynchronous function to fetch the data
// const loadDataAndQuiz = async () => {
//     try {
//         const response = await fetch('./quiz.json');
//         quizData = await response.json();
//         loadQuiz();
//     } catch (error) {
//         console.error("Error fetching quiz data:", error);
//     }
// };

// const loadQuiz = () => {
//     // Make sure quizData is loaded before using it
//     if (quizData.length === 0) return;

//     const { question, options } = quizData[currentQuiz];
//     questionElm.innerText = `${currentQuiz + 1}:  ${question}`;
//     options.forEach((curOption, index) => window[`option_${index + 1}`].innerText = curOption);
// };

// // Initial call to load data and then the first quiz question
// loadDataAndQuiz();

// const deselectedAnswer = () => {
//     answerElm.forEach((curEle) => (curEle.checked = false));
// };

// const getSeletedOption = () => {
//     let ans_index;
//     answerElm.forEach((curOption, index) => {
//         if (curOption.checked) {
//             ans_index = index;
//         }
//     });
//     return ans_index;
// };

// submitBtn.addEventListener('click', () => {
//     const selectedOptionIndex = getSeletedOption();
//     if (selectedOptionIndex === quizData[currentQuiz].correct) {
//         score++;
//     }
//     currentQuiz++;
//     if (currentQuiz < quizData.length) {
//         deselectedAnswer();
//         loadQuiz();
//     } else {
//         quiz.innerHTML = `
//         <div class="result w-[100%] h-auto p-9 bg-white border rounded-xl shadow-sm shadow-gray-950 flex flex-col gap-8 items-center">
//             <h2 class="text-5xl">🏆 Your Score : ${score}/${quizData.length} Correct Answer </h2>
//             <p class="text-3xl">Congratulations on completing the quiz! 🎉</p>
//             <button class="reload-button text-3xl" onclick="location.reload()">Play Again 🔄</button>
//         </div>
//         `;
//     }
// });