//чорна/біла тема
const theme = document.getElementById("theme");
const icon = document.getElementById("theme-icon");

let toogleTheme = false;

theme.addEventListener("click", function() {
  document.body.classList.toggle("dark-theme");

  toogleTheme = !toogleTheme;

  icon.style.opacity = "0";

  setTimeout(() => {
      icon.src = toogleTheme ? "./img/moon.png" : "./img/sun.png";
      icon.style.opacity = "1";
  }, 150);
})





//модалки
const firstModal = document.getElementById("firstModal");
const secondModal = document.getElementById("secondModal");
const saveBtn = document.getElementById("saveBtn");
const nameInput = document.getElementById("nameInput");
const username = document.getElementById("username");

const closeFirst = document.getElementById("closeFirst");
const closeSecond = document.getElementById("closeSecond");

window.addEventListener("DOMContentLoaded", function () {
  firstModal.style.display = "flex";
})

saveBtn.addEventListener("click", function () {
  const enteredName = nameInput.value.trim();

  if (enteredName === "") {
    alert("Будь ласка, введіть ім’я");
    return;
  }
  
  username.textContent = enteredName;

  firstModal.style.display = "none";
  secondModal.style.display = "flex";
})

closeFirst.addEventListener("click", function () {
  firstModal.style.display = "none";
})

closeSecond.addEventListener("click", function () {
  secondModal.style.display = "none";
})





//відкривающаюся штука - інтерактив
const btn = document.getElementById("interactiveBtn");
const menu = document.getElementById("interactiveMenu");
const headDiv = document.querySelector(".head_div");

btn.addEventListener("click", function () {
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

const themeBtn = document.getElementById("themeToggle");

theme.addEventListener("click", function() {
    headDiv.classList.toggle("dark-mode");
})





//високосний або не високосний рік
const yearInput = document.getElementById('yearInput');
const checkBtn = document.getElementById('checkBtn');
const resultText = document.getElementById('resultText');

checkBtn.addEventListener('click', function() {
    const year = parseInt(yearInput.value);

    if (!yearInput.value) {
        resultText.innerText = "Введіть рік!";
        return;
    }

    // Формула: ділиться на 4 і не ділиться на 100 або ділиться на 400
    const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);

    if (isLeap) {
        resultText.innerText = "Ви народилися у високосний рік!";
        resultText.style.color = "#039900";
    } else {
        resultText.innerText = "Ви народилися не у високосний рік!";
        resultText.style.color = "#990000";
    }
});

yearInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkBtn.click();
})





// Вгадай число, яке загадав комп’ютер
const input = document.getElementById('guessInput');
const button = document.getElementById('btnGuess');
const result = document.getElementById('resultGuess');

let twNumber;

function generateNumber() {
  twNumber = Math.floor(Math.random() * 10) + 1;
}

generateNumber();

button.onclick = function() {
  const userNum = Number(input.value);

  if (!userNum) {
    result.innerText = "Введіть число від 1 до 10";
    return;
  }

  if (userNum === twNumber) {
    result.innerText = `Вітаю, ви вгадали число! (${twNumber})`;
    result.style.color = "#039900";
  } else {
    result.innerText = `Ви програли, комп’ютер загадав (${twNumber})`;
    result.style.color = "#990000";
  }

  input.value = "";

  generateNumber();
}





//Камінь - ножиці - папір
const rpsRes = document.getElementById("rpsResult");
const rpsUserScoreSpan = document.getElementById("rpsUserScore");
const rpsComputerScoreSpan = document.getElementById("rpsComputerScore");
const rpsResBtn = document.getElementById("rpsResetBtn");

let rpsUserScore = 0;
let rpsComputerScore = 0;
let lastComputerChoice = "";

function playRPS(userChoice) {

  const options = ["rock", "scissors", "paper"];
  const computerChoice = options[Math.floor(Math.random() * 3)];

  lastComputerChoice = computerChoice;

  if (userChoice === computerChoice) {
    rpsRes.textContent = "Нічия!";
  }

  else if (
    (userChoice === "rock" && computerChoice === "scissors") ||
    (userChoice === "scissors" && computerChoice === "paper") ||
    (userChoice === "paper" && computerChoice === "rock")
  ) {

    rpsUserScore++;
    rpsUserScoreSpan.textContent = rpsUserScore;

    rpsRes.textContent = "Ви виграли раунд!";
    rpsRes.style.color = "green";
  }

  else {

    rpsComputerScore++;
    rpsComputerScoreSpan.textContent = rpsComputerScore;

    rpsRes.textContent = "Комп'ютер виграв!";
    rpsRes.style.color = "red";
  }
}

document.querySelectorAll(".game_container--choices--img").forEach(img => {
  img.addEventListener("click", () => {
    const choice = img.dataset.choice;
    playRPS(choice);
  });
});

rpsResBtn.onclick = function () {
  if (lastComputerChoice === "") {
    rpsRes.textContent = "Спочатку зробіть хід";
  }

  else {
    rpsRes.textContent = "Комп'ютер обрав: " + lastComputerChoice;
  }
}





