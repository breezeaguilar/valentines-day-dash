// Global variables here
let gameover = false;
let score = 0
let scoreThreshold = 5
let win;
let car;
const boundingColor = {r: 255, g: 255, b: 255}

let player = {
    speed: 5
};

const objects = {
    cars: [],
    hearts: [],
    donkeys: [],
    ladders: []
};

objects.cars.length = 0;
objects.hearts.length = 0;
objects.donkeys.length = 0;
objects.ladders.length = 0;

const MAX_OBJECTS = {
    cars: 3,
    hearts: 2,
    donkeys: 1,
    ladders: 1
};

const gameArea = document.querySelector(".gameArea"); 
const startScreen = document.getElementById("startScreen");
const winScreen = document.getElementById("winScreen");
const loseScreen = document.getElementById("loseScreen");
const scoreElement = document.getElementById('score-container');
scoreElement.textContent = score;

document.addEventListener("keydown", keyDown);
document.addEventListener("keyup", keyUp);
loseScreen.addEventListener("click", startGame);
winScreen.addEventListener("click", startGame);

function keyDown(e) {
    if (e.key === "ArrowUp") {
        keys.ArrowUp = true;
        document.querySelector(".up-btn").classList.add("pressed");
    }

    if (e.key === "ArrowDown") {
        keys.ArrowDown = true;
        document.querySelector(".down-btn").classList.add("pressed");
    }
}

function keyUp(e) {
    if (e.key === "ArrowUp") {
        keys.ArrowUp = false;
        document.querySelector(".up-btn").classList.remove("pressed");
    }

    if (e.key === "ArrowDown") {
        keys.ArrowDown = false;
        document.querySelector(".down-btn").classList.remove("pressed");
    }
}

// NOTES:
// Car can't touch the color white

startScreen.addEventListener("click", startGame); // Start game on click (splash click to start game)
loseScreen.addEventListener("click", startGame);
winScreen.addEventListener("click", startGame);

let keys = {
    ArrowUp: false,
    ArrowDown: false
};

window.onload = function() {
    // Show start screen
    loseScreen.classList.add("hide")
    winScreen.classList.add("hide")
}

function gamePlay() {
    // do overall gameplay here
    // car = document.querySelector(".car");
    // let road = gameArea.getBoundingClientRect();

    // car.style.top = `${player.y}px`;
    // car.style.left = `${player.x}px`;

    if (!player.start) return;

    if (keys.ArrowUp) {
        player.y -= player.speed;
    }
    if (keys.ArrowDown) {
        player.y += player.speed;
    }
    
    if (Math.random() < 0.02) { // spawn chance per frame
        trySpawn();
    }

    updateObjects(objects.cars, () => {
        win = false;
        endGame();
    });

    updateObjects(objects.donkeys, () => {
        win = false;
        endGame();
    });

    updateObjects(objects.ladders, () => {
        win = false;
        endGame();
    });

    updateObjects(objects.hearts, (_, index) => {
        score++;
        scoreElement.textContent = score;
        objects.hearts[index].remove();
        objects.hearts.splice(index, 1);

        if (score >= scoreThreshold) {
            win = true;
            endGame();
        }
    });

    car.style.top = player.y + "px";
    car.style.left = player.x + "px";

    window.requestAnimationFrame(gamePlay);
}

function startGame() {
    // Start game here
    loseScreen.classList.add("hide")
    winScreen.classList.add("hide")

    startScreen.classList.add("hide");
    gameArea.innerHTML = "";

    player.start = true;
    player.score = 0;

    car = document.createElement("div");
    car.classList.add("car");
    gameArea.appendChild(car);

    player.x = car.offsetLeft;
    player.y = car.offsetTop;

    window.requestAnimationFrame(gamePlay);
}

function endGame() {
    // End game here
    player.start = false;
    if (win) {
        winScreen.classList.remove("hide");
    }
    if (!win) {
        loseScreen.classList.remove("hide");
    }
}

function up() {
    player.y -= player.speed;
}

function down() {
    player.y += player.speed;
}

function isCollide(car, object) {
    const carRect = car.getBoundingClientRect();
    const objectRect = object.getBoundingClientRect();

    return !(
        carRect.bottom < objectRect.top ||
        carRect.top > objectRect.bottom ||
        carRect.right < objectRect.left ||
        carRect.left > objectRect.right
    );
}

function updateObjects(list, onCollide) {
    for (let i = list.length - 1; i >= 0; i--) {
        const obj = list[i];
        obj.x -= player.speed;
        obj.style.left = obj.x + "px";

        if (isCollide(car, obj)) {
            onCollide(obj, i);
        }

        if (obj.x < -60) {
            obj.remove();
            list.splice(i, 1);
        }
    }
}

function spawnObject(className, list) {
    const el = document.createElement("div");
    el.classList.add(className);

    el.x = gameArea.offsetWidth;
    el.y = Math.floor(Math.random() * 350);

    el.style.left = el.x + "px";
    el.style.top = el.y + "px";

    gameArea.appendChild(el);
    list.push(el);
}

function trySpawn() {
    const roll = Math.random();

    if (roll < 0.45 && objects.cars.length < MAX_OBJECTS.cars) {
        spawnObject(`enemyCar${Math.floor(Math.random()*3)+1}`, objects.cars);
    } 
    else if (roll < 0.75 && objects.hearts.length < MAX_OBJECTS.hearts) {
        spawnObject("heart", objects.hearts);
    } 
    else if (roll < 0.9 && objects.donkeys.length < MAX_OBJECTS.donkeys) {
        spawnObject("donkey", objects.donkeys);
    } 
    else if (objects.ladders.length < MAX_OBJECTS.ladders) {
        spawnObject("ladder", objects.ladders);
    }
}
