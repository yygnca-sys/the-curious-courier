// The Curious Courier — game state, input, markers, timer and scoring.
import { LEVELS, SCORE } from './levels.js';
import { sceneSVG } from './art.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const boards = { left: $('board-left'), right: $('board-right') };
const params = new URLSearchParams(location.search);
const shotMode = params.get('shot'); // cover | cloud | reef | win (screenshot staging)

const state = {
  levelIndex: 0, found: new Set(), score: 0, combo: 1, hints: 3,
  seconds: 0, timerId: null, playing: false, mistakes: 0,
  cursor: { side: 'left', x: 400, y: 300 }, completed: new Set(),
  best: JSON.parse(localStorage.getItem('courier-best') || '{}'),
};

function level() { return LEVELS[state.levelIndex]; }
function remaining() { return level().differences.length - state.found.size; }
function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }

function toast(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._h);
  t._h = setTimeout(() => t.classList.remove('show'), 2100);
}

function renderTabs() {
  $('level-tabs').innerHTML = LEVELS.map((l, i) =>
    `<button class="level-tab ${i === state.levelIndex ? 'active' : ''} ${state.completed.has(i) ? 'done' : ''}"
       data-level="${i}">${l.station.replace('Station ', '')} · ${l.title}<small>${l.difficulty}</small></button>`).join('');
  document.querySelectorAll('.level-tab').forEach((b) =>
    b.addEventListener('click', () => { sfx.click(); startLevel(Number(b.dataset.level)); }));
}

function renderHUD() {
  $('level-kicker').textContent = `${level().station} · ${level().difficulty} · ${level().differences.length} differences`;
  $('level-title').textContent = level().title;
  $('remaining').textContent = remaining();
  $('score').textContent = state.score.toLocaleString();
  $('timer').textContent = fmt(state.seconds);
  $('combo').textContent = `×${state.combo}`;
  $('hints').textContent = state.hints;
  $('hint-btn').disabled = state.hints <= 0 || !state.playing;
  $('stamps').innerHTML = level().differences.map((d) =>
    `<div class="stamp ${state.found.has(d.id) ? 'found' : ''}" title="${state.found.has(d.id) ? d.label : 'not found yet'}">✉</div>`).join('');
}

function fxLayer(side) { return boards[side].querySelector('.fx-layer'); }

function drawMarker(side, diff) {
  const x = side === 'right' && diff.altX !== undefined ? diff.altX : diff.x;
  const y = side === 'right' && diff.altY !== undefined ? diff.altY : diff.y;
  const r = Math.max(40, diff.r * 0.92);
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = `
    <circle class="marker-ring shadow" cx="${x}" cy="${y}" r="${r}"/>
    <circle class="marker-ring" cx="${x}" cy="${y}" r="${r}"/>
    <g class="marker-badge" transform="translate(${x + r * 0.72} ${y - r * 0.72})">
      <circle r="17" fill="#b8f135" stroke="#2b1836" stroke-width="4"/>
      <path d="M-8 0 L-2 7 L9 -7" fill="none" stroke="#2b1836" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    ${Array.from({ length: 8 }, (_, i) => {
      const a = i * Math.PI / 4;
      return `<circle class="spark" cx="${x}" cy="${y}" r="5" fill="#ffc94d"
        style="--dx:${Math.cos(a) * 74}px;--dy:${Math.sin(a) * 74}px"/>`;
    }).join('')}`;
  fxLayer(side).appendChild(g);
}

function drawMiss(side, x, y) {
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.innerHTML = `<path class="miss-x" d="M${x - 15} ${y - 15} L${x + 15} ${y + 15} M${x + 15} ${y - 15} L${x - 15} ${y + 15}"/>`;
  fxLayer(side).appendChild(g);
  setTimeout(() => g.remove(), 750);
  boards[side].classList.remove('wobble');
  void boards[side].offsetWidth;
  boards[side].classList.add('wobble');
}

function addScore(n) { state.score = Math.max(0, state.score + n); }

