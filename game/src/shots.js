// The screenshot scenes behind ?shot=howto|play|solved|results. Each one plays the
// real rules forward from a fresh game with a fixed seed, steered by a simple
// autopilot (lay the correct syllables in order, strike the forge), so every frame
// is what a short game really looks like and the same seed always gives the same
// frame. The fuse is frozen in these scenes, so the frame never depends on timing.
import { startGame, placeTile, submitWord, nextRound } from './forge.js';

/** Lay the next correct syllable of the current word into the forge. */
function placeNextCorrect(game) {
  const next = game.word.syllables[game.placed.length];
  const trayIndex = game.tray.findIndex((tile) => tile.correct && tile.text === next && !tile.used);
  if (trayIndex === -1) return false;
  return placeTile(game, trayIndex);
}

/** Play the current round to a forge: every correct syllable, then the strike. */
function forgeCurrentRound(game) {
  while (game.placed.length < game.word.syllables.length) {
    if (!placeNextCorrect(game)) return false;
  }
  return submitWord(game);
}

/**
 * Set `game` to the named scene and return the seed it used. Any other name is the
 * title screen. The fuse is frozen at a readable value for the play scene.
 */
export function stageShot(name, game) {
  if (name === 'play') {
    startGame(game);
    placeNextCorrect(game);
    placeNextCorrect(game);
    game.timeLeft = 32;
    return game.seed;
  }
  if (name === 'solved') {
    startGame(game);
    forgeCurrentRound(game);
    game.timeLeft = 21;
    return game.seed;
  }
  if (name === 'results') {
    startGame(game);
    let guard = 0;
    while (game.screen !== 'over' && guard < 40) {
      guard += 1;
      if (!forgeCurrentRound(game)) break;
      game.timeLeft = 18;
      if (game.screen === 'roundEnd') nextRound(game);
    }
    return game.seed;
  }
  return game.seed;
}
