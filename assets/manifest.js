// Every picture and sound in the game is listed here.
// To upgrade one: replace the file, or point its line at a new file (svg, png, webp / wav, mp3).
const ASSETS = {
  cat: {
    // What the cat looks like after 0, 1, 2 and 3 hits. Hit 4 makes it mad.
    sleepPoses: ['assets/cat/asleep.svg', 'assets/cat/asleep.svg', 'assets/cat/hit-2.svg', 'assets/cat/hit-3.svg'],
    mad: 'assets/cat/mad.svg',
    boss: 'assets/cat/boss.svg',
    run: 'assets/cat/run.svg',
    zzz: 'assets/cat/zzz.svg',
  },
  scene: {
    room: 'assets/scene/room.svg',
    outside: 'assets/scene/outside.svg',
    hand: 'assets/scene/hand.svg',
    butterfly: 'assets/scene/butterfly.svg',
  },
  // Add a line to add a fruit. "sound" plays when it is thrown.
  fruits: [
    { img: 'assets/fruit/apple.svg', splat: 'assets/splat/red.svg', sound: 'throw' },
    { img: 'assets/fruit/orange.svg', splat: 'assets/splat/orange.svg', sound: 'throw' },
    { img: 'assets/fruit/watermelon.svg', splat: 'assets/splat/red.svg', sound: 'throw' },
    { img: 'assets/fruit/strawberry.svg', splat: 'assets/splat/red.svg', sound: 'throw' },
    { img: 'assets/fruit/grapes.svg', splat: 'assets/splat/purple.svg', sound: 'throw' },
  ],
  chickenBanana: { img: 'assets/fruit/chicken-banana.svg', splat: 'assets/splat/yellow.svg', sound: 'bawk', chicken: true },
  // Music files are one bar (4 beats) long and take turns. New music must match bpm.
  bpm: 100,
  music: { sleep: ['music-sleep-a', 'music-sleep-b'], boss: ['music-boss-a', 'music-boss-b'] },
  sounds: Object.fromEntries(
    ['music-sleep-a', 'music-sleep-b', 'music-boss-a', 'music-boss-b', 'throw', 'hit', 'splat', 'bawk', 'snore', 'huh', 'growl', 'meow', 'win']
      .map(name => [name, `assets/sound/${name}.wav`])),
};
