var startTime;
var currentTime;
var delta;
let circleList = [];
const Judgement = Object.freeze({
  PERFECT: "PERFECT",
  GOOD: "GOOD",
  MISS: "MISS",
  WRONG_LANE: "WRONG LANE",
  WAITING: "WAITING",
});

const Screen = Object.freeze({
  LEVELSELECT: "level select",
  PLAYING: "playing",
  SETTINGS: "settings",
});

const PLAYSTATUS = Object.freeze({
  NOTPLAYING: "not playing",
  PRESET: "preset",
  USERGUIDED: "user guided",
});

var currentScreen = Screen.LEVELSELECT;
var prevScreen;
var targetLevelNum;

var playStatus = PLAYSTATUS.NOTPLAYING;

const level1Data = [
  { time: 9571, lane: 0 },
  { time: 12571, lane: 0 },
  { time: 15571, lane: 0 },
  { time: 18571, lane: 0 },
  { time: 21571, lane: 0 },
  { time: 24571, lane: 0 },
];

const level2Data = [
  { time: 9571, lane: 0 },
  { time: 12571, lane: 0 },
  { time: 15571, lane: 0 },
  { time: 18571, lane: 0 },
  { time: 21571, lane: 0 },
  { time: 24571, lane: 0 },
  { time: 27571, lane: 0 },
];

const level3Data = [
  { time: 8500, lane: 0 },
  { time: 11000, lane: 0 },
  { time: 13500, lane: 1 },
  { time: 16000, lane: 0 },
  { time: 18500, lane: 1 },
  { time: 21000, lane: 0 },
  { time: 23500, lane: 1 },
  { time: 26000, lane: 0 },
];

const level4Data = [
  { time: 8500, lane: 0 },
  { time: 10500, lane: 1 },
  { time: 13000, lane: 0 },
  { time: 15500, lane: 1 },
  { time: 18000, lane: 0 },
  { time: 20500, lane: 1 },
  { time: 23000, lane: 0 },
  { time: 25500, lane: 1 },
];

const level5Data = [
  { time: 7667, lane: 0 },
  { time: 9167, lane: 1 },
  { time: 11167, lane: 2 },
  { time: 13667, lane: 1 },
  { time: 15667, lane: 0 },
  { time: 18167, lane: 2 },
  { time: 20167, lane: 1 },
  { time: 22167, lane: 0 },
  { time: 24667, lane: 2 },
];

const level6Data = [
  { time: 7667, lane: 0 },
  { time: 9167, lane: 1 },
  { time: 10667, lane: 2 },
  { time: 12667, lane: 1 },
  { time: 14667, lane: 0 },
  { time: 16667, lane: 2 },
  { time: 18667, lane: 1 },
  { time: 20667, lane: 0 },
  { time: 23167, lane: 2 },
  { time: 25667, lane: 1 },
];

const level7Data = [
  { time: 7000, lane: 0 },
  { time: 8000, lane: 1 },
  { time: 9500, lane: 2 },
  { time: 11500, lane: 1 },
  { time: 13500, lane: 0 },
  { time: 15500, lane: 2 },
  { time: 17500, lane: 1 },
  { time: 19500, lane: 0 },
  { time: 21500, lane: 2 },
  { time: 23500, lane: 1 },
];

const level8Data = [
  { time: 7000, lane: 0 },
  { time: 8000, lane: 1 },
  { time: 9000, lane: 2 },
  { time: 10500, lane: 0 },
  { time: 12500, lane: 2 },
  { time: 14500, lane: 1 },
  { time: 16500, lane: 0 },
  { time: 18500, lane: 1 },
  { time: 20500, lane: 2 },
  { time: 22500, lane: 0 },
  { time: 24500, lane: 1 },
];

const level9Data = [
  { time: 6455, lane: 0 },
  { time: 7455, lane: 1 },
  { time: 8455, lane: 2 },
  { time: 9455, lane: 1 },
  { time: 10955, lane: 0 },
  { time: 12455, lane: 2 },
  { time: 13955, lane: 1 },
  { time: 15455, lane: 0 },
  { time: 16955, lane: 2 },
  { time: 18455, lane: 1 },
  { time: 19955, lane: 0 },
  { time: 21455, lane: 2 },
];

const level10Data = [
  { time: 6455, lane: 0 },
  { time: 7455, lane: 1 },
  { time: 8455, lane: 2 },
  { time: 9455, lane: 1 },
  { time: 10955, lane: 0 },
  { time: 11955, lane: 2 },
  { time: 13455, lane: 1 },
  { time: 14955, lane: 0 },
  { time: 16455, lane: 2 },
  { time: 17955, lane: 1 },
  { time: 19455, lane: 0 },
  { time: 20955, lane: 2 },
  { time: 22455, lane: 1 },
  { time: 23955, lane: 0 },
];

