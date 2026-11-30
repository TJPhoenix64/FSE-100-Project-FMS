var baseX = 300;
var baseY = 250;
var baseChoice;
var baseStartAngle;
var baseStopAngle;
var size;
var number;
var difficulty = 30;
var points = 0;
var score = 0;
var highScore = 0;

let optionShapes = [];
let selectedShape = null;
let gameState = "instructions";
let shapeColors = [
  "#f0dbdb",
  "#f5e1c8",
  "#e2d8f0",
  "#f4d3c2",
  "#d4e8dd",
  "#f2e8cf",
  "#e1eccf",
];

let success = false;
let dragOffSetX = 0;
let dragOffSetY = 0;

let newShape, home, newGame, endGame;
let sound1, sound2;
let audioUnlocked = false;
let backroundColor;

function makeButton(label) {
  let b = createButton(label);
  b.parent("game");
  return b;
}

function setup() {
  backroundColor = color("#c9d8ee");

  let cnv = createCanvas(windowWidth, windowHeight);
  cnv.parent("game");
  background(backroundColor);
  noLoop();
  angleMode(DEGREES);
  rectMode(CENTER);
  stroke(0);
  strokeWeight(1);

  sound1 = new Audio("sounds/successful.mp3");
  sound1.onerror = function () {
    console.error("Could not find or load: success.mp3");
  };

  sound2 = new Audio("sounds/error.mp3");
  sound2.onerror = function () {
    console.error("Could not find or load: error.mp3");
  };

  newShape = makeButton("New Shape");
  newShape.position(20, 20);
  newShape.mousePressed(newRound);
  newShape.hide();

  home = makeButton("Homescreen");
  home.position(windowWidth - 120, 20);
  home.mousePressed(function () {
    window.location.href = "../index.html";
    gameState = "instructions";
  });

  newGame = makeButton("New Game");
  newGame.position(windowWidth / 2 - 40, windowHeight - 70);
  newGame.mousePressed(function () {
    audioUnlocked = true;
    gameState = "playing";
    newGame.hide();
    endGame.show();
    newShape.show();
    points = 0;
    newRound();
  });

  endGame = makeButton("End Game");
  endGame.position(windowWidth / 2 - 40, windowHeight - 70);
  endGame.mousePressed(function () {
    score = points;
    updateHighScore();
    gameState = "endScreen";
    endGame.hide();
    newShape.hide();
    newGame.show();
    redraw();
  });
  endGame.hide();

  newRound();
}

function mousePressed() {
  if (!audioUnlocked && gameState === "playing") {
    audioUnlocked = true;
    sound1
      .play()
      .then(() => {
        sound1.pause();
        sound1.currentTime = 0;
      })
      .catch(() => {});
    sound2
      .play()
      .then(() => {
        sound2.pause();
        sound2.currentTime = 0;
      })
      .catch(() => {});
  }

  if (gameState !== "playing") return;
  for (let i = optionShapes.length - 1; i >= 0; i--) {
    let shape = optionShapes[i];
    if (isMouseOverShape(shape)) {
      selectedShape = shape;
      dragOffSetX = shape.x - mouseX;
      dragOffSetY = shape.y - mouseY;
      break;
    }
  }
}

function newRound() {
  generateBaseShape();
  generateShape();
  generateDistractors(points);
  optionShapes = shuffle(optionShapes);
  redraw();
}

function generateBaseShape() {
  size = random(125, 250);
  number = random(100, 200);

  baseChoice = floor(random(5));
  baseStartAngle = random(0, 360);
  baseStopAngle = baseStartAngle + random(90, 180);
}

function generateShape() {
  optionShapes = [];
  for (let i = 0; i < 5; i++) {
    let sAngle = random(0, 360);
    let eAngle = sAngle + random(90, 180);

    if (i === 4 && baseChoice === 4) {
      sAngle = baseStartAngle;
      eAngle = baseStopAngle;
    }

    optionShapes.push({
      x: random(windowWidth * 0.4, windowWidth - 150),
      y: random(120, windowHeight - 150),
      choice: i,
      startAngle: sAngle,
      stopAngle: eAngle,
      color: random(shapeColors),
      shapeSize: size,
    });
  }
}

function drawSpecificShape(x, y, choice, size, startAngle, stopAngle) {
  if (choice === 0) {
    square(x, y, size);
  } else if (choice === 1) {
    circle(x, y, size);
  } else if (choice === 2) {
    rect(x, y, size, size + 50);
  } else if (choice === 3) {
    let x1 = x;
    let y1 = y - size / 2;
    let x2 = x + size / 3;
    let y2 = y + size / 2;
    let x3 = x - size / 3;
    let y3 = y + size / 2;
    triangle(x1, y1, x2, y2, x3, y3);
  } else if (choice === 4) {
    arc(x, y, size, size + 50, startAngle, stopAngle, PIE);
  }
}

function generateDistractors(val) {
  let maxDistractors = min(val, 15);
  for (let i = 0; i < maxDistractors; i++) {
    let sAngle = random(0, 360);
    let eAngle = sAngle + random(90, 180);

    let distractorChoice = floor(random(5));
    while (distractorChoice == baseChoice) {
      distractorChoice = floor(random(5));
    }

    optionShapes.push({
      x: random(windowWidth * 0.4, windowWidth - 150),
      y: random(120, windowHeight - 150),
      choice: distractorChoice,
      startAngle: sAngle,
      stopAngle: eAngle,
      shapeSize: random(90, 240),
      color: random(shapeColors),
    });
  }
}

