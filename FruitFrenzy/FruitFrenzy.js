// FruitFrenzy.js (main tab, shared by both of us)
//
// This tab owns every p5 event function (setup, draw, mousePressed, ...).
// Do not define those functions in any other tab. If two tabs both define
// mousePressed, p5 silently keeps only one of them.
//
// Tabs:
//   game.js           Ramco     fruits, bombs, score, misses, difficulty
//   blade.js          Franklin  blade input, trail drawing, hitsCircle()
//   test_controls.js  Ramco     click-to-slice stand-in and debug keys

// "click": slice with single mouse clicks (works right now, for testing game.js)
// "blade": use Franklin's hitsCircle() from blade.js
const HIT_MODE = "blade";

let lastMillis = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  resetGame();
  lastMillis = millis();
}

function draw() {
  const now = millis();
  let dt = (now - lastMillis) / 1000;   // milliseconds to seconds
  lastMillis = now;
  dt = applyTestTimeScale(dt);           // slow motion / pause (test_controls.js)

  // While paused the game does not update at all, so nothing moves and
  // nothing can be sliced. The blade keeps following the cursor, so the
  // first frame after unpausing does not draw one long slice line.
  if (HIT_MODE === "blade") {
    if (!testPaused) updateBlade(dt);
    if (!testPaused) updateGame(dt, hitsCircle);
  } else {
    if (!testPaused) updateGame(dt, clickHitsCircle);
  }
  endClickFrame();

  drawGame();                            // draws the background first
  if (HIT_MODE === "blade") {
    drawBlade();                         // blade goes on top of the game
  } else {
    drawClickCursor();
  }
  drawTestOverlay();
}
function  windowResized(){
  resizeCanvas(windowWidth, windowHeight);
}
function mousePressed() {
  if (HIT_MODE === "click") recordClick(mouseX, mouseY);
}

function keyPressed() {
  handleTestKeys(key);
}
