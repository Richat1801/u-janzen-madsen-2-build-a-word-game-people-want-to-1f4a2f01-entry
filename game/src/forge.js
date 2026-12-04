// The forge itself: the state of one game of Syllable Smith and the rules that move
// it. No DOM lives here — render.js draws whatever this state says — so the same
// rules drive the player's game and the screenshot scenes in shots.js.
import {
  BASE_POINTS,
  DECOY_COUNT,
  HINTS_PER_GAME,
  HINT_COST,
  POINTS_PER_SECOND_LEFT,
  POINTS_PER_STREAK,
  POINTS_PER_SYLLABLE,
  ROUNDS_PER_GAME,
  ROUND_SECONDS,
  ROUND_TIERS,
  WRONG_COST,
} from './config.js';
import { WORDS, decoySyllables, wordsOfTier } from './words.js';

/** A small seeded random source, so one seed always deals the same game. */
export function mulberry32(seed) {
  let state = seed >>> 0;
  return function random() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** A fresh game: ten words dealt by tier, shuffled tray order, fuse full. */
export function newGame(seed) {
  const random = mulberry32(seed);
  const order = [];
  const used = new Set();
  for (let round = 0; round < ROUNDS_PER_GAME; round += 1) {
    const tier = ROUND_TIERS[round];
    const pool = wordsOfTier(tier).filter((entry) => !used.has(entry.word));
    const pick = pool[Math.floor(random() * pool.length)];
    used.add(pick.word);
    order.push(pick);
  }
  return {
    seed,
    random,
    screen: 'title',
    roundIndex: 0,
    order,
    word: null,
    tray: [],
    placed: [],
    timeLeft: ROUND_SECONDS,
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintsLeft: HINTS_PER_GAME,
    message: '',
    messageKind: '',
    lastGain: 0,
    results: [],
    over: false,
  };
}

/** Shuffle a copy of `items` with the game's own random source. */
function shuffled(game, items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(game.random() * (index + 1));
    [copy[index], copy[other]] = [copy[other], copy[index]];
  }
  return copy;
}

/** Deal the current round: the word's syllables plus decoys, shuffled. */
export function startRound(game) {
  const entry = game.order[game.roundIndex];
  game.word = entry;
  const decoys = decoySyllables(entry, entry.tier, game.random);
  const tiles = entry.syllables.map((text) => ({ text, correct: true, used: false, hinted: false }));
  for (const text of decoys.slice(0, DECOY_COUNT)) tiles.push({ text, correct: false, used: false, hinted: false });
  game.tray = shuffled(game, tiles);
  game.placed = [];
  game.timeLeft = ROUND_SECONDS;
  game.message = '';
  game.messageKind = '';
  game.lastGain = 0;
  game.screen = 'play';
}

/** Begin a game from its title screen. */
export function startGame(game) {
  game.roundIndex = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.hintsLeft = HINTS_PER_GAME;
  game.results = [];
  game.over = false;
  startRound(game);
}

/** The word the player has built so far, as one string. */
export function builtWord(game) {
  return game.placed.map((tile) => tile.text).join('');
}

/** Lay one tray tile into the forge. Returns false when the tile is already used. */
export function placeTile(game, trayIndex) {
  if (game.screen !== 'play') return false;
  const tile = game.tray[trayIndex];
  if (!tile || tile.used) return false;
  tile.used = true;
  game.placed.push(tile);
  game.message = '';
  return true;
}

/** Lift one placed tile back to the tray. */
export function removeTile(game, placedIndex) {
  if (game.screen !== 'play') return false;
  const tile = game.placed[placedIndex];
  if (!tile) return false;
  tile.used = false;
  game.placed.splice(placedIndex, 1);
  game.message = '';
  return true;
}

/** Take the last placed tile back. */
export function undoLast(game) {
  return removeTile(game, game.placed.length - 1);
}

/** Clear every placed tile back to the tray. */
export function clearPlaced(game) {
  while (game.placed.length > 0) removeTile(game, game.placed.length - 1);
}

/** The points a correct forge earns right now: base, length, time left, streak. */
export function pointsFor(game) {
  const seconds = Math.max(0, Math.ceil(game.timeLeft));
  return (
    BASE_POINTS +
    POINTS_PER_SYLLABLE * game.word.syllables.length +
    POINTS_PER_SECOND_LEFT * seconds +
    POINTS_PER_STREAK * game.streak
  );
}

/** Strike the forge: judge the built word. True when the word was forged. */
export function submitWord(game) {
  if (game.screen !== 'play') return false;
  if (game.placed.length === 0) {
    game.message = 'Lay some syllables in the forge first.';
    game.messageKind = 'hint';
    return false;
  }
  if (builtWord(game) === game.word.word) {
    const gain = pointsFor(game);
    game.score += gain;
    game.lastGain = gain;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.results.push({ word: game.word.word, clue: game.word.clue, solved: true, gain });
    game.screen = 'roundEnd';
    game.message = '';
    return true;
  }
  game.score = Math.max(0, game.score - WRONG_COST);
  game.streak = 0;
  game.message = `Not quite — that spells ${builtWord(game)}. Try again (−${WRONG_COST} pts).`;
  game.messageKind = 'wrong';
  return false;
}

/** Spend a hint: lay the next correct syllable in place for a fee. */
export function useHint(game) {
  if (game.screen !== 'play' || game.hintsLeft <= 0) return false;
  const next = game.word.syllables[game.placed.length];
  if (next === undefined) return false;
  const tile = game.tray.find((candidate) => candidate.correct && candidate.text === next && !candidate.used);
  if (!tile) return false;
  tile.used = true;
  tile.hinted = true;
  game.placed.push(tile);
  game.hintsLeft -= 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.message = `Hint: the next piece is ${next} (−${HINT_COST} pts).`;
  game.messageKind = 'hint';
  return true;
}

/** Let the fuse burn. Returns true the moment a round runs out of time. */
export function tick(game, seconds) {
  if (game.screen !== 'play') return false;
  game.timeLeft -= seconds;
  if (game.timeLeft > 0) return false;
  game.timeLeft = 0;
  game.streak = 0;
  game.results.push({ word: game.word.word, clue: game.word.clue, solved: false, gain: 0 });
  game.message = '';
  game.screen = 'roundEnd';
  return true;
}

/** Move on: the next round, or the smith's report when the tenth is done. */
export function nextRound(game) {
  if (game.screen !== 'roundEnd') return;
  game.roundIndex += 1;
  if (game.roundIndex >= ROUNDS_PER_GAME) {
    game.screen = 'over';
    game.over = true;
    return;
  }
  startRound(game);
}

/** How many words the smith forged, of the ten. */
export function forgedCount(game) {
  return game.results.filter((result) => result.solved).length;
}

/** Every word in the game, for the report screen. */
export function allWords() {
  return WORDS;
}
