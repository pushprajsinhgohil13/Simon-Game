let gameseq = [];
let userseq = [];

let btnbuttons = ["yellow", "red", "blue", "green"];

let started = false;
let level = 0;
let highestScore = 0; // NEW

let h2 = document.querySelector("h2");

// Start game
document.addEventListener("keypress", function () {
    if (!started) {
        console.log("Game Started");
        started = true;
        levelup();
    }
});

// Game button flash
function gameflash(btn) {
    btn.classList.add("flash");

    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

// User button flash
function userflash(btn) {
    btn.classList.add("userflash");

    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

// Next level
function levelup() {
    userseq = [];
    level++;
    h2.innerText = `Level ${level}`;

    let random = Math.floor(Math.random() * 4);
    let randomcolor = btnbuttons[random];

    let randombtn = document.querySelector(`.${randomcolor}`);

    gameseq.push(randomcolor);

    console.log("Game Sequence:", gameseq);

    gameflash(randombtn);
}

// Button click
function btnpress() {
    let btn = this;

    userflash(btn);

    let userColor = btn.getAttribute("id");
    userseq.push(userColor);

    console.log("User Sequence:", userseq);

    checkAns(userseq.length - 1);
}

// Add click events
let allbtns = document.querySelectorAll(".btn");

for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}

// Check answer
function checkAns(idx) {
    if (userseq[idx] === gameseq[idx]) {
        console.log("Correct");

        if (userseq.length === gameseq.length) {
            setTimeout(levelup, 1000);
        }
    } else {

        // NEW: Update Highest Score
        if (level > highestScore) {
            highestScore = level;
        }

        h2.innerHTML = `
        Game Over! Your Score: <b>${level}</b><br>
        Highest Score: <b>${highestScore}</b><br>
        Press any key to restart.
        `;

        document.querySelector("body").style.backgroundColor = "red";

        setTimeout(function () {
            document.querySelector("body").style.backgroundColor = "white";
        }, 200);

        reset();
    }
}

// Reset game
function reset() {
    started = false;
    level = 0;
    gameseq = [];
    userseq = [];
}