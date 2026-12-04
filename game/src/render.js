// The forge's face: every DOM update Syllable Smith makes, in one place. The game
// logic lives in forge.js; this file only turns its state into things a player sees.
import { ROUND_SECONDS, ROUNDS_PER_GAME } from './config.js';
import { builtWord, forgedCount } from './forge.js';

/** Every element render touches, gathered once at boot. */
export function collectElements() {
  const byId = (id) => document.getElementById(id);
  return {
    score: byId('score-value'),
    streak: byId('streak-value'),
    round: byId('round-value'),
    hints: byId('hints-value'),
    best: byId('best-value'),
    titleScreen: byId('screen-title'),
    playScreen: byId('screen-play'),
    roundEndScreen: byId('screen-roundend'),
    overScreen: byId('screen-over'),
    helpScreen: byId('screen-help'),
    clue: byId('clue-text'),
    wordLength: byId('word-length'),
    roundLabel: byId('round-label'),
    forgeSlots: byId('forge-slots'),
    message: byId('message-line'),
    tray: byId('tray-tiles'),
    fuseFill: byId('fuse-fill'),
    fuseText: byId('fuse-text'),
    forgeButton: byId('forge-button'),
    clearButton: byId('clear-button'),
    hintButton: byId('hint-button'),
    endTitle: byId('end-title'),
    endWord: byId('end-word'),
    endGain: byId('end-gain'),
    endNote: byId('end-note'),
    finalScore: byId('final-score'),
    finalForged: byId('final-forged'),
    finalStreak: byId('final-streak'),
    finalAccuracy: byId('final-accuracy'),
    reportList: byId('report-list'),
    status: byId('status'),
  };
}

/** The best score this browser remembers, or 0 when there is none. */
export function readBestScore() {
  try {
    return Number(window.localStorage.getItem('syllable-smith-best') ?? 0) || 0;
  } catch {
    return 0;
  }
}

/** Remember a new best score for this browser. */
export function writeBestScore(score) {
  try {
    window.localStorage.setItem('syllable-smith-best', String(score));
  } catch {
    // A browser that forgets is fine; the game plays on.
  }
}

/** Show one screen and hide the rest. Round-end and game-over are overlays: the
 *  play screen stays visible behind them, dimmed by the overlay's backdrop. */
function showScreen(elements, name) {
  const screens = {
    title: elements.titleScreen,
    play: elements.playScreen,
    roundEnd: elements.roundEndScreen,
    over: elements.overScreen,
  };
  for (const [key, screen] of Object.entries(screens)) {
    if (!screen) continue;
    const visible = key === name || (name === 'roundEnd' && key === 'play') || (name === 'over' && key === 'play');
    screen.hidden = !visible;
  }
}

/** The top bar: score, streak flame, round, hints left. */
function renderHud(game, elements) {
  elements.score.textContent = String(game.score);
  elements.streak.textContent = game.streak > 1 ? `🔥 ${game.streak}` : game.streak === 1 ? '🔥 1' : '—';
  elements.round.textContent = `${Math.min(game.roundIndex + 1, ROUNDS_PER_GAME)}/${ROUNDS_PER_GAME}`;
  elements.hints.textContent = String(game.hintsLeft);
  elements.best.textContent = String(Math.max(readBestScore(), game.score));
}

/** The fuse bar and its seconds, coloured urgent when it burns low. */
function renderFuse(game, elements) {
  const seconds = Math.max(0, Math.ceil(game.timeLeft));
  const fraction = Math.max(0, game.timeLeft / ROUND_SECONDS);
  elements.fuseFill.style.width = `${(fraction * 100).toFixed(1)}%`;
  elements.fuseFill.classList.toggle('urgent', game.timeLeft <= 10);
  elements.fuseText.textContent = `${seconds}s`;
}

/** The forge slots: placed syllables, then empty slots for the rest. */
function renderSlots(game, elements) {
  const slots = elements.forgeSlots;
  slots.innerHTML = '';
  const total = game.word ? game.word.syllables.length : 0;
  for (let index = 0; index < total; index += 1) {
    const tile = game.placed[index];
    const slot = document.createElement('button');
    slot.type = 'button';
    slot.className = 'slot' + (tile ? ' filled' : ' empty') + (tile && tile.hinted ? ' hinted' : '');
    slot.textContent = tile ? tile.text : '·';
    slot.setAttribute('aria-label', tile ? `Remove ${tile.text}` : 'Empty slot');
    if (tile) {
      slot.addEventListener('click', () => window.__smith.removePlaced(index));
    } else {
      slot.disabled = true;
    }
    slots.appendChild(slot);
  }
}

/** The tray of syllable tiles a player picks from. */
function renderTray(game, elements) {
  const tray = elements.tray;
  tray.innerHTML = '';
  game.tray.forEach((tile, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tile' + (tile.used ? ' used' : '');
    button.textContent = tile.text;
    button.disabled = tile.used;
    button.setAttribute('aria-label', `Syllable ${tile.text}`);
    button.addEventListener('click', () => window.__smith.place(index));
    tray.appendChild(button);
  });
}

