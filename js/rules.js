// The numbers that decide how the game feels.
const RULES = {
  sleepHits: 4,          // per player
  bossHits: 10,          // per player
  sleepWindow: 0.16,     // seconds early or late that still counts
  bossWindow: 0.26,      // the boss is bigger, so timing can be less perfect
  chickenChance: 0.15,   // how often a chicken banana sneaks in
  wakeChance: 0.4,       // each bar, chance that the Zzz stops (always at least once before the last hit)
  minSleepBars: 2,       // the cat always sleeps at least this long first
  maxAwakeBars: 2,
  bossThrowsEvery: 2,    // bars between fruits thrown back
  splatSeconds: 2.5,
};