const level11Data = [
  { time: 6000, lane: 0 },
  { time: 7000, lane: 1 },
  { time: 8000, lane: 2 },
  { time: 9000, lane: 3 },
  { time: 10500, lane: 2 },
  { time: 12000, lane: 1 },
  { time: 13500, lane: 0 },
  { time: 15000, lane: 1 },
  { time: 16500, lane: 2 },
  { time: 18000, lane: 3 },
  { time: 19500, lane: 2 },
  { time: 21000, lane: 1 },
  { time: 22500, lane: 0 },
];

const level12Data = [
  { time: 6000, lane: 0 },
  { time: 7000, lane: 1 },
  { time: 8000, lane: 2 },
  { time: 9000, lane: 3 },
  { time: 10000, lane: 2 },
  { time: 11000, lane: 1 },
  { time: 12500, lane: 0 },
  { time: 14000, lane: 3 },
  { time: 15500, lane: 2 },
  { time: 17000, lane: 1 },
  { time: 18500, lane: 0 },
  { time: 20000, lane: 2 },
  { time: 21500, lane: 3 },
  { time: 23000, lane: 1 },
  { time: 24500, lane: 0 },
];

const level13Data = [
  { time: 5615, lane: 0 },
  { time: 6615, lane: 1 },
  { time: 7615, lane: 2 },
  { time: 8615, lane: 3 },
  { time: 10115, lane: 2 },
  { time: 11615, lane: 1 },
  { time: 13115, lane: 0 },
  { time: 14615, lane: 1 },
  { time: 16115, lane: 2 },
  { time: 17615, lane: 3 },
  { time: 19115, lane: 2 },
  { time: 20615, lane: 1 },
  { time: 22115, lane: 0 },
  { time: 23615, lane: 2 },
  { time: 25115, lane: 3 },
];

const level14Data = [
  { time: 5615, lane: 0 },
  { time: 6615, lane: 1 },
  { time: 7615, lane: 2 },
  { time: 8615, lane: 3 },
  { time: 10115, lane: 0 },
  { time: 11115, lane: 2 },
  { time: 12115, lane: 1 },
  { time: 13115, lane: 3 },
  { time: 14615, lane: 2 },
  { time: 16115, lane: 1 },
  { time: 17615, lane: 0 },
  { time: 19115, lane: 3 },
  { time: 20615, lane: 1 },
  { time: 22115, lane: 2 },
  { time: 23615, lane: 0 },
  { time: 25115, lane: 3 },
];

const level15Data = [
  { time: 5286, lane: 0 },
  { time: 6286, lane: 1 },
  { time: 7286, lane: 2 },
  { time: 8286, lane: 3 },
  { time: 9286, lane: 2 },
  { time: 10286, lane: 1 },
  { time: 11286, lane: 0 },
  { time: 12286, lane: 3 },
  { time: 13286, lane: 2 },
  { time: 14286, lane: 1 },
  { time: 15286, lane: 0 },
  { time: 16286, lane: 1 },
  { time: 17286, lane: 2 },
  { time: 18286, lane: 3 },
  { time: 19286, lane: 2 },
  { time: 20286, lane: 1 },
  { time: 21286, lane: 0 },
  { time: 22286, lane: 3 },
];

const level16Data = [
  { time: 5000, lane: 0 },
  { time: 6000, lane: 1 },
  { time: 7000, lane: 2 },
  { time: 8000, lane: 3 },

  { time: 9500, lane: 0 },
  { time: 9500, lane: 3 },
  { time: 11000, lane: 1 },
  { time: 12500, lane: 2 },

  { time: 14000, lane: 3 },
  { time: 15000, lane: 2 },
  { time: 16000, lane: 1 },
  { time: 17000, lane: 0 },

  { time: 18500, lane: 0 },
  { time: 18500, lane: 2 },
  { time: 20000, lane: 1 },
  { time: 21500, lane: 3 },
  { time: 23000, lane: 2 },
  { time: 24500, lane: 0 },
];