//калькулятор
const calculate = (a, b, operation) => operation(a, b);

const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;

const divide = (a, b) => {
    if (b === 0) return "Не можна ділити на 0";
    return a / b;
};

let currentOperation;

document.querySelectorAll(".calculator_container--content--btn").forEach(button => {
    button.addEventListener("click", () => {
        const op = button.dataset.op;

        if (op === "add") currentOperation = add;
        if (op === "subtract") currentOperation = subtract;
        if (op === "multiply") currentOperation = multiply;
        if (op === "divide") currentOperation = divide;
    });
});

document.getElementById("equals").addEventListener("click", () => {
    const a = Number(document.getElementById("num1").value);
    const b = Number(document.getElementById("num2").value);

    if (!currentOperation) return;

    const result = calculate(a, b, currentOperation);
    document.getElementById("result").value = result;
})





//Калькулятор часу
const inputt = document.querySelector(".time_container--input");
const button1 = document.querySelector(".time_container--btn");
const text = document.querySelector(".time_container--text");

button1.addEventListener("click", function () {
    let minutes = Number(inputt.value);

    if (minutes < 0 || inputt.value === "") {
        text.textContent = "Введіть число";
    } else {
        let days = Math.floor(minutes / 1440);
        let hours = Math.floor((minutes % 1440) / 60);
        let mins = minutes % 60;
        let seconds = 0;

        text.textContent = days + " дн. " + hours + ":" + mins + ":" + seconds;
    }
})





// Google динозавр
const gameContainer = document.querySelector('.game-container');
const dino = document.getElementById('dino');
const scoreEl = document.getElementById('score');
const jumpCountEl = document.getElementById('jump-count');
const message = document.getElementById('message');
const background = document.querySelector('.background');

let score = 0;
let gameSpeed = 5;
let gameStarted = false;
let isJumping = false;
let lastCactusTime = 0;
let cactusList = [];
let bgPosition = 0;
let jumpsOverCactus = 0;
let runAnimation; // анімація ніг
let frame = 0;

// Стрибок
function jump() {
    if (isJumping) return;
    isJumping = true;
    dino.classList.add('jump');
    setTimeout(() => {
        dino.classList.remove('jump');
        isJumping = false;
    }, 500);
}

// Анімація бігу
function startRunAnimation(){
    runAnimation = setInterval(() => {
        frame++;
        if(frame % 2 === 0){
            dino.src = "./img/dino5.webp";
        } else {
            dino.src = "./img/dino7.webp";
        }
    },100);
}

// Зупинка анімації
function stopRunAnimation(){
    clearInterval(runAnimation);
    dino.src = "./img/dino5.webp";
}

// Створення кактуса
function createCactus(){
    const cactus = document.createElement('img');
    cactus.src = './img/cactus2.png';
    cactus.classList.add('cactus-img');
    cactus.style.left = '800px';
    gameContainer.appendChild(cactus);
    cactusList.push(cactus);
}

// Головний цикл
function gameLoop(timestamp){
    if(!gameStarted) return;
    bgPosition -= gameSpeed / 2;

    if(bgPosition <= -800) bgPosition = 0;
    background.style.backgroundPosition = `${bgPosition}px bottom`;

    cactusList.forEach((cactus,index)=>{
        let pos = parseFloat(cactus.style.left);
        pos -= gameSpeed;
        cactus.style.left = pos + "px";
        const dinoBottom = parseInt(window.getComputedStyle(dino).bottom);

        // колізія
        if(pos < 90 && pos > 40 && dinoBottom < 50){
            return gameOver();
        }

        // перескок
        if(pos + 30 < 50){
            jumpsOverCactus++;
            jumpCountEl.textContent = `Jumps: ${jumpsOverCactus}`;
            cactus.remove();
            cactusList.splice(index,1);
        }
    });

    // генерація кактуса
    if(!lastCactusTime || timestamp - lastCactusTime > Math.random()*2000+1000){
        createCactus();
        lastCactusTime = timestamp;
    }
    score += 0.1;
    scoreEl.textContent = Math.floor(score);
    if(Math.floor(score)%100 === 0 && gameSpeed < 15){
        gameSpeed += 0.002;
    }
    requestAnimationFrame(gameLoop);
}

// старт гри
function startGame(){
    if(gameStarted) return;
    gameStarted = true;
    score = 0;
    gameSpeed = 5;
    jumpsOverCactus = 0;
    scoreEl.textContent = score;
    jumpCountEl.textContent = `Jumps: ${jumpsOverCactus}`;
    message.classList.add('hidden');
    cactusList.forEach(c=>c.remove());
    cactusList = [];
    lastCactusTime = 0;
    startRunAnimation(); // запуск бігу
    requestAnimationFrame(gameLoop);
}

// game over
function gameOver(){
    gameStarted = false;
    message.classList.remove('hidden');
    stopRunAnimation(); // стоп ніг
}

// клавіша
document.addEventListener("keydown",(e)=>{
    if(e.code === "Space"){
        if(!gameStarted){
            startGame();
        }
        jump();
    }
});





//Футбол






//Введіть 3 числа
