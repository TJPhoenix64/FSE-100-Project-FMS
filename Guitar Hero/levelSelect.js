let levelButtonsE = [];
let levelButtonsM = [];
let levelButtonsH = [];
let levelButtonsExtreme = [];

let buttonE;
let buttonM;
let buttonH;
let buttonExtreme;

function drawLevelSelect() {
  background(220);

  fill(0);
  textSize(32);
  textAlign(CENTER);

  text("Difficulty Select", width / 2, height / 2);
  text("GUITAR HERO", width / 2, height / 5);
}

function loadDifficultyButtons() {
  buttonE = createButton("Easy");
  buttonE.position(310, 350);
  buttonM = createButton("Medium");
  buttonM.position(360, 350);
  buttonH = createButton("Hard");
  buttonH.position(430, 350);
  buttonExtreme = createButton("Extreme");
  buttonExtreme.position(480, 350);

  buttonE.mousePressed(() => {
    hideDifficultyButtons();
    hideLevelSelectButtons();
    currentDifficulty = 0;
    showLevelSelectButtons(currentDifficulty);
  });
  buttonM.mousePressed(() => {
    hideDifficultyButtons();
    hideLevelSelectButtons();
    currentDifficulty = 1;
    showLevelSelectButtons(currentDifficulty);
  });
  buttonH.mousePressed(() => {
    hideDifficultyButtons();
    hideLevelSelectButtons();
    currentDifficulty = 2;
    showLevelSelectButtons(2);
  });
  buttonExtreme.mousePressed(() => {
    hideDifficultyButtons();
    hideLevelSelectButtons();
    currentDifficulty = 3;
    showLevelSelectButtons(3);
  });
}

// difficulty is an int between 0-2 denoting easy, medium, or hard
function loadLSButtons() {
  for (let i = 0; i < levelArr.length; i++) {
    let col = i % 3;
    let row = Math.floor((i % 6) / 3);

    let button = createButton("Level " + (i + 1));

    button.position(300 + col * 120, 300 + row * 70);
    button.mousePressed(() => {
      targetLevelNum = i + 1;

      currentLevel = levelArr[targetLevelNum - 1].clone();
      numLanes = currentLevel.numLanes;

      statusList = [];
      pressList = [];

      for (let j = 0; j < numLanes; j++) {
        statusList[j] = Judgement.WAITING;
        pressList[j] = 0;
      }

      clearNotes();
      currentScreen = Screen.PLAYING;
    });

    if (i < levelArr.length / 4) {
      levelButtonsE.push(button);
    } else if (i < (levelArr.length / 4) * 2) {
      levelButtonsM.push(button);
    } else if (i < (levelArr.length / 4) * 3) {
      levelButtonsH.push(button);
    } else {
      levelButtonsExtreme.push(button);
    }
  }
}

function hideDifficultyButtons() {
  buttonE.hide();
  buttonM.hide();
  buttonH.hide();
  buttonExtreme.hide();
}

function showDifficultyButtons() {
  buttonE.show();
  buttonM.show();
  buttonH.show();
  buttonExtreme.show();
}

function hideLevelSelectButtons() {
  for (let button of levelButtonsE) {
    button.hide();
  }
  for (let button of levelButtonsM) {
    button.hide();
  }
  for (let button of levelButtonsH) {
    button.hide();
  }
  for (let button of levelButtonsExtreme) {
    button.hide();
  }
}

function showLevelSelectButtons(num) {
  if (num == 0) {
    for (let button of levelButtonsE) {
      button.show();
    }
  }
  if (num == 1) {
    for (let button of levelButtonsM) {
      button.show();
    }
  }
  if (num == 2) {
    for (let button of levelButtonsH) {
      button.show();
    }
  }
  if (num == 3) {
    for (let button of levelButtonsExtreme) {
      button.show();
    }
  }
}
