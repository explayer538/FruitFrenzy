// Keep the fading trail separate from the swipe that can hit this frame.
const bladeTrailLifetime = 150; // milliseconds
const bladeTrail = [];
let bladePreviousPoint = null;
let bladeSegment = null;
let bladeCanvas = null;
let bladePointerInside = false;

function resetBlade() {
  bladePreviousPoint = null;
  bladeSegment = null;
  bladeTrail.length = 0;
}

function updateBlade(x, y, insideCanvas) {
  // The main sketch passes dt, so I read the mouse position from p5 here.
  if (arguments.length === 1) {
    if (bladeCanvas === null) {
      bladeCanvas = drawingContext.canvas;
      bladeCanvas.addEventListener("mousemove", function () {
        bladePointerInside = true;
      });
      const clearPointer = function () {
        bladePointerInside = false;
        resetBlade();
      };
      bladeCanvas.addEventListener("mouseleave", clearPointer);
      window.addEventListener("blur", clearPointer);
    }
    x = mouseX;
    y = mouseY;
    insideCanvas = bladePointerInside && x >= 0 && x < width && y >= 0 && y < height;
  }

  bladeSegment = null;
  if (!insideCanvas) {
    resetBlade();
    return;
  }

  const now = millis();
  while (bladeTrail.length && now - bladeTrail[0].time >= bladeTrailLifetime) {
    bladeTrail.shift();
  }

  // The first point gives the next swipe somewhere to start.
  const previous = bladePreviousPoint;
  bladePreviousPoint = { x, y };
  if (!previous || (previous.x === x && previous.y === y)) return;

  bladeSegment = { start: previous, end: bladePreviousPoint, time: now };
  bladeTrail.push(bladeSegment);
}

function drawBlade() {
  if (!bladeTrail.length) return;

  const now = millis();
  push();
  colorMode(RGB, 255);
  for (const { start, end, time } of bladeTrail) {
    const opacity = Math.max(0, 1 - (now - time) / bladeTrailLifetime);
    stroke(170, 240, 255, 255 * opacity);
    strokeWeight(1 + 4 * opacity);
    line(start.x, start.y, end.x, end.y);
  }
  pop();
}

function bladeHitsCircle(x, y, radius) {
  if (!bladeSegment) return false;

  const { start, end } = bladeSegment;
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  // Find the point on the swipe closest to the center of the fruit.
  const projection = ((x - start.x) * dx + (y - start.y) * dy) / (dx * dx + dy * dy);
  const t = Math.max(0, Math.min(1, projection));
  const offsetX = x - (start.x + t * dx);
  const offsetY = y - (start.y + t * dy);
  return offsetX * offsetX + offsetY * offsetY <= radius * radius;
}

// The main sketch still uses hitsCircle to check for a slice.
function hitsCircle(x, y, radius) {
  return bladeHitsCircle(x, y, radius);
}
