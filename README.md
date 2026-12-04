[![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Richat1801/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Richat1801/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01-entry/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# ⚒️ Syllable Smith — forge words from their clues

An entry for the [make.fun bounty “Build a Word Game People Want to Play”](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
($100 prize pool, top 10 places). Referral code: `dss38k9p`.

## The twist

Words are not guessed here — they are **forged**. Every round gives you a clue
(a definition, never the word itself) and a tray of loose syllable pieces: the
word's own syllables, shuffled, plus **two decoy pieces** that sound right but
belong to other words. Lay the pieces in the right order, strike the forge, and
the word is yours.

## How to play

1. **Read the clue** — one riddle per round, 10 rounds per game.
2. **Forge the word** — click syllable tiles (or press `1`–`9`) to lay them in the
   forge in order. Click a laid piece to lift it back; `Backspace` lifts the last one.
3. **Beat the fuse** — 45 seconds a round. Points: 100 base + 25 per syllable +
   4 per second left + 15 per streak point. A wrong strike costs 10 points and
   breaks your streak.
4. **Hints** — `H` lays the next correct piece for −25 points (3 per game).

72 original words with hand-written clues, easy two-syllable words first,
four-syllable monsters last. No two games deal the same words.

## Play it

No install, no network — just static files under `game/`:

```sh
node serve.ts        # or any static server over game/
# open http://localhost:8080
```

Or open `game/index.html` directly from any static file server. Keyboard and
mouse both work; sounds are synthesized in the browser (Web Audio, no files)
and can be muted.

## Layout

- `game/index.html` — page shell: title, clue card, forge, tray, overlays
- `game/styles.css` — the forge look (charcoal, ember amber, cream type)
- `game/src/config.js` — the numbers: rounds, fuse, points, hints
- `game/src/words.js` — the 72 words, clues and syllable splits
- `game/src/forge.js` — the game rules and state (no DOM)
- `game/src/render.js` — every DOM update
- `game/src/sound.js` — synthesized Web Audio tones
- `game/src/shots.js` — screenshot scenes (`?shot=howto|play|solved|results`)
- `game/src/main.js` — bootstrap: buttons, keyboard, fuse
- `main.ts` — the hand-in program: copies `game/` + `screenshots/` to `/output`
  and writes `dossier.json` with the vendored make.fun library
- `screenshots/` — 4 real renders of the game's own code in desktop Chrome

## License

MIT — see [LICENSE](LICENSE).