const level17Data = [
  { time: 4750, lane: 0 },
  { time: 5500, lane: 1 },
  { time: 6250, lane: 2 },
  { time: 7000, lane: 3 },
  { time: 8250, lane: 0 },
  { time: 8250, lane: 3 },
  { time: 9250, lane: 1 },
  { time: 10250, lane: 2 },
  { time: 11750, lane: 3 },
  { time: 12750, lane: 2 },
  { time: 13750, lane: 1 },
  { time: 14750, lane: 0 },
  { time: 16250, lane: 0 },
  { time: 16250, lane: 2 },
  { time: 17750, lane: 1 },
  { time: 19250, lane: 3 },
  { time: 20750, lane: 2 },
  { time: 22250, lane: 0 },
  { time: 23750, lane: 1 },
  { time: 25250, lane: 3 },
];

const level18Data = [
  { time: 4529, lane: 0 },
  { time: 5279, lane: 1 },
  { time: 6029, lane: 2 },
  { time: 6779, lane: 3 },

  { time: 8029, lane: 0 },
  { time: 8029, lane: 2 },
  { time: 8779, lane: 1 },
  { time: 9529, lane: 3 },

  { time: 11029, lane: 3 },
  { time: 11779, lane: 2 },
  { time: 12529, lane: 1 },
  { time: 13279, lane: 0 },

  { time: 15029, lane: 0 },
  { time: 15029, lane: 3 },
  { time: 16029, lane: 1 },
  { time: 16029, lane: 2 },

  { time: 18029, lane: 0 },
  { time: 18779, lane: 1 },
  { time: 19529, lane: 2 },
  { time: 20279, lane: 3 },
  { time: 21029, lane: 2 },
  { time: 21779, lane: 1 },
  { time: 22529, lane: 0 },

  { time: 24529, lane: 1 },
  { time: 24529, lane: 3 },
  { time: 25529, lane: 0 },
  { time: 26279, lane: 2 },
  { time: 27029, lane: 1 },
  { time: 27779, lane: 3 },
];

// ---------- 8-LANE LEVELS (lanes 0-7) ----------

// 13: Sweeps. Single notes only, 800ms gaps
const level19Data = [
  // up
  { time: 5615, lane: 0 },
  { time: 6415, lane: 1 },
  { time: 7215, lane: 2 },
  { time: 8015, lane: 3 },
  { time: 8815, lane: 4 },
  { time: 9615, lane: 5 },
  { time: 10415, lane: 6 },
  { time: 11215, lane: 7 },
  // down
  { time: 12815, lane: 7 },
  { time: 13615, lane: 6 },
  { time: 14415, lane: 5 },
  { time: 15215, lane: 4 },
  { time: 16015, lane: 3 },
  { time: 16815, lane: 2 },
  { time: 17615, lane: 1 },
  { time: 18415, lane: 0 },
  // center-out zigzag
  { time: 20015, lane: 3 },
  { time: 20815, lane: 4 },
  { time: 21615, lane: 2 },
  { time: 22415, lane: 5 },
  { time: 23215, lane: 1 },
  { time: 24015, lane: 6 },
  { time: 24815, lane: 0 },
  { time: 25615, lane: 7 },
];

// 14: Wide jumps across the board, then first mirrored chords
const level20Data = [
  // far-jump zigzag
  { time: 5500, lane: 0 },
  { time: 6250, lane: 4 },
  { time: 7000, lane: 1 },
  { time: 7750, lane: 5 },
  { time: 8500, lane: 2 },
  { time: 9250, lane: 6 },
  { time: 10000, lane: 3 },
  { time: 10750, lane: 7 },
  // reverse
  { time: 12250, lane: 7 },
  { time: 13000, lane: 3 },
  { time: 13750, lane: 6 },
  { time: 14500, lane: 2 },
  { time: 15250, lane: 5 },
  { time: 16000, lane: 1 },
  { time: 16750, lane: 4 },
  { time: 17500, lane: 0 },
  // mirrored pairs
  { time: 19000, lane: 0 },
  { time: 19000, lane: 7 },
  { time: 20000, lane: 1 },
  { time: 20000, lane: 6 },
  { time: 21000, lane: 2 },
  { time: 21000, lane: 5 },
  { time: 22000, lane: 3 },
  { time: 22000, lane: 4 },
  // finish
  { time: 23500, lane: 3 },
  { time: 24250, lane: 4 },
  { time: 25000, lane: 2 },
  { time: 25750, lane: 5 },
];

