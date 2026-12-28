
// ======================================
// LISNAWATI SURPRISE GAME
// ======================================

// Your original online book
const BOOK_URL = "https://heyzine.com/flip-book/f753abfceb.html";


// FIVE QUESTIONS

const questions = [

    {
        title: "A Little Kindness",

        text: "What can make an ordinary day feel a little brighter?",

        answers: [
            "A kind message at the right time",
            "A clock that runs faster",
            "A rainy sock"
        ],

        correct: 0,

        sweet: "Exactly! A few thoughtful words can mean so much. ♡"
    },

    {
        title: "A Tiny Wish",

        text: "If you could keep one little thing from a lovely day, what would it be?",

        answers: [
            "The receipt from a shop",
            "A happy memory to look back on",
            "An empty paper cup"
        ],

        correct: 1,

        sweet: "A beautiful memory is always worth keeping. ♡"
    },

    {
        title: "A Warm Feeling",

        text: "What is a lovely way to show someone you care?",

        answers: [
            "Remembering the little things",
            "Forgetting every conversation",
            "Hiding all the snacks"
        ],

        correct: 0,

        sweet: "The little things can mean the most. Here's your heart! ♡"
    },

    {
        title: "A Sweet Surprise",

        text: "What makes a gift feel extra special?",

        answers: [
            "How heavy the box is",
            "The thought and care behind it",
            "How many layers of tape it has"
        ],

        correct: 1,

        sweet: "It's the thought that makes it special. One more heart! ♡"
    },

    {
        title: "The Final Heart",

        text: "What should you do when a little surprise is made just for you?",

        answers: [
            "Enjoy the moment and smile",
            "Put it in the laundry",
            "Ask the box for directions"
        ],

        correct: 0,

        sweet: "You found all five hearts. Your surprise is ready! ♡"
    }

];


// GAME VARIABLES

const screens = [
    "welcome-screen",
    "game-screen",
    "gift-screen",
    "reveal-screen"
];

let current = 0;
let hearts = 0;
let giftStarted = false;


// CHANGE SCREEN

function showScreen(id) {

    screens.forEach(screenId => {

        document
            .getElementById(screenId)
            .classList.toggle("active", screenId === id);

    });

}


// DISPLAY QUESTION

function renderQuestion() {

    const q = questions[current];

    document.getElementById("progress-label").textContent =
        `${current + 1} of ${questions.length}`;

    document.getElementById("progress-fill").style.width =
        `${(current / questions.length) * 100}%`;

    document.getElementById("heart-count").textContent =
        "♥ ".repeat(hearts) +
        "♡ ".repeat(questions.length - hearts);

    document.getElementById("heart-count").setAttribute(
        "aria-label",
        `${hearts} of ${questions.length} hearts collected`
    );

    document.getElementById("question-title").textContent = q.title;

    document.getElementById("question-text").textContent = q.text;

    document.getElementById("feedback").textContent = "";

    document.getElementById("next-btn").hidden = true;


    const answers = document.getElementById("answers");

    answers.innerHTML = "";


    q.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";

        button.type = "button";

        button.textContent = answer;

        button.addEventListener("click", () => {

            chooseAnswer(index, button);

        });

        answers.appendChild(button);

    });

}


// CHECK ANSWER

function chooseAnswer(index, selectedButton) {

    const q = questions[current];

    const buttons = [
        ...document.querySelectorAll(".answer-btn")
    ];


    // CORRECT ANSWER

    if (index === q.correct) {

        // Prevent collecting two hearts from one question.

        buttons.forEach(button => {
            button.disabled = true;
        });

        hearts++;

        selectedButton.classList.add("correct");

        document.getElementById("feedback").textContent =
            q.sweet;


        // Update hearts

        document.getElementById("heart-count").textContent =
            "♥ ".repeat(hearts) +
            "♡ ".repeat(questions.length - hearts);


        // Update progress

        document.getElementById("progress-fill").style.width =
            `${(hearts / questions.length) * 100}%`;


        // Show next button

        document.getElementById("next-btn").hidden = false;

    }


    // WRONG ANSWER

    else {

        selectedButton.classList.add("wrong");

        selectedButton.disabled = true;

        document.getElementById("feedback").textContent =
            "Almost! Try another answer. You can do it. ♡";

    }

}


// OPEN GIFT ANIMATION

function openGift() {

    if (giftStarted) return;

    giftStarted = true;

    const gift = document.getElementById("gift-box");

    gift.classList.add("opening");

    document.getElementById("open-gift-btn").disabled = true;

    gift.disabled = true;


    // Wait until animation finishes

    window.setTimeout(() => {

        showScreen("reveal-screen");

    }, 1250);

}


// START GAME

document.getElementById("start-btn").addEventListener("click", () => {

    current = 0;

    hearts = 0;

    giftStarted = false;

    document.getElementById("gift-box").classList.remove("opening");

    document.getElementById("gift-box").disabled = false;

    document.getElementById("open-gift-btn").disabled = false;

    renderQuestion();

    showScreen("game-screen");

});


// NEXT QUESTION

document.getElementById("next-btn").addEventListener("click", () => {

    current++;

    if (current < questions.length) {

        renderQuestion();

    } else {

        showScreen("gift-screen");

    }

});


// GIFT BUTTONS

document.getElementById("open-gift-btn").addEventListener(
    "click",
    openGift
);

document.getElementById("gift-box").addEventListener(
    "click",
    openGift
);


// OPEN ONLINE BOOK

document.getElementById("open-book-btn").addEventListener("click", () => {

    window.open(
        BOOK_URL,
        "_blank",
        "noopener,noreferrer"
    );

});


// FLOATING HEART ANIMATION

const heartLayer = document.querySelector(".floating-hearts");

function addHeart() {

    const heart = document.createElement("span");

    heart.className = "float-heart";

    heart.textContent = Math.random() > 0.5 ? "♡" : "♥";

    heart.style.left = `${Math.random() * 100}%`;

    heart.style.fontSize = `${12 + Math.random() * 13}px`;

    heart.style.animationDuration = `${9 + Math.random() * 8}s`;

    heartLayer.appendChild(heart);

    window.setTimeout(() => {

        heart.remove();

    }, 18000);

}

window.setInterval(addHeart, 1300);
