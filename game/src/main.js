// The bootstrap of Syllable Smith: read the page's query (?shot=, ?seed=), wire the
// buttons and the keyboard, and run the fuse. The game itself lives in forge.js,
// its face in render.js, its sounds in sound.js.
import { ROUND_SECONDS } from './config.js';
import {
  clearPlaced,
  newGame,
  placeTile,
  removeTile,
  startGame,
  submitWord,
  tick,
  undoLast,
  useHint,
  nextRound,
} from './forge.js';
import {
  announceBuilt,
  collectElements,
  renderGame,
  shakeForge,
} from './render.js';
import {
  soundForge,
  soundHint,
  soundPlace,
  soundRemove,
  soundTick,
  soundWrong,
  toggleMuted,
} from './sound.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const seedParam = Number(params.get('seed'));
const seed = Number.isInteger(seedParam) && seedParam > 0 ? seedParam : Math.floor(Math.random() * 100000) + 1;
const shot = params.get('shot');
const game = newGame(seed);
const elements = collectElements();
let lastWholeSecond = ROUND_SECONDS;
let tickSoundAt = -1;

/** The actions the page's buttons and keys call, shared with render.js. */
window.__smith = {
  place(trayIndex) {
    if (placeTile(game, trayIndex)) {
      soundPlace();
      announceBuilt(game, elements);
      renderGame(game, elements);
    }
  },
  removePlaced(placedIndex) {
    if (removeTile(game, placedIndex)) {
      soundRemove();
      announceBuilt(game, elements);
      renderGame(game, elements);
    }
  },
};

function wireButtons() {
  const byId = (id) => document.getElementById(id);
  byId('start-button').addEventListener('click', () => {
    soundPlace();
    startGame(game);
    renderGame(game, elements);
  });
  byId('again-button').addEventListener('click', () => {
    soundPlace();
    startGame(game);
    renderGame(game, elements);
  });
  byId('next-button').addEventListener('click', () => {
    soundPlace();
    nextRound(game);
    renderGame(game, elements);
  });
  byId('forge-button').addEventListener('click', () => {
    if (submitWord(game)) {
      soundForge();
    } else {
      soundWrong();
      shakeForge(elements);
    }
    renderGame(game, elements);
  });
  byId('clear-button').addEventListener('click', () => {
    clearPlaced(game);
    soundRemove();
    renderGame(game, elements);
  });
  byId('hint-button').addEventListener('click', () => {
    if (useHint(game)) {
      soundHint();
      renderGame(game, elements);
    }
  });
  byId('mute-button').addEventListener('click', (event) => {
    const muted = toggleMuted();
    event.currentTarget.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
    event.currentTarget.setAttribute('aria-pressed', String(!muted));
  });
  byId('help-button').addEventListener('click', () => {
    elements.helpScreen.hidden = false;
  });
  byId('close-help-button').addEventListener('click', () => {
    elements.helpScreen.hidden = true;
  });
  byId('screen-help').addEventListener('click', (event) => {
    if (event.target === elements.helpScreen) elements.helpScreen.hidden = true;
  });
}

/** The keyboard: digits pick tray tiles, Backspace lifts one, Enter forges. */
function wireKeyboard() {
  document.addEventListener('keydown', (event) => {
    if (game.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startGame(game);
      renderGame(game, elements);
      return;
    }
    if (game.screen === 'roundEnd' && event.key === 'Enter') {
      event.preventDefault();
      nextRound(game);
      renderGame(game, elements);
      return;
    }
    if (game.screen === 'over' && event.key === 'Enter') {
      event.preventDefault();
      startGame(game);
      renderGame(game, elements);
      return;
    }
    if (game.screen !== 'play') return;
    if (event.key >= '1' && event.key <= '9') {
      const trayIndex = Number(event.key) - 1;
      if (game.tray[trayIndex] && !game.tray[trayIndex].used) {
        window.__smith.place(trayIndex);
      }
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      if (undoLast(game)) {
        soundRemove();
        renderGame(game, elements);
      }
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (submitWord(game)) soundForge();
      else {
        soundWrong();
        shakeForge(elements);
      }
      renderGame(game, elements);
    } else if (event.key === 'h' || event.key === 'H') {
      if (useHint(game)) {
        soundHint();
        renderGame(game, elements);
      }
    }
  });
}

/** The fuse: burn it while a round plays, ticking as the seconds fall. */
function runFuse() {
  let previous = performance.now();
  function frame(now) {
    const elapsed = (now - previous) / 1000;
    previous = now;
    if (game.screen === 'play' && !shot) {
      const wasOver = tick(game, elapsed);
      const whole = Math.ceil(game.timeLeft);
      if (whole !== lastWholeSecond) {
        lastWholeSecond = whole;
        if (whole <= 10 && whole > 0 && whole !== tickSoundAt) {
          tickSoundAt = whole;
          soundTick();
        }
      }
      if (wasOver) {
        soundWrong();
        renderGame(game, elements);
      } else {
        elements.fuseFill.style.width = `${(Math.max(0, game.timeLeft) / ROUND_SECONDS) * 100}%`;
        elements.fuseText.textContent = `${Math.max(0, Math.ceil(game.timeLeft))}s`;
        elements.fuseFill.classList.toggle('urgent', game.timeLeft <= 10);
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

wireButtons();
wireKeyboard();
if (shot) stageShot(shot, game);
renderGame(game, elements);
runFuse();