// 15: Faster streams (600ms) plus split chords
const level21Data = [
  // up
  { time: 5286, lane: 0 },
  { time: 5886, lane: 1 },
  { time: 6486, lane: 2 },
  { time: 7086, lane: 3 },
  { time: 7686, lane: 4 },
  { time: 8286, lane: 5 },
  { time: 8886, lane: 6 },
  { time: 9486, lane: 7 },
  // down
  { time: 10686, lane: 7 },
  { time: 11286, lane: 6 },
  { time: 11886, lane: 5 },
  { time: 12486, lane: 4 },
  { time: 13086, lane: 3 },
  { time: 13686, lane: 2 },
  { time: 14286, lane: 1 },
  { time: 14886, lane: 0 },
  // split chords (4 apart)
  { time: 16086, lane: 0 },
  { time: 16086, lane: 4 },
  { time: 16686, lane: 1 },
  { time: 16686, lane: 5 },
  { time: 17286, lane: 2 },
  { time: 17286, lane: 6 },
  { time: 17886, lane: 3 },
  { time: 17886, lane: 7 },
  // center-to-edge chords
  { time: 19086, lane: 3 },
  { time: 19086, lane: 4 },
  { time: 19686, lane: 2 },
  { time: 19686, lane: 5 },
  { time: 20286, lane: 1 },
  { time: 20286, lane: 6 },
  { time: 20886, lane: 0 },
  { time: 20886, lane: 7 },
  // alternating quads
  { time: 22086, lane: 0 },
  { time: 22086, lane: 2 },
  { time: 22086, lane: 4 },
  { time: 22086, lane: 6 },
  { time: 23286, lane: 1 },
  { time: 23286, lane: 3 },
  { time: 23286, lane: 5 },
  { time: 23286, lane: 7 },
];

// 16: Snake run (500ms), then paired chords
const level22Data = [
  // snake up
  { time: 5000, lane: 0 },
  { time: 5500, lane: 1 },
  { time: 6000, lane: 2 },
  { time: 6500, lane: 3 },
  { time: 7000, lane: 4 },
  { time: 7500, lane: 5 },
  { time: 8000, lane: 6 },
  { time: 8500, lane: 7 },
  // snake down
  { time: 9000, lane: 7 },
  { time: 9500, lane: 6 },
  { time: 10000, lane: 5 },
  { time: 10500, lane: 4 },
  { time: 11000, lane: 3 },
  { time: 11500, lane: 2 },
  { time: 12000, lane: 1 },
  { time: 12500, lane: 0 },
  // mirrored in
  { time: 14000, lane: 0 },
  { time: 14000, lane: 7 },
  { time: 14750, lane: 1 },
  { time: 14750, lane: 6 },
  { time: 15500, lane: 2 },
  { time: 15500, lane: 5 },
  { time: 16250, lane: 3 },
  { time: 16250, lane: 4 },
  // adjacent pairs sweeping right, then back left
  { time: 18000, lane: 0 },
  { time: 18000, lane: 1 },
  { time: 18500, lane: 2 },
  { time: 18500, lane: 3 },
  { time: 19000, lane: 4 },
  { time: 19000, lane: 5 },
  { time: 19500, lane: 6 },
  { time: 19500, lane: 7 },
  { time: 20500, lane: 6 },
  { time: 20500, lane: 7 },
  { time: 21000, lane: 4 },
  { time: 21000, lane: 5 },
  { time: 21500, lane: 2 },
  { time: 21500, lane: 3 },
  { time: 22000, lane: 0 },
  { time: 22000, lane: 1 },
  // finale quads
  { time: 23500, lane: 0 },
  { time: 23500, lane: 3 },
  { time: 23500, lane: 4 },
  { time: 23500, lane: 7 },
  { time: 24500, lane: 1 },
  { time: 24500, lane: 2 },
  { time: 24500, lane: 5 },
  { time: 24500, lane: 6 },
];

