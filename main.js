canvas = document.getElementById("myCanvas");
ctx = canvas.getContext("2d");

robot_width = 100;
robot_height = 90;

robot_image = "robot.png";

robot_x = 10;
robot_y = 10;

gold_x = Math.random() * (canvas.width - 40);
gold_y = Math.random() * (canvas.height - 40);
gold_size = 40;


score = 0;

function add() {
    robot_imgTag = new Image();
    robot_imgTag.onload = uploadrobot;
    robot_imgTag.src = robot_image;
}

function uploadrobot() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(robot_imgTag, robot_x, robot_y, robot_width, robot_height);

    ctx.fillStyle = "gold";
    ctx.fillRect(gold_x, gold_y, gold_size, gold_size);


    ctx.fillStyle = "black";
    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 10, 30);

    
    
    checkCollision();
}

function checkCollision() {
    if (robot_x < gold_x + gold_size &&
        robot_x + robot_width > gold_x &&
        robot_y < gold_y + gold_size &&
        robot_y + robot_height > gold_y) {
        score++;
        gold_x = Math.random() * (canvas.width - 40);
        gold_y = Math.random() * (canvas.height - 40);
        uploadrobot();
    }
}

window.addEventListener("keydown", my_keydown);

function my_keydown(e) {
    keyPressed = e.keyCode;
    if (keyPressed == '38') { up(); }
    if (keyPressed == '40') { down(); }
    if (keyPressed == '37') { left(); }
    if (keyPressed == '39') { right(); }
}

function up() {
    if (robot_y >= 0) {
        robot_y = robot_y - 10;
        uploadrobot();
    }
}

function down() {
    if (robot_y <= 510) {
        robot_y = robot_y + 10;
        uploadrobot();
    }
}

function left() {
    if (robot_x >= 0) {
        robot_x = robot_x - 10;
        uploadrobot();
    }
}

function right() {
    if (robot_x <= 700) {
        robot_x = robot_x + 10;
        uploadrobot();
    }
}

function clearArea() {
    robot_x = 10;
    robot_y = 10;
    score = 0;
    uploadrobot();
}

add();
