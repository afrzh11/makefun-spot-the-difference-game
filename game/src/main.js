// Warung Senja — spot the difference.
// Click a difference on either picture; green rings mark found ones on both.
'use strict';

const $ = id => document.getElementById(id);
const left = $('left'), right = $('right');
const params = new URLSearchParams(location.search);

const state = {
  level: 0, found: new Set(), mistakes: 0, hints: 3, score: 0,
  seconds: 0, timer: null, over: false, hintIdx: -1, hintUntil: 0,
  marks: [], // transient miss X marks {x,y,until}
  done: new Set(),
};

function level() { return LEVELS[state.level]; }

function buildLevelButtons() {
  $('levels').innerHTML = '';
  LEVELS.forEach((lv, i) => {
    const b = document.createElement('button');
    b.innerHTML = `${state.done.has(i) ? '✓ ' : ''}${lv.name.split('·')[0].trim()}<small>${lv.name.split('·')[1].trim()} · ${lv.diffs.length} differences</small>`;
    b.className = (i === state.level ? 'active' : '') + (state.done.has(i) ? ' done' : '');
    b.onclick = () => startLevel(i);
    $('levels').appendChild(b);
  });
}

function drawPanel(canvas, changed) {
  const c = canvas.getContext('2d');
  c.clearRect(0, 0, 560, 420);
  level().draw(c, changed);
  // found markers on BOTH panels
  for (const i of state.found) {
    const d = level().diffs[i];
    c.strokeStyle = '#1fae54'; c.lineWidth = 5;
    c.beginPath(); c.arc(d.x, d.y, d.r * .72, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.9)'; c.lineWidth = 2;
    c.beginPath(); c.arc(d.x, d.y, d.r * .72 + 4, 0, 7); c.stroke();
    const bx = d.x + d.r * .72 * .72, by = d.y - d.r * .72 * .72;
    c.fillStyle = '#1fae54'; c.beginPath(); c.arc(bx, by, 11, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = 3; c.lineCap = 'round';
    c.beginPath(); c.moveTo(bx - 5, by); c.lineTo(bx - 1.5, by + 4.5); c.lineTo(bx + 6, by - 5); c.stroke();
  }
  // hint pulse
  if (state.hintIdx >= 0 && performance.now() < state.hintUntil) {
    const d = level().diffs[state.hintIdx];
    const p = 1 + .16 * Math.sin(performance.now() / 130);
    c.strokeStyle = '#ffd166'; c.lineWidth = 5; c.setLineDash([10, 7]);
    c.beginPath(); c.arc(d.x, d.y, d.r * .85 * p, 0, 7); c.stroke(); c.setLineDash([]);
  }
  // miss marks
  const now = performance.now();
  for (const m of state.marks) {
    if (now > m.until) continue;
    c.strokeStyle = '#e63946'; c.lineWidth = 5; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(m.x - 11, m.y - 11); c.lineTo(m.x + 11, m.y + 11);
    c.moveTo(m.x + 11, m.y - 11); c.lineTo(m.x - 11, m.y + 11);
    c.stroke();
  }
}
function draw() { drawPanel(left, false); drawPanel(right, true); }

function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
function hud() {
  const total = level().diffs.length;
  $('remaining').textContent = total - state.found.size;
  $('found').textContent = `${state.found.size} / ${total}`;
  $('time').textContent = fmt(state.seconds);
  $('score').textContent = state.score;
  $('mistakes').textContent = state.mistakes;
  $('hintsLeft').textContent = `(${state.hints})`;
  $('bar').style.width = (state.found.size / total * 100) + '%';
  document.querySelectorAll('.sceneName').forEach(el => el.textContent = level().scene);
}
function say(html) { $('message').innerHTML = html; }

function startLevel(i) {
  state.level = i; state.found = new Set(); state.mistakes = 0;
  state.hints = 3; state.seconds = 0; state.over = false;
  state.hintIdx = -1; state.marks = [];
  $('win').hidden = true;
  clearInterval(state.timer);
  state.timer = setInterval(() => { if (!state.over) { state.seconds++; hud(); } }, 1000);
  buildLevelButtons(); draw(); hud();
  say(`<b>${level().name}</b> — ${level().diffs.length} differences hide in ${level().scene}. Click one on either picture!`);
}

function winLevel() {
  state.over = true; state.done.add(state.level);
  const bonus = Math.max(0, level().time - state.seconds) * 2;
  state.score += bonus;
  Sfx.win(); buildLevelButtons(); hud();
  const stars = state.mistakes === 0 ? 3 : state.mistakes <= 3 ? 2 : 1;
  $('stars').textContent = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  $('winTitle').textContent = state.level === LEVELS.length - 1 ? 'You spotted them all!' : 'Level complete!';
  $('winText').innerHTML = `All ${level().diffs.length} differences found in <b>${fmt(state.seconds)}</b> with ${state.mistakes} mistake${state.mistakes === 1 ? '' : 's'}.<br>Time bonus +${bonus} · Score <b>${state.score}</b>`;
  $('nextBtn').textContent = state.level === LEVELS.length - 1 ? '↻ Play again' : 'Next level →';
  $('win').hidden = false;
}

function clickAt(canvas, ev) {
  if (state.over) return;
  const r = canvas.getBoundingClientRect();
  const x = (ev.clientX - r.left) * 560 / r.width;
  const y = (ev.clientY - r.top) * 420 / r.height;
  const diffs = level().diffs;
  let best = -1, bestDist = 1e9;
  diffs.forEach((d, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
  });
  if (best >= 0) {
    state.found.add(best);
    state.score += 100;
    if (state.hintIdx === best) state.hintIdx = -1;
    Sfx.found();
    const leftCount = diffs.length - state.found.size;
    say(`✓ <b>${diffs[best].label}.</b> ${leftCount ? `<b>${leftCount}</b> still hiding…` : 'That was the last one!'}`);
    draw(); hud();
    if (leftCount === 0) setTimeout(winLevel, 650);
  } else {
    state.mistakes++; state.score = Math.max(0, state.score - 25);
    state.marks.push({ x, y, until: performance.now() + 700 });
    Sfx.miss();
    say(`✗ No difference there — <b>−25</b>. Look again, ${diffs.length - state.found.size} remain.`);
    const wrap = canvas.parentElement;
    wrap.classList.remove('shake'); void wrap.offsetWidth; wrap.classList.add('shake');
    draw(); hud();
    setTimeout(draw, 720);
  }
}
left.addEventListener('click', ev => clickAt(left, ev));
right.addEventListener('click', ev => clickAt(right, ev));

function useHint() {
  if (state.over || state.hints <= 0) { if (state.hints <= 0) say('No hints left — trust your eyes!'); return; }
  const unfound = level().diffs.map((d, i) => i).filter(i => !state.found.has(i));
  if (!unfound.length) return;
  state.hints--; state.score = Math.max(0, state.score - 50);
  state.hintIdx = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintUntil = performance.now() + 2600;
  Sfx.hint();
  say('💡 A golden ring circles one hiding difference… (−50)');
  const tick = () => { draw(); if (performance.now() < state.hintUntil) requestAnimationFrame(tick); else { state.hintIdx = -1; draw(); } };
  tick(); hud();
}
$('hintBtn').onclick = useHint;
$('restartBtn').onclick = () => startLevel(state.level);
$('soundBtn').onclick = () => { $('soundBtn').textContent = Sfx.toggle() ? '🔇' : '🔊'; };
$('nextBtn').onclick = () => startLevel((state.level + 1) % LEVELS.length);
addEventListener('keydown', ev => {
  const k = ev.key.toLowerCase();
  if (k >= '1' && k <= '3') startLevel(Number(k) - 1);
  else if (k === 'h') useHint();
  else if (k === 'r') startLevel(state.level);
  else if (k === 'm') $('soundBtn').click();
});

// Staged screenshots (?shot=cover|pasar|dermaga|hint): real game state with
// some differences genuinely found through the same found-set the clicks use.
const shot = params.get('shot');
startLevel(0);
if (shot) {
  const stage = (lv, foundIdx, secs, score, mistakes, msg) => {
    startLevel(lv);
    clearInterval(state.timer);
    foundIdx.forEach(i => state.found.add(i));
    state.seconds = secs; state.score = score; state.mistakes = mistakes;
    draw(); hud(); if (msg) say(msg);
  };
  if (shot === 'cover') stage(0, [0, 1, 3, 5], 74, 400, 1,
    '✓ <b>Oranges became green apples.</b> <b>8</b> still hiding…');
  else if (shot === 'pasar') stage(1, [0, 2, 3, 4, 8], 96, 475, 1,
    '✓ <b>A chicken wandered off.</b> <b>7</b> still hiding…');
  else if (shot === 'dermaga') stage(2, [0, 2, 4, 6, 7, 8], 121, 575, 1,
    '✓ <b>An extra gull arrived.</b> <b>6</b> still hiding…');
  else if (shot === 'hint') {
    stage(0, [0, 2, 4, 6, 9], 88, 450, 2,
      '💡 A golden ring circles one hiding difference… (−50)');
    state.hints = 2; state.hintIdx = 3; state.hintUntil = performance.now() + 60000;
    draw(); hud();
  }
  window.__shotReady = true;
}