function isMouseOverShape(shape) {
  let s = shape.shapeSize;
  let x = shape.x;
  let y = shape.y;
  if (shape.choice === 0) {
    return abs(mouseX - x) <= s / 2 && abs(mouseY - y) <= s / 2;
  } else if (shape.choice === 1) {
    return dist(mouseX, mouseY, x, y) <= s / 2;
  } else if (shape.choice === 2) {
    return abs(mouseX - x) <= s / 2 && abs(mouseY - y) <= (s + 50) / 2;
  } else if (shape.choice === 3) {
    let x1 = x,
      y1 = y - s / 2;
    let x2 = x + s / 3,
      y2 = y + s / 2;
    let x3 = x - s / 3,
      y3 = y + s / 2;
    return pointInTriangle(mouseX, mouseY, x1, y1, x2, y2, x3, y3);
  } else if (shape.choice === 4) {
    let rx = s / 2;
    let ry = (s + 50) / 2;
    let dx = mouseX - x;
    let dy = mouseY - y;
    if ((dx * dx) / (rx * rx) + (dy * dy) / (ry * ry) > 1) {
      return false;
    }
    let mouseAngle = (atan2(dy, dx) + 360) % 360;
    let start = ((shape.startAngle % 360) + 360) % 360;
    let stop = ((shape.stopAngle % 360) + 360) % 360;
    if (start < stop) {
      return mouseAngle >= start && mouseAngle <= stop;
    } else {
      return mouseAngle >= start || mouseAngle <= stop;
    }
  }
  return false;
}

function pointInTriangle(px, py, x1, y1, x2, y2, x3, y3) {
  let areaOrig = abs((x2 - x1) * (y3 - y1) - (x3 - x1) * (y2 - y1));
  let area1 = abs((x1 - px) * (y2 - py) - (x2 - px) * (y1 - py));
  let area2 = abs((x2 - px) * (y3 - py) - (x3 - px) * (y2 - py));
  let area3 = abs((x3 - px) * (y1 - py) - (x1 - px) * (y3 - py));
  return abs(area1 + area2 + area3 - areaOrig) < 0.1;
}

function mouseDragged() {
  if (gameState !== "playing") return;
  if (selectedShape != null) {
    selectedShape.x = mouseX + dragOffSetX;
    selectedShape.y = mouseY + dragOffSetY;
    redraw();
  }
}

function mouseReleased() {
  if (selectedShape !== null) {
    successCheck();
    selectedShape = null;
    redraw();
  }
}

function draw() {
  background(backroundColor);
  if (gameState === "instructions") {
    push();
    fill("#14233f");
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(28);
    text(
      `Instructions:\n \nClick on New Game to start the game.\n \nDrag the matching pastel-colored shape to the blue shape\n to earn a point, strive for a higher score each time!\n \nClick End Game to conclude your playing session.\n \nIf you run into any difficulties,\nyou can click New Shape for a different set of shapes!\n `,
      windowWidth / 2,
      windowHeight / 2 - 30
    );
    pop();
  } else if (gameState === "playing") {
    fill("#4169E1");
    drawSpecificShape(
      baseX,
      baseY,
      baseChoice,
      size,
      baseStartAngle,
      baseStopAngle
    );

    for (let i = 0; i < optionShapes.length; i++) {
      let shape = optionShapes[i];
      fill(shape.color);
      drawSpecificShape(
        shape.x,
        shape.y,
        shape.choice,
        shape.shapeSize,
        shape.startAngle,
        shape.stopAngle
      );
    }

    //Score Board
    push();
    rectMode(CENTER);
    fill("#2b4c8c");
    noStroke();
    rect(windowWidth / 2, 35, 200, 50, 8);

    fill(255);
    textSize(18);
    textStyle(BOLD);
    textAlign(CENTER, CENTER);
    text(`Current Score: ${points} points`, windowWidth / 2, 35);
    pop();
  } else if (gameState === "endScreen") {
    push();
    fill("#14233f");
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(28);
    text(
      `High Score: ${highScore} points\n Current Score: ${score} points`,
      windowWidth / 2,
      windowHeight / 2
    );
    pop();
  }
}

function successCheck() {
  if (selectedShape != null) {
    let sameShape = selectedShape.choice === baseChoice;
    let d = dist(selectedShape.x, selectedShape.y, baseX, baseY);
    let location = d < difficulty;
    if (location) {
      if (sameShape) {
        playSuccessSound();
        success = true;
        points = points + 1;
        newRound();
      } else {
        playWrongSound();
      }
    }
  }
}

function updateHighScore() {
  if (score > highScore) {
    highScore = score;
  }
}

function playSuccessSound() {
  if (sound1) {
    sound1.currentTime = 0;
    sound1
      .play()
      .catch((e) => console.error("Success audio playback failed:", e));
  }
}

function playWrongSound() {
  if (sound2) {
    sound2.currentTime = 0;
    sound2
      .play()
      .catch((e) => console.error("Error audio playback failed:", e));
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  home.position(windowWidth - 120, 20);
  newGame.position(windowWidth / 2 - 40, windowHeight - 70);
  endGame.position(windowWidth / 2 - 40, windowHeight - 70);
  redraw();
}