/** The one-line message under the forge: hints, wrong guesses, silence. */
function renderMessage(game, elements) {
  elements.message.textContent = game.message;
  elements.message.className = `message ${game.messageKind}`;
}

/** The round in progress: clue, slots, tray, fuse and buttons. */
function renderPlay(game, elements) {
  elements.roundLabel.textContent = `Round ${game.roundIndex + 1} of ${ROUNDS_PER_GAME}`;
  elements.clue.textContent = game.word ? `“${game.word.clue}”` : '';
  elements.wordLength.textContent = game.word ? `${game.word.word.length} letters · ${game.word.syllables.length} pieces` : '';
  renderSlots(game, elements);
  renderTray(game, elements);
  renderMessage(game, elements);
  renderFuse(game, elements);
  elements.hintButton.disabled = game.hintsLeft <= 0 || game.placed.length >= (game.word ? game.word.syllables.length : 0);
  elements.hintButton.textContent = `💡 Hint (−25) · ${game.hintsLeft} left`;
  elements.forgeButton.disabled = game.placed.length === 0;
  elements.clearButton.disabled = game.placed.length === 0;
}

/** The panel between rounds: what was forged, what it earned, what comes next. */
function renderRoundEnd(game, elements) {
  const last = game.results[game.results.length - 1];
  const solved = last && last.solved;
  elements.endTitle.textContent = solved ? '⚒ FORGED!' : "⏰ Time's up!";
  elements.endWord.textContent = game.word ? game.word.word : '';
  elements.endGain.textContent = solved ? `+${game.lastGain} points` : 'No points this round';
  elements.endNote.textContent = solved
    ? (game.streak > 1 ? `Streak ×${game.streak} — the forge is hot!` : 'A fine word, well forged.')
    : `The word was ${game.word ? game.word.word : ''}. The next one awaits.`;
  elements.status.textContent = solved
    ? `Forged ${game.word.word} for ${game.lastGain} points.`
    : `Time ran out. The word was ${game.word.word}.`;
}

/** The smith's report: final score and every word of the game, kept or lost. */
function renderOver(game, elements) {
  const forged = forgedCount(game);
  elements.finalScore.textContent = String(game.score);
  elements.finalForged.textContent = `${forged} / ${ROUNDS_PER_GAME}`;
  elements.finalStreak.textContent = String(game.bestStreak);
  elements.finalAccuracy.textContent = `${Math.round((forged / ROUNDS_PER_GAME) * 100)}%`;
  if (game.score > readBestScore()) writeBestScore(game.score);
  const list = elements.reportList;
  list.innerHTML = '';
  game.results.forEach((result) => {
    const item = document.createElement('li');
    item.className = result.solved ? 'kept' : 'lost';
    const mark = document.createElement('span');
    mark.className = 'mark';
    mark.textContent = result.solved ? '✓' : '✗';
    const word = document.createElement('strong');
    word.textContent = result.word;
    const clue = document.createElement('span');
    clue.className = 'report-clue';
    clue.textContent = result.clue;
    const gain = document.createElement('span');
    gain.className = 'report-gain';
    gain.textContent = result.solved ? `+${result.gain}` : '+0';
    item.append(mark, word, clue, gain);
    list.appendChild(item);
  });
  elements.status.textContent = `Game over. You forged ${forged} of ${ROUNDS_PER_GAME} words for ${game.score} points.`;
}

/** Draw the whole game from its state: screen, HUD, and the screen's own parts. */
export function renderGame(game, elements) {
  renderHud(game, elements);
  if (game.screen === 'title') {
    showScreen(elements, 'title');
    elements.status.textContent = 'Syllable Smith. Press Start to play.';
  } else if (game.screen === 'play') {
    showScreen(elements, 'play');
    renderPlay(game, elements);
  } else if (game.screen === 'roundEnd') {
    showScreen(elements, 'roundEnd');
    // Keep the play screen behind the overlay showing this round as it was forged.
    renderPlay(game, elements);
    renderRoundEnd(game, elements);
  } else if (game.screen === 'over') {
    showScreen(elements, 'over');
    // Keep the play screen behind the overlay showing the last round.
    renderPlay(game, elements);
    renderOver(game, elements);
  }
}

/** A wrong guess shakes the forge, then settles. */
export function shakeForge(elements) {
  const slots = elements.forgeSlots;
  slots.classList.remove('shake');
  // Restart the animation by forcing a reflow between removing and adding.
  void slots.offsetWidth;
  slots.classList.add('shake');
}

/** Announce a built word for screen readers. */
export function announceBuilt(game, elements) {
  elements.status.textContent = `Built so far: ${builtWord(game) || 'nothing yet'}.`;
}