function guess(side, x, y) {
  if (!state.playing) return;
  const hit = level().differences.find((d) => {
    if (state.found.has(d.id)) return false;
    const cx = side === 'right' && d.altX !== undefined ? d.altX : d.x;
    const cy = side === 'right' && d.altY !== undefined ? d.altY : d.y;
    const cx2 = d.x, cy2 = d.y; // moved items also count at their old home
    return Math.hypot(x - cx, y - cy) <= d.r || Math.hypot(x - cx2, y - cy2) <= d.r;
  });
  if (hit) {
    state.found.add(hit.id);
    const gained = SCORE.find + (state.combo - 1) * SCORE.comboStep;
    addScore(gained);
    state.combo += 1;
    sfx.find(state.combo);
    drawMarker('left', hit);
    drawMarker('right', hit);
    $('status-line').textContent = `✓ ${hit.label}  (+${gained})`;
    toast(`Found it! ${remaining()} left`);
    if (remaining() === 0) winLevel();
  } else {
    state.mistakes += 1;
    state.combo = 1;
    addScore(SCORE.miss);
    sfx.miss();
    drawMiss(side, x, y);
    $('status-line').textContent = 'Not there — the magic hides elsewhere. (−40)';
  }
  renderHUD();
}

function useHint() {
  if (!state.playing || state.hints <= 0) return;
  const left = level().differences.filter((d) => !state.found.has(d.id));
  if (!left.length) return;
  state.hints -= 1;
  addScore(SCORE.hint);
  sfx.hint();
  const d = left[Math.floor(Math.random() * left.length)];
  for (const side of ['left', 'right']) {
    const x = side === 'right' && d.altX !== undefined ? d.altX : d.x;
    const y = side === 'right' && d.altY !== undefined ? d.altY : d.y;
    const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    c.setAttribute('class', 'hint-pulse');
    c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', d.r + 26);
    fxLayer(side).appendChild(c);
    setTimeout(() => c.remove(), 2600);
  }
  $('status-line').textContent = 'A firefly circles something suspicious… (−60)';
  renderHUD();
}

function starsFor() {
  const par = level().parSeconds;
  if (state.seconds <= par && state.mistakes <= 2) return 3;
  if (state.seconds <= par * 1.7 && state.mistakes <= 6) return 2;
  return 1;
}

function winLevel() {
  state.playing = false;
  clearInterval(state.timerId);
  const bonus = Math.max(0, level().parSeconds - state.seconds) * SCORE.secondBonus;
  addScore(bonus);
  state.completed.add(state.levelIndex);
  const prev = state.best[level().id] || 0;
  if (state.score > prev) {
    state.best[level().id] = state.score;
    localStorage.setItem('courier-best', JSON.stringify(state.best));
  }
  sfx.win();
  const stars = starsFor();
  $('win-title').textContent = `${level().title} cleared!`;
  $('win-summary').textContent =
    `All ${level().differences.length} alterations found in ${fmt(state.seconds)} · ` +
    `${state.mistakes} wrong guesses · time bonus +${bonus} · score ${state.score.toLocaleString()}`;
  $('win-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  $('win-next').textContent = state.levelIndex < LEVELS.length - 1 ? 'Next station →' : 'Play again ↺';
  setTimeout(() => { $('win-overlay').hidden = false; }, 650);
  renderTabs(); renderHUD();
}

function startLevel(index, keepScore = false) {
  state.levelIndex = index;
  state.found = new Set();
  state.combo = 1; state.hints = 3; state.seconds = 0; state.mistakes = 0;
  if (!keepScore) state.score = 0;
  state.playing = true;
  $('win-overlay').hidden = true;
  boards.left.innerHTML = sceneSVG(level().id, false, 'L');
  boards.right.innerHTML = sceneSVG(level().id, true, 'R');
  $('status-line').textContent =
    `Find ${level().differences.length} differences. Click either postcard · H = hint · arrows + Enter work too`;
  clearInterval(state.timerId);
  if (!shotMode) {
    state.timerId = setInterval(() => { state.seconds += 1; $('timer').textContent = fmt(state.seconds); }, 1000);
  }
  renderTabs(); renderHUD();
}

function boardCoords(side, event) {
  const svg = boards[side].querySelector('svg');
  const rect = svg.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) / rect.width * 800,
    y: (event.clientY - rect.top) / rect.height * 600,
  };
}
for (const side of ['left', 'right']) {
  boards[side].addEventListener('click', (e) => {
    const { x, y } = boardCoords(side, e);
    state.cursor = { side, x, y };
    guess(side, x, y);
  });
}

