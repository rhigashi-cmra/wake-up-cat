{
const $ = id => document.getElementById(id);
const BEAT = 60 / ASSETS.bpm;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pick = list => list[Math.floor(Math.random() * list.length)];
const nextFruit = () => Math.random() < RULES.chickenChance ? ASSETS.chickenBanana : pick(ASSETS.fruits);
const stage = $('stage'), lights = [...$('lights').children];

const loaded = {};  // pictures kept ready to use, by file name
let g = null;       // the game being played, or null on the menu
let lastPlayers = 1, paused = false, starting = false;

function show(screen) { // menu | play | end
  stage.dataset.screen = screen;
  $('room').src = screen === 'end' ? ASSETS.scene.outside : ASSETS.scene.room;
}
function say(text) { $('say').textContent = text; }

async function start(players) {
  if (starting) return;
  starting = true; lastPlayers = players;
  try { await Promise.all([Sound.unlock(), picturesReady]); } catch { $('oops').hidden = false; starting = false; return; }
  starting = false;
  clear();
  g = {
    players, phase: 'sleep', hits: 0, asleep: true, changedAt: -9, sleepBars: 0, awakeBars: 0, warned: false,
    t0: Sound.ac.currentTime + 0.5, musicBar: 0, beat: -1, bossBar: Infinity,
    hands: [...Array(players)].map(() => ({ bar: -1, fruit: nextFruit() })), thrown: 0, chickens: 0,
  };
  stage.dataset.players = players;
  show('play'); setPhase('sleep'); setAsleep(true); drawCat(); drawPips(); g.hands.forEach((_, p) => drawHand(p));
  say('Listen, then throw on 2!');
  g.timer = setInterval(scheduleMusic, 25);
  requestAnimationFrame(frame);
}
function clear() {
  if (g) clearInterval(g.timer);
  g = null; paused = false; $('pause').hidden = true;
  Sound.stopAll(); $('fly').replaceChildren(); document.querySelectorAll('.splat').forEach(s => s.remove());
  lights.forEach(l => l.classList.remove('on'));
}
function menu() { clear(); show('menu'); }

// ---- the beat ----
function scheduleMusic() {
  if (!g || paused) return;
  while (g.t0 + g.musicBar * 4 * BEAT < Sound.ac.currentTime + 0.15) {
    const set = ASSETS.music[g.phase === 'sleep' ? 'sleep' : 'boss'];
    Sound.play(set[g.musicBar % set.length], g.t0 + g.musicBar * 4 * BEAT);
    g.musicBar++;
  }
}
function frame() {
  if (!g) return;
  if (!paused) {
    const x = (Sound.now() - g.t0) / BEAT, now = Math.floor(x);
    while (g && g.beat < now) onBeat(++g.beat);
    if (!g) return;
    lights.forEach((l, i) => l.classList.toggle('on', x >= 0 && now % 4 === i && x - now < 0.6));
  }
  requestAnimationFrame(frame);
}
function onBeat(beat) {
  if (beat < 0) return;
  const bar = Math.floor(beat / 4), count = beat % 4 + 1;
  if (count === 1) {
    if (g.phase === 'intro' && bar >= g.bossBar) { setPhase('boss'); say('Throw on 2!'); }
    g.hands.forEach((h, p) => { if (!h.fruit) { h.fruit = nextFruit(); drawHand(p); } });
  }
  if (g.phase === 'sleep' && count === 3) napCheck(beat);
  if (g.phase === 'boss' && count === 4 && (bar - g.bossBar) % RULES.bossThrowsEvery === 0) bossThrow();
}
// The Zzz stops or starts on beat 3, so there is always time to notice before the next throw.
function napCheck(beat) {
  if (g.asleep) {
    g.sleepBars++;
    const mustWake = !g.warned && g.hits >= (RULES.sleepHits - 1) * g.players;
    if (mustWake || (g.sleepBars >= RULES.minSleepBars && Math.random() < RULES.wakeChance)) {
      setAsleep(false); g.changedAt = g.t0 + beat * BEAT; g.awakeBars = 1 + Math.floor(Math.random() * RULES.maxAwakeBars);
      Sound.play('huh');
      say(g.warned ? '' : 'No Zzz! Wait until it sleeps again.'); g.warned = true;
    } else Sound.play('snore');
  } else if (--g.awakeBars <= 0) {
    setAsleep(true); g.sleepBars = 0; Sound.play('snore'); say('');
  }
}

// ---- throwing ----
function toss(p) {
  if (!g || paused || !['sleep', 'boss'].includes(g.phase)) return;
  const time = Sound.now(), x = (time - g.t0) / BEAT;
  if (x < 0) return;
  const bar = Math.floor(x / 4), hand = g.hands[p];
  if (!hand.fruit || hand.bar === bar) return; // one throw per bar
  const off = (x - (bar * 4 + 1)) * BEAT;
  const hit = Math.abs(off) <= (g.phase === 'boss' ? RULES.bossWindow : RULES.sleepWindow);
  // A throw that is only just late for the Zzz stopping is forgiven.
  const oops = g.phase === 'sleep' && !g.asleep && time - g.changedAt > 0.25;
  const fruit = hand.fruit, game = g, phase = g.phase;
  hand.bar = bar; hand.fruit = null; drawHand(p);
  g.thrown++; if (fruit.chicken) g.chickens++;
  Sound.play(fruit.sound);
  flyFruit(fruit, p, hit || oops, () => {
    if (g !== game || g.phase !== phase) return;
    if (oops) return makeMad("It wasn't asleep! Now it's mad!");
    if (!hit) return say(off < 0 ? 'Too early!' : 'Too late!');
    g.hits++; Sound.play('hit'); bump(); say(pick(['Bonk!', 'Splat!', 'Got it!', 'Nice one!'])); drawPips();
    if (g.phase === 'sleep') {
      if (g.hits >= RULES.sleepHits * g.players) makeMad('BOSS CAT!'); else drawCat();
    } else if (g.hits >= RULES.bossHits * g.players) win();
  });
}
function makeMad(text) {
  g.hits = 0; setAsleep(false); setPhase('intro');
  g.bossBar = Math.floor(g.beat / 4) + 2;
  drawCat(); drawPips(); say(text); Sound.play('growl');
}
function setPhase(phase) { g.phase = phase; stage.dataset.phase = phase; if (phase === 'boss') drawCat(); }
function setAsleep(yes) { g.asleep = yes; stage.dataset.asleep = yes; }

// The boss aims at the beat lights. The fruit lands around beat 1, so players must listen for beat 2.
function bossThrow() {
  const fruit = nextFruit(), game = g;
  if (!calm) $('catImg').animate([{ transform: 'none' }, { transform: 'rotate(-9deg)' }, { transform: 'none' }], 300);
  Sound.play(fruit.sound);
  fly(fruit.img, center($('cat')), center($('lights')), 0.5, 2, 480, () => {
    if (g !== game || g.phase !== 'boss') return;
    const s = picture(fruit.splat);
    s.className = 'splat';
    s.style.animationDuration = RULES.splatSeconds + 's';
    s.onanimationend = () => s.remove();
    $('lights').append(s); // inside the lights, so it always covers them
    Sound.play('splat');
  });
}
function win() {
  const { thrown, chickens } = g;
  clear(); show('end'); Sound.play('meow'); Sound.play('win', Sound.ac.currentTime + 0.4);
  $('count').textContent = `You threw ${thrown} fruits` + (chickens ? `, and ${chickens} ${chickens === 1 ? 'was a chicken banana' : 'were chicken bananas'}!` : '.');
  $('again').focus({ preventScroll: true });
}

// ---- drawing ----
// Holding on to every loaded picture stops Safari from dropping it and loading it again mid-game.
function picture(src) {
  if (loaded[src]) return loaded[src].cloneNode();
  const i = new Image(); i.src = src; i.alt = '';
  return i;
}
function drawCat() {
  const pose = Math.min(ASSETS.cat.sleepPoses.length - 1, Math.floor(g.hits / g.players));
  $('catImg').src = g.phase === 'boss' ? ASSETS.cat.boss : g.phase === 'intro' ? ASSETS.cat.mad : ASSETS.cat.sleepPoses[pose];
}
function drawPips() {
  const total = (g.phase === 'sleep' ? RULES.sleepHits : RULES.bossHits) * g.players;
  $('pips').innerHTML = [...Array(total)].map((_, i) => `<i class="${i < g.hits ? 'full' : ''}"></i>`).join('');
  $('pips').setAttribute('aria-label', `${g.hits} of ${total} hits`);
}
function drawHand(p) {
  const img = $('held' + p), f = g.hands[p].fruit;
  img.hidden = !f; if (f) img.src = f.img;
}
function bump() {
  if (!calm) $('catImg').animate([{ transform: 'none' }, { transform: 'translateY(-12%) scale(1.05,.92)' }, { transform: 'none' }], 240);
}
function center(el) {
  const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
  return { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, w: a.width };
}
function flyFruit(fruit, p, hit, done) {
  const from = center($('hand' + p)), cat = center($('cat')), side = p === 0 ? -1 : 1;
  const to = hit ? { x: cat.x - cat.w * 0.2, y: cat.y } : { x: cat.x + side * cat.w * 0.75, y: cat.y - cat.w * 0.45 };
  fly(fruit.img, from, to, 1.3, hit ? 0.7 : 0.4, 200, done);
}
function fly(src, from, to, s0, s1, ms, done) {
  const i = picture(src); $('fly').append(i);
  const at = (q, s, r) => `translate(${q.x}px,${q.y}px) translate(-50%,-50%) scale(${s}) rotate(${r}deg)`;
  const a = i.animate([{ transform: at(from, s0, 0) }, { transform: at(to, s1, calm ? 0 : 300) }], { duration: ms, fill: 'forwards' });
  a.onfinish = () => { i.remove(); done(); };
}

// ---- controls ----
function setPaused(yes) {
  if (!g || paused === yes) return;
  paused = yes; $('pause').hidden = !yes;
  if (yes) { Sound.ac.suspend(); $('resume').focus({ preventScroll: true }); } else Sound.ac.resume();
}
const click = (id, fn) => $(id).addEventListener('click', e => { e.currentTarget.blur(); fn(); });
click('one', () => start(1)); click('two', () => start(2));
click('again', () => start(lastPlayers)); click('toMenu', menu);
click('pauseBtn', () => setPaused(true)); click('resume', () => setPaused(false)); click('quit', () => { Sound.ac.resume(); menu(); });
click('mute', () => { Sound.setMuted(!Sound.muted); $('mute').textContent = Sound.muted ? 'Sound on' : 'Sound off'; });

stage.addEventListener('pointerdown', e => {
  if (!g || e.target.closest('button,#pause')) return;
  const b = stage.getBoundingClientRect();
  toss(g.players === 2 && e.clientX - b.left > b.width / 2 ? 1 : 0);
});
addEventListener('keydown', e => {
  if (!g) return;
  if (e.code === 'Escape') return setPaused(!paused);
  if (paused || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
  if (g.players === 1 ? e.code === 'Space' : e.code === 'KeyA') { e.preventDefault(); toss(0); }
  else if (g.players === 2 && e.code === 'KeyL') { e.preventDefault(); toss(1); }
});
document.addEventListener('visibilitychange', () => { if (document.hidden) setPaused(true); });
stage.addEventListener('contextmenu', e => e.preventDefault());

// ---- set up ----
document.querySelectorAll('[data-art]').forEach(el => {
  const [group, name] = el.dataset.art.split('.'); el.src = name ? ASSETS[group][name] : ASSETS[group].img;
});
$('catImg').src = ASSETS.cat.sleepPoses[0];
[...ASSETS.cat.sleepPoses, ASSETS.cat.mad, ASSETS.cat.boss, ASSETS.cat.run, ASSETS.scene.outside,
  ...[...ASSETS.fruits, ASSETS.chickenBanana].flatMap(f => [f.img, f.splat])].forEach(src => { loaded[src] = picture(src); });
// The game waits for its pictures, but not forever if one is missing or slow.
const picturesReady = Promise.race([
  Promise.all(Object.values(loaded).map(i => i.decode().catch(() => {}))),
  new Promise(done => setTimeout(done, 5000)),
]);
Sound.preload();
show('menu');
}
