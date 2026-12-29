# Liquid Motion

A guided exercise timer for the browser. Pick a routine and press **Start**. It counts every set, side and rest, says what's next out loud, and shows a drawing of each move.

**[Try it here](https://skylarhammond512.github.io/liquid-motion/)**. There's nothing to install and no account. It opens with made-up sample routines.

<img src="docs/screenshot.png" width="720" alt="Two phone-sized screens. The first counts down to a hamstring stretch with a drawing of it. The second lists 10-minute stretch routines to choose from.">

![Twelve of the drawings in the app, from a goblet squat to a band lat pulldown. The working muscle is red and the equipment is blue.](docs/moves.svg)

_Twelve of the 200 moves. Red shows where you should feel it, and blue is the equipment._

## Why I made it

I had exercise lists for two people at home, and I wanted one timer that would run a whole routine for either of us: show the picture, count the hold, tell me when to switch sides, then move on by itself. Then I wanted to add moves without looking them up, so it got a library.

## What it does

- **Runs the whole routine.** It handles sets, sides, rests and getting ready, and you can pause, skip or go back at any point.
- **Tells you by sound.** Rising notes mean start, falling notes mean stop, and a voice says "Hold", "Rest" or "Switch sides", so you don't have to watch the screen.
- **Waits for you, if you want.** With _Wait for me_ on, rests have no timer. Press the button when you're ready and you get five seconds to get into position.
- **Has 20 ready-made stretch routines.** Each takes about 10 minutes and is picked by what you want: a desk break, winding down, touching your toes, or loosening your hips without getting on the floor.
- **Shows your week.** Each day has a circle that fills as you finish stretch routines. Set the goal to one, two or three a day, and tap a day to fix it. Strength days get a dot. There's no streak to lose.
- **Has 200 moves to add.** There are 100 stretches and 100 dumbbell and band exercises. You can search in everyday words, like "back stretch", "butt band" or "neck no floor".
- **Keeps your place.** Close the page in the middle of a routine and it opens at the same step.
- **Works for more than one person.** Each person has their own routines and settings.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer. There are no packages to install.

1. Click **Code**, then **Download ZIP**, and extract it.
2. Open a terminal in that folder and run `npm start`.
3. Open `http://localhost:8080`.

Opening `index.html` by double-clicking won't work, because browsers block pages on your disk from loading their own data files.

To run the tests, use `npm test`.

## Make it yours

Press **10-minute stretch routines** to add a ready-made one. Add single moves with the **Add from 200 exercises** button, and use **Edit** to change sets, times or weights.

To change the people or routines you start with, edit `data/starter.json`. Each routine is a list of move ids from `data/moves.json`. If you've already used the app, press **Go back to the sample routines** at the bottom of the page to load the new file.

## How it works

It is plain HTML, CSS and JavaScript, with no framework and no build step for the page.

- **The timer doesn't drift.** Browsers slow down timers in the background, so it measures the time that really passed instead of counting ticks.
- **The timer knows nothing about the page.** A routine is turned into a flat list of steps, and `player.js` walks through it. That's why the tests can run a full workout in a few milliseconds.
- **Drawings are text.** A move is stored as a short line like `f12 80,90 95,110 90,135`, which means "a body-colored line, 12 wide, through these points". All 200 moves, with their tips, come to about 28 KB compressed.
- **Poses are calculated.** The tools place the hips, hands and feet, and work out where the knees and elbows have to be.
- **Ten minutes means ten minutes.** The ready-made routines are timed with the same code that runs the clock, and a test fails if one is more than 30 seconds off.
- **Search understands phrases and typos.** "Back of the thigh" finds hamstring moves and not back stretches. "Hamstirng" still works. "Butt" doesn't bring up the butterfly stretch.

| File                            | What's in it                                                                     |
| ------------------------------- | -------------------------------------------------------------------------------- |
| `js/app.js`                     | Connects the timer to the page                                                   |
| `js/plan.js`                    | Turns a routine into timed steps                                                 |
| `js/player.js`                  | The timer: start, pause, skip, back, wait for me                                 |
| `js/search.js`                  | The library search                                                               |
| `js/drawings.js`                | Turns drawing strings into pictures                                              |
| `js/sound.js`                   | Beeps and voice                                                                  |
| `js/store.js`                   | Saves routines in the browser                                                    |
| `js/library-dialog.js`          | The screen for finding and adding moves                                          |
| `js/programs-dialog.js`         | The screen for picking a 10-minute routine                                       |
| `js/week.js`                    | The day circles and the daily goal                                               |
| `js/edit-dialog.js`, `toast.js` | The Edit box, and the messages with an Undo button                               |
| `data/`                         | The 200 moves, the 20 stretch routines, 24 older drawings, and the sample people |
| `tools/`                        | Makes `data/moves.json` from the move lists and poses                            |
| `test/`                         | Tests for the timer, the search, the routines, the week and saving               |

## Known limits

- Routines and day circles are saved in one browser on one device. They don't sync between your phone and your computer.
- Adding a person, or building a routine of your own from nothing, means editing `data/starter.json`. There's no button for it yet.
- Keep the page open with the screen on. Phones can stop the timer and the voice when the screen locks.
- It needs a browser from 2024 or later.

## Safety

This is a timer, not medical advice. The tips are general, and no trainer or doctor has reviewed them. Stop if something hurts, and ask a professional if you have an injury or a condition.

## Privacy

Nothing you enter leaves your browser. There is no account and no tracking. The page loads its fonts from Google Fonts, so Google can see that a browser asked for them.

## How it was built

I came up with the idea, decided how it should work, and tested the version I use at home. The code, the exercise tips and the drawings were made with AI coding tools (Claude). One example of how that went: I noticed that five-second holds went silent in the middle, because the beeps only started at three. Now short holds tick every second.

This copy was reorganized for GitHub. The version I use at home saves its routines in a shared online database, and this one saves them in your browser.

## License

[MIT](LICENSE)