// 17: "Two hands" patterns at 450ms
const level23Data = [
  // mirrored in and back out
  { time: 4750, lane: 0 },
  { time: 4750, lane: 7 },
  { time: 5200, lane: 1 },
  { time: 5200, lane: 6 },
  { time: 5650, lane: 2 },
  { time: 5650, lane: 5 },
  { time: 6100, lane: 3 },
  { time: 6100, lane: 4 },
  { time: 6550, lane: 2 },
  { time: 6550, lane: 5 },
  { time: 7000, lane: 1 },
  { time: 7000, lane: 6 },
  { time: 7450, lane: 0 },
  { time: 7450, lane: 7 },
  // left hand (0-3) + right hand (4-7) running together
  { time: 8800, lane: 0 },
  { time: 8800, lane: 4 },
  { time: 9250, lane: 1 },
  { time: 9250, lane: 5 },
  { time: 9700, lane: 2 },
  { time: 9700, lane: 6 },
  { time: 10150, lane: 3 },
  { time: 10150, lane: 7 },
  // same, but descending
  { time: 11200, lane: 3 },
  { time: 11200, lane: 7 },
  { time: 11650, lane: 2 },
  { time: 11650, lane: 6 },
  { time: 12100, lane: 1 },
  { time: 12100, lane: 5 },
  { time: 12550, lane: 0 },
  { time: 12550, lane: 4 },
  // scattered single stream
  { time: 14000, lane: 0 },
  { time: 14450, lane: 2 },
  { time: 14900, lane: 4 },
  { time: 15350, lane: 6 },
  { time: 15800, lane: 7 },
  { time: 16250, lane: 5 },
  { time: 16700, lane: 3 },
  { time: 17150, lane: 1 },
  // alternating quads
  { time: 18500, lane: 0 },
  { time: 18500, lane: 2 },
  { time: 18500, lane: 4 },
  { time: 18500, lane: 6 },
  { time: 19400, lane: 1 },
  { time: 19400, lane: 3 },
  { time: 19400, lane: 5 },
  { time: 19400, lane: 7 },
  { time: 20300, lane: 0 },
  { time: 20300, lane: 2 },
  { time: 20300, lane: 4 },
  { time: 20300, lane: 6 },
  { time: 21200, lane: 1 },
  { time: 21200, lane: 3 },
  { time: 21200, lane: 5 },
  { time: 21200, lane: 7 },
  // mirrored collapse
  { time: 22700, lane: 0 },
  { time: 22700, lane: 7 },
  { time: 23150, lane: 1 },
  { time: 23150, lane: 6 },
  { time: 23600, lane: 2 },
  { time: 23600, lane: 5 },
  { time: 24050, lane: 3 },
  { time: 24050, lane: 4 },
  // closer
  { time: 25000, lane: 0 },
  { time: 25000, lane: 3 },
  { time: 25000, lane: 4 },
  { time: 25000, lane: 7 },
];

// 18: Final boss, 400ms spacing
const level24Data = [
  // snake up/down
  { time: 4529, lane: 0 },
  { time: 4929, lane: 1 },
  { time: 5329, lane: 2 },
  { time: 5729, lane: 3 },
  { time: 6129, lane: 4 },
  { time: 6529, lane: 5 },
  { time: 6929, lane: 6 },
  { time: 7329, lane: 7 },
  { time: 7729, lane: 7 },
  { time: 8129, lane: 6 },
  { time: 8529, lane: 5 },
  { time: 8929, lane: 4 },
  { time: 9329, lane: 3 },
  { time: 9729, lane: 2 },
  { time: 10129, lane: 1 },
  { time: 10529, lane: 0 },
  // split pairs, forward then back
  { time: 12029, lane: 0 },
  { time: 12029, lane: 4 },
  { time: 12429, lane: 1 },
  { time: 12429, lane: 5 },
  { time: 12829, lane: 2 },
  { time: 12829, lane: 6 },
  { time: 13229, lane: 3 },
  { time: 13229, lane: 7 },
  { time: 13629, lane: 3 },
  { time: 13629, lane: 7 },
  { time: 14029, lane: 2 },
  { time: 14029, lane: 6 },
  { time: 14429, lane: 1 },
  { time: 14429, lane: 5 },
  { time: 14829, lane: 0 },
  { time: 14829, lane: 4 },
  // alternating quads (fast)
  { time: 16229, lane: 0 },
  { time: 16229, lane: 2 },
  { time: 16229, lane: 4 },
  { time: 16229, lane: 6 },
  { time: 16629, lane: 1 },
  { time: 16629, lane: 3 },
  { time: 16629, lane: 5 },
  { time: 16629, lane: 7 },
  { time: 17029, lane: 0 },
  { time: 17029, lane: 2 },
  { time: 17029, lane: 4 },
  { time: 17029, lane: 6 },
  { time: 17429, lane: 1 },
  { time: 17429, lane: 3 },
  { time: 17429, lane: 5 },
  { time: 17429, lane: 7 },
  { time: 17829, lane: 0 },
  { time: 17829, lane: 2 },
  { time: 17829, lane: 4 },
  { time: 17829, lane: 6 },
  { time: 18229, lane: 1 },
  { time: 18229, lane: 3 },
  { time: 18229, lane: 5 },
  { time: 18229, lane: 7 },
  // mirrored in and out
  { time: 19729, lane: 0 },
  { time: 19729, lane: 7 },
  { time: 20129, lane: 1 },
  { time: 20129, lane: 6 },
  { time: 20529, lane: 2 },
  { time: 20529, lane: 5 },
  { time: 20929, lane: 3 },
  { time: 20929, lane: 4 },
  { time: 21329, lane: 2 },
  { time: 21329, lane: 5 },
  { time: 21729, lane: 1 },
  { time: 21729, lane: 6 },
  { time: 22129, lane: 0 },
  { time: 22129, lane: 7 },
  // finale: alternating outer/inner quads, then mirrored collapse
  { time: 23529, lane: 0 },
  { time: 23529, lane: 3 },
  { time: 23529, lane: 4 },
  { time: 23529, lane: 7 },
  { time: 24029, lane: 1 },
  { time: 24029, lane: 2 },
  { time: 24029, lane: 5 },
  { time: 24029, lane: 6 },
  { time: 24529, lane: 0 },
  { time: 24529, lane: 3 },
  { time: 24529, lane: 4 },
  { time: 24529, lane: 7 },
  { time: 25029, lane: 1 },
  { time: 25029, lane: 2 },
  { time: 25029, lane: 5 },
  { time: 25029, lane: 6 },
  { time: 25829, lane: 0 },
  { time: 25829, lane: 7 },
  { time: 26229, lane: 1 },
  { time: 26229, lane: 6 },
  { time: 26629, lane: 2 },
  { time: 26629, lane: 5 },
  { time: 27029, lane: 3 },
  { time: 27029, lane: 4 },
  { time: 27829, lane: 0 },
  { time: 27829, lane: 1 },
  { time: 27829, lane: 6 },
  { time: 27829, lane: 7 },
];

