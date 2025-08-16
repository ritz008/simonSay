let gameSeq = [];
let userSeq = [];

let level = 0;
let started = false;

document.addEventListener("keydown", function () {
    if (started == false) {
        console.log("game started");
        started = true;
        levelUp();
    }
});


let h2 = document.querySelector("h2");

let btns = ["red", "yellow", "green", "blue"];

function flashbtn(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userflash(btn) {

    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);

}

function levelUp() {
    userSeq = [];
    level++;
    h2.innerText = `Level ${level}`;
    let randomIdx = Math.floor(Math.random() * 4);
    let randomcColor = btns[randomIdx];
    let randomBtn = document.querySelector(`.${randomcColor}`);
    // console.log(randomIdx);
    // console.log(randomcColor);
    // console.log(randomBtn);
    flashbtn(randomBtn);

    gameSeq.push(randomcColor);
    console.log(gameSeq);
}

function checkAns(idx) {
    // console.log("Curr level: ", level);

    if (userSeq[idx] == gameSeq[idx]) {
        if (userSeq.length == gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        h2.innerHTML = `Game Over! Yourscore was <b>${level-1}</b><br>Press any key to start`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(() => {
            document.querySelector("body").style.backgroundColor = "white";
        }, 150);
        console.log("Heading Changed");
        resetGame();
    }

}

function btnPress() {
    let btn = this;
    if (started == true) {
        userflash(btn);
        userColor = btn.getAttribute("id");
        userSeq.push(userColor);
        console.log("UserSeq: ", userSeq);
        checkAns(userSeq.length - 1);
    }
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function resetGame() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

