const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");

canvas.width = 600;
canvas.height = 600;

const gridSize = 30;
const tileCount = canvas.width / gridSize;

const scoreElement =
document.querySelector("#score");

const highScoreElement =
document.querySelector("#highScore");

const speedElement =
document.querySelector("#speed");

let snake = [
    {x:10,y:10}
];

let food = generateFood();

let score = 0;

let highScore =
localStorage.getItem("pastelSnakeHighScore")
|| 0;

highScoreElement.innerText =
highScore;

let dx = 1;
let dy = 0;

let speed = 150;

let gameLoop;
let paused = false;

startGame();

function startGame(){

    clearInterval(gameLoop);

    gameLoop = setInterval(
        update,
        speed
    );
}

function generateFood(){

    return{
        x:Math.floor(
            Math.random()*tileCount
        ),
        y:Math.floor(
            Math.random()*tileCount
        )
    };
}

function drawGrid(){

    ctx.strokeStyle =
    "#f3f4f6";

    for(
        let i=0;
        i<=canvas.width;
        i+=gridSize
    ){

        ctx.beginPath();
        ctx.moveTo(i,0);
        ctx.lineTo(i,canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0,i);
        ctx.lineTo(canvas.width,i);
        ctx.stroke();
    }
}

function drawSnake(){

    snake.forEach(
        (segment,index)=>{

        const x =
        segment.x * gridSize;

        const y =
        segment.y * gridSize;

        if(index===0){

            ctx.fillStyle =
            "#86efac";

        }else{

            ctx.fillStyle =
            "#bbf7d0";
        }

        ctx.beginPath();

        ctx.roundRect(
            x+2,
            y+2,
            gridSize-4,
            gridSize-4,
            10
        );

        ctx.fill();
    });
}

function drawFood(){

    ctx.fillStyle =
    "#fb7185";

    ctx.beginPath();

    ctx.arc(
        food.x * gridSize + 15,
        food.y * gridSize + 15,
        10,
        0,
        Math.PI * 2
    );

    ctx.fill();
}

function update(){

    if(paused) return;

    moveSnake();

    draw();
}

function moveSnake(){

    const head = {

        x:snake[0].x + dx,
        y:snake[0].y + dy

    };

    if(
        head.x < 0 ||
        head.y < 0 ||
        head.x >= tileCount ||
        head.y >= tileCount
    ){

        gameOver();

        return;
    }

    for(
        let i=1;
        i<snake.length;
        i++
    ){

        if(
            head.x === snake[i].x &&
            head.y === snake[i].y
        ){

            gameOver();
            return;
        }
    }

    snake.unshift(head);

    if(
        head.x === food.x &&
        head.y === food.y
    ){

        score++;

        scoreElement.innerText =
        score;

        if(score > highScore){

            highScore = score;

            localStorage.setItem(
                "pastelSnakeHighScore",
                highScore
            );

            highScoreElement.innerText =
            highScore;
        }

        if(score % 5 === 0){

            speed =
            Math.max(70,speed-10);

            speedElement.innerText =
            `${Math.round(
                150/speed
            )}x`;

            startGame();
        }

        food =
        generateFood();

    }else{

        snake.pop();
    }
}

function draw(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    drawGrid();

    drawFood();

    drawSnake();
}

function gameOver(){

    clearInterval(gameLoop);

    setTimeout(()=>{

        alert(
            `Game Over\nScore: ${score}`
        );

    },100);
}

document.addEventListener(
    "keydown",
    e=>{

    if(
        e.key==="ArrowUp" &&
        dy!==1
    ){
        dx=0;
        dy=-1;
    }

    if(
        e.key==="ArrowDown" &&
        dy!==-1
    ){
        dx=0;
        dy=1;
    }

    if(
        e.key==="ArrowLeft" &&
        dx!==1
    ){
        dx=-1;
        dy=0;
    }

    if(
        e.key==="ArrowRight" &&
        dx!==-1
    ){
        dx=1;
        dy=0;
    }

    if(e.code==="Space"){
        paused=!paused;
    }
});

document
.querySelector("#restart")
.addEventListener(
"click",
()=>{

    location.reload();

});

document
.querySelector("#pause")
.addEventListener(
"click",
()=>{

    paused=!paused;

});