const levelDataArr = {
  level1Data,
  level2Data,
  level3Data,
  level4Data,
  level5Data,
  level6Data,
  level7Data,
  level8Data,
  level9Data,
  level10Data,
  level11Data,
  level12Data,
  level13Data,
  level14Data,
  level15Data,
  level16Data,
  level17Data,
  level18Data,
  level19Data,
  level20Data,
  level21Data,
  level22Data,
  level23Data,
  level24Data,
};

const levelArr = [
  // Easy
  new Level(1, 35, level1Data),
  new Level(1, 35, level2Data),
  new Level(2, 40, level3Data),
  new Level(2, 40, level4Data),
  new Level(3, 45, level5Data),
  new Level(3, 45, level6Data),

  // Medium
  new Level(3, 50, level7Data),
  new Level(3, 50, level8Data),
  new Level(3, 55, level9Data),
  new Level(3, 55, level10Data),
  new Level(4, 60, level11Data),
  new Level(4, 60, level12Data),

  // Hard (4 lanes)
  new Level(4, 65, level13Data),
  new Level(4, 65, level14Data),
  new Level(4, 70, level15Data),
  new Level(4, 75, level16Data),
  new Level(4, 80, level17Data),
  new Level(4, 85, level18Data),

  // Expert (8 lanes)
  new Level(8, 65, level19Data),
  new Level(8, 65, level20Data),
  new Level(8, 70, level21Data),
  new Level(8, 75, level22Data),
  new Level(8, 80, level23Data),
  new Level(8, 85, level24Data),
];

var currentLevel;

let currentDifficulty = -1;

const targetCircleWidth = 75;
const noteWidth = 50;
let numLanes = 4;
const laneStartX = 50;
const circleStartY = 200;
const circleEndY = 500;

let button1;
let levelSelectButton;

let redd;
let greenn;
let bluee;
let lightGreen;
let mix;
let grey;
let levelStart;
let backPurple;

var statusList = [];

var streak = 0;

let perfectSound, errorSound, goodSound;

var pressList = [0, 0, 0, 0];

var spawnTime = [];

function preload() {
  perfectSound = loadSound("assets/coin-ding.wav");
  errorSound = loadSound("assets/error.wav");
  goodSound = loadSound("assets/mediumSound.wav");
  loadButtons();
}

function loadButtons() {
  loadDifficultyButtons();
  loadLSButtons();
  loadPlayButtons();
}

function loadPlayButtons() {
  button1 = makeButton("Start Level");
  levelSelectButton = makeButton("Level Select");

  button1.position(400, 200);
  levelSelectButton.position(520, 200);

  button1.mousePressed(() => {
    playLevel(targetLevelNum);
    console.log("playing level " + targetLevelNum);
  });
  levelSelectButton.mousePressed(() => {
    currentScreen = Screen.LEVELSELECT;
  });
}

function setup() {
  let cnv = createCanvas(800, 600);
  cnv.parent("game");
  startTime = millis();
  currentTime = startTime;
  initColors();
  home = makeButton("Homescreen");
  home.position(width - 120, 20);

  home.mousePressed(function () {
    window.location.href = "../index.html";
  });
}

