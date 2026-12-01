# Fruit Frenzy

CS199 term project by Mouhamed and Franklin. A Fruit Ninja style game written in p5.js and run with Processing's p5.js mode.

## Getting the project

Either way works:

- **Download:** on GitHub, click **Code > Download ZIP**, then unzip it anywhere.
- **Clone:** `git clone https://github.com/explayer538/FruitFrenzy.git`

The outer folder name does not matter (GitHub's zip calls it `FruitFrenzy-main`). What matters is the **inner** `FruitFrenzy` folder: do not rename it or move files out of it. Processing only runs a sketch from a folder whose name matches its main file.

## Running it

1. Open Processing and make sure the mode (top right) is **p5.js**.
2. **File > Open** and choose `FruitFrenzy/FruitFrenzy.js`.
3. Press **Run**. The game opens in your browser.

The game starts in blade mode. Move your mouse or trackpad across a fruit to slice it. No button press is needed.

To test click-to-slice, set `HIT_MODE` to `"click"` at the top of `FruitFrenzy.js`. Set it back to `"blade"` for hover slicing.

## Layout

```
FruitFrenzy/               repo root
  README.md
  FruitFrenzy/             the Processing sketch (keep this name)
    FruitFrenzy.js         main tab: setup, draw, click and keyboard controls (shared)
    game.js                Mouhamed: fruits, bombs, score, misses, difficulty
    blade.js               Franklin: hover input, fading trail, slice detection
    test_controls.js       Mouhamed: click-to-slice and debug keys for testing
    index.html             loads p5 and the tabs, managed by Processing
    sketch.properties      tells Processing this is a p5.js mode sketch
    libraries/p5.min.js    p5.js 1.5.0, included so it works offline
    assets/kente.jpg       background image (the game draws its own kente if it is missing)
```

## How the parts connect

In blade mode, the main sketch calls `updateBlade(dt)` once per frame before updating the game. `blade.js` reads the cursor position from p5.js. It also accepts coordinates directly through `updateBlade(x, y, insideCanvas)`.

- `bladeHitsCircle(x, y, radius)` checks the newest segment of cursor movement against an item's hit circle. A fast swipe can hit even when both endpoints are outside the circle. A stationary cursor and the first frame after reentering the canvas produce no hit.
- `hitsCircle(x, y, radius)` forwards to `bladeHitsCircle()`. The main sketch passes this function to `updateGame(dt, hitsCircle)` to check fruit, bombs, and special items.
- `drawBlade()` draws the trail over the game. Older segments fade out after about 150 ms.
- `resetBlade()` clears the previous cursor position, current segment, and trail. The blade calls it when the cursor leaves the canvas or the browser window loses focus.

## Rules so we do not break each other's code

- Only edit your own tab. If you need a change in the other person's file, ask first.
- Do not define `setup`, `draw`, `mousePressed`, `mouseDragged`, `mouseReleased` or `keyPressed` in any tab except `FruitFrenzy.js`. If two tabs define the same one, p5 keeps only one of them.
- All tabs share one namespace. Start global names with your tab's prefix (`game...`, `blade...`, `test...`). Two tabs declaring the same `let` or `const` name stops the whole sketch from loading.
- If you add a new tab, add it with Processing's **New Tab** button so Processing adds it to `index.html`.
- Pull before you start working, and commit only the files you changed.

## Test keys

| Key | Action |
| --- | --- |
| R | restart the round |
| D | debug overlay: hit circles, wave size, timers |
| S | slow motion |
| P | pause |
| F / B | launch a fruit / a bomb |
| T | skip 30 seconds ahead in the difficulty ramp |
| 1 / 2 / 3 / 4 | launch a mushroom / ginger / habanero / banana |

## Testing the blade

1. Press **D** to show the hit circles and **F** to launch a fruit.
2. Swipe quickly across a hit circle without clicking. The fruit should slice and the trail should fade.
3. Hold the cursor still as a fruit crosses it. The fruit should stay intact.
4. Leave the canvas and reenter at a different spot. You should see no trail or slice connecting those two positions.

## Special items

Special items start showing up after 10 seconds. Letting one fall is never a miss. Slicing one triggers its effect:

| Item | Type | Effect when sliced |
| --- | --- | --- |
| Mushroom | bad | Hallucination for 6 s: psychedelic spinning background, the play area sways, fruit wobble and change color, fake copies appear, but the real hit circles stay put |
| Ginger | bad | Everything moves 1.6x faster for 5 s |
| Habanero | bad | Fire rush: 5 extra fruit and a bomb launch at once |
| Banana | good | Slow motion for 5 s, plus 2 bonus points |

All the numbers are in `GAME_SETTINGS` at the top of `game.js`.

## Background

The background is kente cloth (Step 8 in `game.js`), darkened so the fruit stand out. Change `kenteDarkness` in `GAME_SETTINGS` to make it brighter (lower number) or darker (higher number).

The game draws `FruitFrenzy/assets/kente.jpg` as the background. It is already made at 1600 x 1200 (twice the 800 x 600 canvas, so it stays sharp on Retina screens). To change it, replace that file with another 1600 x 1200 image named `kente.jpg` or `kente.png`. If the file is missing, the game falls back to its own drawn kente pattern.
