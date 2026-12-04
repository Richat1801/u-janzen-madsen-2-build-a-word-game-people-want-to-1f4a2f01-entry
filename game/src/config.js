// The numbers that tune Syllable Smith: rounds, the fuse, the points and the hints.
// One place holds them so the rules can be read at a glance.
export const ROUNDS_PER_GAME = 10;
export const ROUND_SECONDS = 45;
export const DECOY_COUNT = 2;
export const HINTS_PER_GAME = 3;
export const HINT_COST = 25;
export const WRONG_COST = 10;
export const BASE_POINTS = 100;
export const POINTS_PER_SYLLABLE = 25;
export const POINTS_PER_SECOND_LEFT = 4;
export const POINTS_PER_STREAK = 15;
// The mix of tiers across the ten rounds: easy first, hard last.
export const ROUND_TIERS = [1, 1, 1, 2, 2, 2, 2, 3, 3, 3];
// The fuse turns urgent under this many seconds.
export const FUSE_URGENT_SECONDS = 10;