function makeButton(label) {
  let b = createButton(label);
  b.parent("game");
  return b;
}

function initColors() {
  backPurple = color("#c9d8ee");
  redd = color(255, 0, 0);
  greenn = color(0, 255, 0);
  grey = color(112, 99, 98);
  bluee = color(0, 0, 255);
  lightGreen = color(82, 222, 119);
  mix = color(252, 186, 3);
}

function drawPlaying() {
  delta = millis() - currentTime;
  currentTime = millis();
  background(backPurple);

  for (let i = 0; i < numLanes; i++) {
    let time = millis();
    let diff = time - pressList[i];
    if (time == diff) {
      statusList[i] = Judgement.WAITING;
    } else if (diff > 100) {
      statusList[i] = Judgement.WAITING;
    }
  }

  for (let idx = 0; idx < numLanes; idx++) {
    let x = (idx + 1) * targetCircleWidth;
    let status = statusList[idx];
    if (status == Judgement.WAITING) {
      makeLane(x, x + targetCircleWidth, grey);
    } else if (status == Judgement.GOOD) {
      makeLane(x, x + targetCircleWidth, mix);
      goodSound.play();
    } else if (status == Judgement.PERFECT) {
      makeLane(x, x + targetCircleWidth, lightGreen);
      perfectSound.play();
    } else if (status == Judgement.WRONG_LANE) {
      makeLane(x, x + targetCircleWidth, bluee);
    } else {
      makeLane(x, x + targetCircleWidth, redd);
      errorSound.play();
    }
  }

  //print("time:" + delta);
  clearNotesAtHeight(height - 50);
  drawKeyGuides();
  //checkAndPlaySound();
  print(circleList.length);
  makeTarget(laneStartX + 25, laneStartX + targetCircleWidth * numLanes + 25);
}

function clearNotesAtHeight(yVal) {
  for (let i = circleList.length - 1; i >= 0; i--) {
    circleList[i].update(delta, currentLevel.velocity);
    if (circleList[i].getY() > yVal) {
      circleList.splice(i, 1);
    } else {
      circleList[i].display();
    }
  }
}

function drawKeyGuides() {
  for (let i = 0; i < numLanes; i++) {
    let l = "A";
    if (i == 1) {
      l = "S";
    } else if (i == 2) {
      l = "D";
    } else if (i == 3) {
      l = "F";
    } else if (i == 4) {
      l = "J";
    } else if (i == 5) {
      l = "K";
    } else if (i == 6) {
      l = "L";
    } else if (i == 7) {
      l = ";";
    }

    drawKey(i * targetCircleWidth + 85, 300, l);
  }
}

function drawKey(x, y, letter) {
  fill(112, 99, 98, 30);
  textAlign(CENTER, CENTER);
  rect(x, y, 50, 50, 3);
  fill(112, 99, 98, 100);
  text(letter, x + 25, y + 25);
}

function hidePlayingButtons() {
  button1.hide();
  levelSelectButton.hide();
}

function showPlayingButtons() {
  button1.show();
  levelSelectButton.show();
}

function draw() {
  //console.log(playStatus);
  if (currentScreen == Screen.LEVELSELECT && prevScreen != Screen.LEVELSELECT) {
    playStatus = PLAYSTATUS.NOTPLAYING;

    drawLevelSelect();

    hidePlayingButtons();
    hideLevelSelectButtons();
    showDifficultyButtons();
  } else if (currentScreen == Screen.PLAYING) {
    drawPlaying();

    if (prevScreen != Screen.PLAYING) {
      playStatus = PLAYSTATUS.USERGUIDED;
      hideDifficultyButtons();
      hideLevelSelectButtons();
      showPlayingButtons();
    }

    if (playStatus == PLAYSTATUS.PRESET) {
      hideDifficultyButtons();
      drawShapes(1, millis() - levelStart);
      drawLabels();
    }
  }
  prevScreen = currentScreen;
}

function drawShapes(levelNum, time) {
  for (let i = currentLevel.noteData.length - 1; i >= 0; i--) {
    if (time >= spawnTime[i]) {
      createNote(currentLevel.noteData[i].lane);
      currentLevel.noteData.splice(i, 1);
      spawnTime.splice(i, 1);
    }
  }
}

async function checkAndPlaySound() {
  for (let i = 0; i < numLanes; i++) {
    if (statusList[i] == Judgement.PERFECT) {
      perfectSound.play();
    }
  }
}