function drawCursor() {
  document.querySelectorAll('.crosshair').forEach((el) => el.remove());
  const { side, x, y } = state.cursor;
  const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  g.setAttribute('class', 'crosshair');
  g.innerHTML = `<circle cx="${x}" cy="${y}" r="26"/><path d="M${x - 36} ${y} H${x - 14} M${x + 14} ${y} H${x + 36} M${x} ${y - 36} V${y - 14} M${x} ${y + 14} V${y + 36}"/>`;
  fxLayer(side).appendChild(g);
}

document.addEventListener('keydown', (e) => {
  if (e.target.closest('button') && (e.key === 'Tab' || e.key === 'Enter' || e.key === ' ')) return;
  const step = e.shiftKey ? 48 : 20;
  const c = state.cursor;
  if (e.key === 'ArrowLeft') c.x = Math.max(20, c.x - step);
  else if (e.key === 'ArrowRight') c.x = Math.min(780, c.x + step);
  else if (e.key === 'ArrowUp') c.y = Math.max(20, c.y - step);
  else if (e.key === 'ArrowDown') c.y = Math.min(580, c.y + step);
  else if (e.key === 'Tab') { e.preventDefault(); c.side = c.side === 'left' ? 'right' : 'left'; }
  else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); guess(c.side, c.x, c.y); return; }
  else if (e.key.toLowerCase() === 'h') { useHint(); return; }
  else if (e.key.toLowerCase() === 'm') { toggleSound(); return; }
  else return;
  e.preventDefault();
  drawCursor();
});

function toggleSound() {
  $('sound-btn').classList.toggle('off', sfx.toggle());
}
$('sound-btn').addEventListener('click', toggleSound);
$('hint-btn').addEventListener('click', useHint);
$('restart-btn').addEventListener('click', () => startLevel(state.levelIndex));
$('win-replay').addEventListener('click', () => startLevel(state.levelIndex));
$('win-next').addEventListener('click', () =>
  startLevel((state.levelIndex + 1) % LEVELS.length, state.levelIndex < LEVELS.length - 1));

// Screenshot staging: ?shot=cover|cloud|reef|win freezes a mid-game moment
// (markers on found differences, several still hidden, counter visible).
function stageShot() {
  const plan = {
    cover: { level: 0, found: ['roof-spot', 'bowtie', 'stamp'], score: 375, seconds: 64, combo: 4 },
    cloud: { level: 1, found: ['balloon', 'clock', 'monocle', 'emblem'], score: 820, seconds: 97, combo: 5 },
    reef: { level: 2, found: ['portholes', 'octohat', 'jelly', 'chest', 'seal'], score: 1240, seconds: 132, combo: 6 },
    win: { level: 0, found: LEVELS[0].differences.map((d) => d.id), score: 1180, seconds: 88, combo: 9 },
  }[shotMode];
  if (!plan) { startLevel(0); return; }
  startLevel(plan.level);
  state.score = plan.score; state.seconds = plan.seconds; state.combo = plan.combo;
  for (const id of plan.found) {
    const d = level().differences.find((x) => x.id === id);
    state.found.add(id);
    drawMarker('left', d);
    drawMarker('right', d);
  }
  $('status-line').textContent = shotMode === 'win'
    ? 'Every alteration found — postcard approved!'
    : `✓ ${level().differences.find((d) => d.id === plan.found[plan.found.length - 1]).label}`;
  if (shotMode === 'win') {
    state.playing = false;
    state.completed.add(0);
    $('win-title').textContent = 'Mushroom Mailroom cleared!';
    $('win-summary').textContent = 'All 9 alterations found in 1:28 · 1 wrong guess · time bonus +124 · score 1,180';
    $('win-stars').textContent = '★★★';
    $('win-overlay').hidden = false;
    renderTabs();
  }
  renderHUD();
}

if (shotMode) stageShot(); else startLevel(0);