function drawLabels() {
  let c = color(87, 69, 68);
  fill(c);
  textAlign(CENTER, TOP);
  text("Streak: " + streak, 650, 400);
}

function clearNotes() {
  circleList = [];
  spawnTime = [];
}

function playLevel(num) {
  playStatus = PLAYSTATUS.PRESET;
  //console.log("level " + num + " start");
  startLevel(num);
}

function startLevel(num) {
  clearNotes();
  currentLevel = levelArr[num - 1].clone();
  loadCurrentLevel();
}

function loadCurrentLevel() {
  levelStart = millis();

  numLanes = currentLevel.numLanes;

  statusList = [];
  pressList = [];

  for (let i = 0; i < numLanes; i++) {
    statusList[i] = Judgement.WAITING;
    pressList[i] = 0;
  }

  clearNotes();

  for (let i = 0; i < currentLevel.noteData.length; i++) {
    spawnTime[i] =
      currentLevel.noteData[i].time -
      currentLevel.calcTravelTimeOOP(circleEndY - circleStartY);
  }
}

function keyPressed() {
  if ((key === "w" || key === "W") && playStatus == PLAYSTATUS.USERGUIDED) {
    createNoteRand();
  }

  if (key === "1") {
  }

  if (key === "a" || key === "A") {
    registerKeyPress(0);
  }
  if (key === "s" || key === "S") {
    registerKeyPress(1);
  }
  if (key === "d" || key === "D") {
    registerKeyPress(2);
  }
  if (key === "f" || key === "F") {
    registerKeyPress(3);
  }
  if (key === "j" || key === "J") {
    registerKeyPress(4);
  }
  if (key === "k" || key === "K") {
    registerKeyPress(5);
  }
  if (key === "l" || key === "L") {
    registerKeyPress(6);
  }
  if (key === ";" || key === ":") {
    registerKeyPress(7);
  }
}

function registerKeyPress(num) {
  if (num >= numLanes) return;

  pressList[num] = millis();

  let result = checkDetection(num);
  setLaneStatus(num, result);
}

function setLaneStatus(laneIdx, result) {
  if (result === undefined) {
    statusList[laneIdx] = Judgement.WRONG_LANE;
  } else if (result < -50 || result > 50) {
    statusList[laneIdx] = Judgement.MISS;
    streak = 0;
  } else if (result > 10 || result < -10) {
    statusList[laneIdx] = Judgement.GOOD;
    streak++;
    deleteNoteAtLane(laneIdx);
  } else {
    statusList[laneIdx] = Judgement.PERFECT;
    streak++;
    deleteNoteAtLane(laneIdx);
  }
}

function deleteNoteAtLane(lane) {
  console.log("LANE: " + lane);

  for (let i = 0; i < circleList.length; i++) {
    if (circleList[i].getX() == laneX(lane)) {
      console.log("Deleting note at Y:", circleList[i].getY());
      circleList.splice(i, 1);
      break;
    }
  }
}

function checkDetection(laneNum) {
  let circleX = laneX(laneNum);
  let note = null;
  for (let i = 0; i < circleList.length; i++) {
    if (circleList[i].getX() === circleX) {
      note = circleList[i];
      break;
    }
  }
  if (note === null) {
    return;
  }
  let circleY = note.getY();
  let diff = 500 - circleY;
  //console.log(diff);
  return diff;
}

function laneX(laneIdx) {
  return (laneIdx + 1) * targetCircleWidth + targetCircleWidth / 2;
}
function createNoteRand() {
  let myColor = color(50, 255, 50);
  let val = randInt(0, 3);
  //console.log(val);
  circleList.push(new Note(laneX(val), circleStartY, myColor, noteWidth));
}

function createNote(laneNum) {
  let myColor = color(50, 255, 50);
  circleList.push(new Note(laneX(laneNum), circleStartY, myColor, noteWidth));
}

//generates an integer inclusive between low and high
function randInt(low, high) {
  let xVal = random(0, 1);
  xVal *= high - low + 1;
  xVal += low;
  xVal = Math.floor(xVal);
  return xVal;
}

function makeLane(startX, endX, circleColor) {
  stroke(0);
  strokeWeight(3);
  line(startX, 0, startX, height);
  line(endX, 0, endX, height);
  fill(circleColor);
  circle(startX + targetCircleWidth / 2.0, circleEndY, startX - endX);
}

function makeTarget(startX, endX) {
  let laneY = 500;
  stroke(0);
  strokeWeight(10);
  line(startX, laneY, endX, laneY);
  strokeWeight(1);
}
