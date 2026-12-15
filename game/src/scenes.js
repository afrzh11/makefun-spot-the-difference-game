// Warung Senja scenes: each scene is drawn twice from the same code.
// The right-hand picture passes changed=true, which flips exactly the
// listed differences — nothing else moves, so every difference is fair.
'use strict';

function grad(c, x0, y0, x1, y1, stops) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
function circ(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
function ell(c, x, y, rx, ry, col, rot = 0) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, 7); c.fill(); }
function tri(c, x1, y1, x2, y2, x3, y3, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath(); c.fill(); }
function line(c, x1, y1, x2, y2, col, w = 3) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
function text(c, s, x, y, size, col, align = 'center', weight = 800) {
  c.fillStyle = col; c.font = `${weight} ${size}px "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillText(s, x, y);
}
function cloud(c, x, y, s, col) {
  ell(c, x, y, 34 * s, 15 * s, col); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col); ell(c, x + 2 * s, y - 9 * s, 24 * s, 13 * s, col);
}
function bird(c, x, y, s, col = '#2c2140') {
  c.strokeStyle = col; c.lineWidth = 2.4; c.lineCap = 'round'; c.beginPath();
  c.moveTo(x - 9 * s, y); c.quadraticCurveTo(x - 3 * s, y - 6 * s, x, y);
  c.quadraticCurveTo(x + 3 * s, y - 6 * s, x + 9 * s, y); c.stroke();
}
function lantern(c, x, y, col, glow = true) {
  if (glow) { const g = c.createRadialGradient(x, y, 2, x, y, 34); g.addColorStop(0, 'rgba(255,210,120,.55)'); g.addColorStop(1, 'rgba(255,210,120,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, 34, 0, 7); c.fill(); }
  line(c, x, y - 26, x, y - 13, '#3a2a20', 2);
  ell(c, x, y, 14, 17, col);
  c.strokeStyle = 'rgba(90,40,20,.45)'; c.lineWidth = 1.6;
  for (const dx of [-8, 0, 8]) { c.beginPath(); c.ellipse(x, y, Math.max(2, 14 - Math.abs(dx)), 17, 0, 0, 7); c.stroke(); }
  rect(c, x - 6, y - 20, 12, 5, '#7a4a21'); rect(c, x - 6, y + 15, 12, 5, '#7a4a21');
  line(c, x, y + 20, x, y + 30, '#d94f4f', 2.5);
}
function crate(c, x, y, w, h, fruitCol, fruitCol2) {
  for (let i = 0; i < 5; i++) circ(c, x + 12 + i * (w - 24) / 4, y - 4, 10, i % 2 ? fruitCol : fruitCol2);
  for (let i = 0; i < 4; i++) circ(c, x + 20 + i * (w - 40) / 3, y - 15, 10, i % 2 ? fruitCol2 : fruitCol);
  rect(c, x, y, w, h, '#a9713d');
  c.strokeStyle = '#7c4f24'; c.lineWidth = 3; c.strokeRect(x + 2, y + 2, w - 4, h - 4);
  line(c, x, y + h / 2, x + w, y + h / 2, '#7c4f24', 3);
  line(c, x + w / 3, y, x + w / 3, y + h, '#7c4f24', 2.5);
  line(c, x + 2 * w / 3, y, x + 2 * w / 3, y + h, '#7c4f24', 2.5);
}
function jar(c, x, y, col, lid) {
  rect(c, x - 11, y - 16, 22, 34, 'rgba(230,245,255,.85)');
  rect(c, x - 9, y - 6, 18, 22, col);
  rect(c, x - 12, y - 21, 24, 7, lid);
  rect(c, x - 7, y - 13, 4, 26, 'rgba(255,255,255,.55)');
}
function cat(c, x, y, col, hat) {
  ell(c, x, y, 26, 15, col);                       // body
  circ(c, x + 22, y - 13, 13, col);                // head
  tri(c, x + 12, y - 22, x + 16, y - 34, x + 21, y - 23, col);
  tri(c, x + 24, y - 24, x + 30, y - 35, x + 33, y - 22, col);
  c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 24, y - 2); c.quadraticCurveTo(x - 42, y - 16, x - 36, y - 34); c.stroke();
  circ(c, x + 27, y - 15, 2.2, '#222'); circ(c, x + 18, y - 15, 2.2, '#222');
  circ(c, x + 23, y - 9, 2.4, '#e56b8c');
  line(c, x + 30, y - 9, x + 40, y - 11, 'rgba(255,255,255,.8)', 1.4);
  line(c, x + 30, y - 7, x + 40, y - 5, 'rgba(255,255,255,.8)', 1.4);
  for (const dx of [-14, 12]) rect(c, x + dx - 4, y + 8, 8, 12, col);
  if (hat) { tri(c, x + 13, y - 24, x + 23, y - 52, x + 33, y - 24, '#ff5e7a'); circ(c, x + 23, y - 54, 5, '#ffd166'); circ(c, x + 23, y - 36, 3.4, '#fff'); }
}
function palm(c, x, y, s, coconuts) {
  c.strokeStyle = '#7a5230'; c.lineWidth = 9 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8 * s, y - 70 * s, x + 26 * s, y - 118 * s); c.stroke();
  const tx = x + 26 * s, ty = y - 118 * s;
  c.strokeStyle = '#2e8b57'; c.lineWidth = 5 * s;
  for (const a of [-2.7, -2.1, -1.5, -0.9, -0.35, 0.15]) {
    c.beginPath(); c.moveTo(tx, ty);
    c.quadraticCurveTo(tx + Math.cos(a) * 44 * s, ty + Math.sin(a) * 44 * s - 14 * s,
      tx + Math.cos(a) * 68 * s, ty + Math.sin(a) * 62 * s + 12 * s); c.stroke();
  }
  for (let i = 0; i < coconuts; i++) circ(c, tx - 8 * s + i * 13 * s, ty + 10 * s, 7 * s, '#6b4a2a');
}
function stool(c, x, y, col) {
  ell(c, x, y, 24, 8, col);
  rect(c, x - 20, y, 40, 6, col);
  line(c, x - 15, y + 5, x - 18, y + 34, '#6b4a2a', 5);
  line(c, x + 15, y + 5, x + 18, y + 34, '#6b4a2a', 5);
}
function flowers(c, x, y, cols) {
  for (let i = 0; i < cols.length; i++) {
    const fx = x + i * 17, fy = y + (i % 2) * 7;
    line(c, fx, fy + 16, fx, fy + 2, '#2e8b57', 2.5);
    for (let p = 0; p < 5; p++) circ(c, fx + Math.cos(p * 1.257) * 5, fy + Math.sin(p * 1.257) * 5, 4.2, cols[i]);
    circ(c, fx, fy, 3.2, '#ffd166');
  }
}

/* ---------------- Level 1: Warung Senja (dusk food stall) ---------------- */
function drawWarung(c, v) {
  rect(c, 0, 0, 560, 420, grad(c, 0, 0, 0, 330, [[0, '#3d2b6e'], [.45, '#9b4a7a'], [.78, '#f2825c'], [1, '#ffc46b']]));
  // sun vs crescent moon
  if (!v) { circ(c, 492, 58, 30, '#ffd166'); circ(c, 492, 58, 40, 'rgba(255,190,90,.28)'); }
  else { circ(c, 492, 58, 27, '#fdf3d8'); circ(c, 506, 50, 23, '#4a3178'); circ(c, 472, 92, 2.6, '#fff'); circ(c, 528, 100, 2.2, '#fff'); circ(c, 452, 44, 2, '#fff'); }
  cloud(c, 105, 62, 1, 'rgba(255,205,190,.85)');
  cloud(c, 330, 42, .75, 'rgba(255,190,200,.7)');
  cloud(c, 430, 108, .6, 'rgba(255,205,190,.6)');
  bird(c, 168, 92, 1); bird(c, 205, 76, .8);
  if (!v) bird(c, 128, 116, .9);               // extra bird
  // mountains + ground
  tri(c, -20, 300, 120, 185, 260, 300, '#5b3a6e');
  tri(c, 300, 300, 445, 200, 585, 300, '#4c3060');
  rect(c, 0, 300, 560, 120, grad(c, 0, 300, 0, 420, [[0, '#8a5a44'], [1, '#5f3d33']]));
  ell(c, 280, 408, 300, 26, 'rgba(0,0,0,.18)');
  palm(c, 28, 330, 1.05, v ? 2 : 4);           // coconuts 4 -> 2
  palm(c, 512, 338, .85, 3);
  // string lights
  c.strokeStyle = 'rgba(40,25,40,.8)'; c.lineWidth = 2;
  c.beginPath(); c.moveTo(60, 128); c.quadraticCurveTo(280, 178, 500, 122); c.stroke();
  const bulbCols = ['#ffd166', '#ff8fab', '#7bf1a8', '#6ec6ff', '#ffd166', '#ff8fab', '#7bf1a8', '#6ec6ff', '#ffd166'];
  for (let i = 0; i < 9; i++) {
    const t = (i + .5) / 9, bx = 60 + 440 * t, by = 128 + (122 - 128) * t + 2 * 50 * t * (1 - t) * 1.9;
    const off = v && i === 6;                  // one bulb dark
    circ(c, bx, by + 8, 6, off ? '#5a4a5a' : bulbCols[i]);
    if (!off) circ(c, bx, by + 8, 11, 'rgba(255,220,150,.22)');
  }
  // stall body
  rect(c, 128, 196, 304, 128, '#7a4a2e');
  rect(c, 140, 208, 280, 84, '#5d3620');
  rect(c, 140, 208, 280, 84, grad(c, 0, 208, 0, 292, [[0, 'rgba(255,190,110,.5)'], [1, 'rgba(255,150,80,.08)']]));
  // shelves with jars
  rect(c, 150, 246, 150, 7, '#8a5a34');
  jar(c, 172, 228, '#e63946', '#ffd166'); jar(c, 204, 228, '#f4a261', '#2a9d8f');
  jar(c, 236, 228, '#e9c46a', '#e63946'); jar(c, 268, 228, '#8ac926', '#6a4c93');
  // hanging bananas / chillies
  for (let i = 0; i < 4; i++) ell(c, 318 + i * 9, 224 + (i % 2) * 5, 5, 15, '#ffd93d', .35);
  for (let i = 0; i < 5; i++) ell(c, 368, 216 + i * 11, 4.5, 8, i % 2 ? '#d62828' : '#f77f00', .3);
  // awning
  for (let i = 0; i < 10; i++) {
    c.fillStyle = i % 2 ? '#fff3e0' : '#e63946';
    c.beginPath();
    c.moveTo(112 + i * 33.6, 196); c.lineTo(112 + (i + 1) * 33.6, 196);
    c.lineTo(128 + (i + 1) * 30.4, 158); c.lineTo(128 + i * 30.4, 158); c.closePath(); c.fill();
    ell(c, 112 + (i + .5) * 33.6, 197, 16.8, 8, i % 2 ? '#fff3e0' : '#e63946');
  }
  // sign
  rect(c, 188, 104, 184, 42, '#4a2c17');
  c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.strokeRect(192, 108, 176, 34);
  text(c, v ? 'WARUNG PAGI' : 'WARUNG SENJA', 280, 126, 25, '#ffd166');
  line(c, 210, 104, 196, 84, '#3a2a20', 3); line(c, 350, 104, 364, 84, '#3a2a20', 3);
  // lanterns
  lantern(c, 168, 226, '#ff6b6b');
  lantern(c, 280, 216, v ? '#2ec4b6' : '#ffb703');   // middle lantern colour
  lantern(c, 398, 226, '#ff8fab');
  // counter
  rect(c, 118, 292, 324, 16, '#9c6642');
  rect(c, 126, 308, 308, 52, '#6f4527');
  for (let i = 0; i < 6; i++) line(c, 150 + i * 52, 310, 150 + i * 52, 358, '#5d3620', 3);
  // kettle + steam
  ell(c, 212, 282, 20, 13, '#c0c8d4'); rect(c, 202, 262, 20, 8, '#8d99ae');
  tri(c, 228, 278, 244, 268, 230, 288, '#8d99ae');
  c.strokeStyle = '#7a4a21'; c.lineWidth = 4; c.beginPath(); c.arc(212, 268, 13, Math.PI, 0); c.stroke();
  if (!v) { c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(240, 262); c.quadraticCurveTo(232, 248, 242, 236); c.quadraticCurveTo(252, 226, 244, 214); c.stroke(); }
  // bowls + teapot on counter
  ell(c, 262, 290, 17, 7, '#2a9d8f'); ell(c, 262, 287, 14, 5, '#f4a261');
  ell(c, 300, 290, 17, 7, '#e63946'); ell(c, 300, 287, 14, 5, '#ffd166');
  ell(c, 340, 284, 15, 11, '#6a4c93'); circ(c, 340, 272, 4, '#ffd166');
  // cat on counter (party hat appears)
  cat(c, 402, 278, '#f2f2f2', v);
  // menu board
  rect(c, 62, 238, 58, 76, '#33513f');
  c.strokeStyle = '#8a5a34'; c.lineWidth = 5; c.strokeRect(62, 238, 58, 76);
  text(c, 'MENU', 91, 254, 13, '#ffd166');
  const menu = ['Nasi 10', 'Mie 8', 'Kopi 5', 'Teh 4'];
  menu.forEach((m, i) => { if (!(v && i === 2)) text(c, m, 91, 272 + i * 13, 11, '#eaffea', 'center', 600); });
  // crates of fruit
  crate(c, 44, 344, 92, 42, v ? '#8ac926' : '#ff9f1c', v ? '#5a9367' : '#ffb703');
  crate(c, 448, 352, 84, 38, '#e63946', '#ff8fab');
  // stools
  stool(c, 196, 352, '#2a9d8f');
  stool(c, 280, 358, v ? '#e63946' : '#f4a261');     // stool colour
  stool(c, 364, 352, '#6a4c93');
  // bicycle with flower basket
  const bx = 478, by = 318;
  c.strokeStyle = '#263238'; c.lineWidth = 4;
  circ(c, bx - 30, by + 34, 19, 'rgba(0,0,0,0)'); c.beginPath(); c.arc(bx - 30, by + 34, 19, 0, 7); c.stroke();
  c.beginPath(); c.arc(bx + 32, by + 34, 19, 0, 7); c.stroke();
  line(c, bx - 30, by + 34, bx - 2, by + 2, '#00838f', 4); line(c, bx - 2, by + 2, bx + 26, by + 4, '#00838f', 4);
  line(c, bx + 26, by + 4, bx + 32, by + 34, '#00838f', 4); line(c, bx - 2, by + 2, bx + 4, by + 34, '#00838f', 4);
  line(c, bx + 4, by + 34, bx - 30, by + 34, '#00838f', 3.5);
  rect(c, bx - 12, by - 6, 22, 6, '#5d4037');
  line(c, bx + 26, by + 4, bx + 30, by - 12, '#263238', 4); line(c, bx + 20, by - 12, bx + 40, by - 12, '#263238', 4);
  rect(c, bx + 34, by - 4, 26, 20, '#b08968');
  if (!v) flowers(c, bx + 38, by - 12, ['#ff5e7a', '#ffd166', '#c77dff']);
  flowers(c, 150, 392, ['#ff8fab', '#ffd166', '#ff5e7a', '#c77dff', '#ff8fab']);
  flowers(c, 400, 396, ['#ffd166', '#ff8fab', '#c77dff']);
}

/* ---------------- Level 2: Pasar Pagi (morning market) ---------------- */
function drawPasar(c, v) {
  rect(c, 0, 0, 560, 420, grad(c, 0, 0, 0, 300, [[0, '#7ec8f7'], [.7, '#cdeffd'], [1, '#fff3c9']]));
  circ(c, 66, 56, 27, '#ffd93d'); circ(c, 66, 56, 38, 'rgba(255,215,80,.3)');
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, 66 + Math.cos(a) * 36, 56 + Math.sin(a) * 36, 66 + Math.cos(a) * 46, 56 + Math.sin(a) * 46, '#ffb703', 4); }
  cloud(c, 210, 52, .95, 'rgba(255,255,255,.95)');
  cloud(c, 452, 78, .8, 'rgba(255,255,255,.9)');
  bird(c, 330, 96, .9, '#38618c'); if (!v) bird(c, 368, 82, .75, '#38618c');
  // buildings + clock tower
  rect(c, 8, 150, 74, 150, '#f4a988'); rect(c, 20, 168, 18, 24, '#fff3e0'); rect(c, 48, 168, 18, 24, '#fff3e0'); rect(c, 34, 216, 20, 30, '#8d5a3b');
  tri(c, 2, 152, 45, 118, 88, 152, '#b5522f');
  rect(c, 468, 138, 66, 162, '#f9d976'); rect(c, 482, 196, 16, 22, '#fff8e1'); rect(c, 506, 196, 16, 22, '#fff8e1');
  rect(c, 486, 92, 30, 52, '#f2b879'); tri(c, 480, 94, 501, 62, 522, 94, '#2a9d8f');
  circ(c, 501, 116, 14, '#fff'); c.strokeStyle = '#5d4037'; c.lineWidth = 3; c.beginPath(); c.arc(501, 116, 14, 0, 7); c.stroke();
  line(c, 501, 116, 501, 106, '#333', 3);
  line(c, 501, 116, v ? 492 : 510, v ? 122 : 120, '#333', 3);   // clock hands
  rect(c, 0, 298, 560, 122, grad(c, 0, 298, 0, 420, [[0, '#d9b380'], [1, '#b98a5a']]));
  for (let i = 0; i < 7; i++) ell(c, 50 + i * 78, 392 + (i % 2) * 14, 30, 7, 'rgba(120,80,45,.25)');
  // sign arch
  rect(c, 176, 108, 208, 40, '#2a7f62');
  c.strokeStyle = '#ffd166'; c.lineWidth = 3; c.strokeRect(180, 112, 200, 32);
  text(c, v ? 'PASAR MALAM' : 'PASAR PAGI', 280, 129, 26, '#fff7d6');
  line(c, 196, 148, 196, 196, '#6b4a2a', 6); line(c, 364, 148, 364, 196, '#6b4a2a', 6);
  // three stalls
  const stalls = [
    { x: 92, col: '#e63946', col2: '#fff3e0' },
    { x: 228, col: '#2a9d8f', col2: '#eaffea' },
    { x: 364, col: v ? '#6a4c93' : '#f77f00', col2: '#fff3e0' },  // awning colour
  ];
  for (const s of stalls) {
    rect(c, s.x, 238, 112, 74, '#8a5a34');
    rect(c, s.x + 6, 246, 100, 40, '#6f4527');
    for (let i = 0; i < 6; i++) {
      c.fillStyle = i % 2 ? s.col2 : s.col;
      c.beginPath(); c.moveTo(s.x - 8 + i * 21.3, 238); c.lineTo(s.x - 8 + (i + 1) * 21.3, 238);
      c.lineTo(s.x + 2 + (i + 1) * 18, 202); c.lineTo(s.x + 2 + i * 18, 202); c.closePath(); c.fill();
      ell(c, s.x - 8 + (i + .5) * 21.3, 239, 10.6, 6, i % 2 ? s.col2 : s.col);
    }
    line(c, s.x + 4, 238, s.x + 4, 312, '#5d4037', 5); line(c, s.x + 108, 238, s.x + 108, 312, '#5d4037', 5);
  }
  // stall 1: watermelons + mangoes
  for (let i = 0; i < 3; i++) { ell(c, 122 + i * 30, 292, 16, 12, '#2e8b57'); c.strokeStyle = '#1d5c3a'; c.lineWidth = 2.5; c.beginPath(); c.ellipse(122 + i * 30, 292, 9, 12, 0, 0, 7); c.stroke(); }
  if (!v) ell(c, 182, 268, 15, 11, '#2e8b57');       // top watermelon gone
  crate(c, 100, 322, 96, 40, v ? '#8ac926' : '#ffb703', v ? '#5a9367' : '#fb8500'); // mangoes -> limes
  // stall 2: bananas + scales + vendor
  for (let b = 0; b < 3; b++) for (let i = 0; i < 4; i++) ell(c, 252 + b * 34 + i * 5, 282 - i * 2, 5, 14, '#ffd93d', .5 - i * .22);
  // vendor behind middle stall
  circ(c, 284, 226, 13, '#c68642');
  ell(c, 284, 214, 24, 7, v ? '#e63946' : '#e9c46a');  // hat colour
  tri(c, 268, 214, 284, 198, 300, 214, v ? '#e63946' : '#e9c46a');
  circ(c, 279, 225, 2, '#222'); circ(c, 289, 225, 2, '#222');
  c.strokeStyle = '#7a3b1e'; c.lineWidth = 2.4; c.beginPath(); c.arc(284, 230, 6, .2, Math.PI - .2); c.stroke();
  rect(c, 268, 238, 32, 22, '#4361ee');
  // weighing scale
  line(c, 322, 300, 322, 262, '#546e7a', 4); line(c, 300, 266, 344, 266, '#546e7a', 4);
  ell(c, 300, 278, 15, 6, '#90a4ae'); ell(c, 344, 278, 15, 6, '#90a4ae');
  line(c, 300, 266, 300, 274, '#546e7a', 2); line(c, 344, 266, 344, 274, '#546e7a', 2);
  circ(c, 296, 270, 6, '#ff9f1c'); circ(c, 306, 270, 6, '#ffb703');
  if (!v) { circ(c, 340, 270, 6, '#8ac926'); circ(c, 350, 270, 6, '#5a9367'); }  // apples on scale
  crate(c, 236, 322, 96, 40, '#e63946', '#ff8fab');
  // stall 3: spice cones + sacks
  const spices = ['#e63946', '#f77f00', '#e9c46a', '#2a9d8f'];
  spices.forEach((col, i) => { tri(c, 382 + i * 24, 296, 394 + i * 24, 262, 406 + i * 24, 296, col); ell(c, 394 + i * 24, 297, 13, 5, '#8a5a34'); });
  if (v) tri(c, 382 + 24, 296, 394 + 24, 262, 406 + 24, 296, '#6a4c93'); // spice colour (2nd cone)
  for (let i = 0; i < 3; i++) { ell(c, 392 + i * 34, 340, 17, 22, '#cbb59a'); ell(c, 392 + i * 34, 322, 12, 6, ['#e63946', '#f4a261', '#8ac926'][i]); }
  // umbrella left
  line(c, 52, 356, 66, 252, '#5d4037', 5);
  for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#fff' : '#4361ee'; c.beginPath(); c.moveTo(66, 238); c.arc(66, 252, 56, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6); c.closePath(); c.fill(); }
  if (!v) circ(c, 66, 234, 6, '#ffd166');            // umbrella tip ball
  // chickens
  const chicken = (x, y, flip) => {
    ell(c, x, y, 15, 11, '#fff'); circ(c, x + 13 * flip, y - 10, 7, '#fff');
    tri(c, x + 19 * flip, y - 10, x + 27 * flip, y - 7, x + 19 * flip, y - 4, '#f77f00');
    circ(c, x + 13 * flip, y - 17, 4, '#e63946'); circ(c, x + 15 * flip, y - 11, 1.8, '#222');
    tri(c, x - 13 * flip, y - 6, x - 24 * flip, y - 18, x - 8 * flip, y + 2, '#e8e0d0');
    line(c, x - 4, y + 10, x - 4, y + 20, '#f77f00', 2.5); line(c, x + 5, y + 10, x + 5, y + 20, '#f77f00', 2.5);
  };
  chicken(160, 382, 1);
  if (!v) chicken(214, 390, -1);                     // second chicken
  chicken(452, 386, -1);
  // basket + cat sleeping right
  rect(c, 492, 330, 52, 34, '#b08968'); c.strokeStyle = '#8a6242'; c.lineWidth = 3; c.strokeRect(494, 332, 48, 30);
  cat(c, 516, 322, v ? '#5a4a6a' : '#f4a261', false); // cat colour
  flowers(c, 300, 392, ['#ff5e7a', '#ffd166', '#c77dff', '#ff8fab']);
}

/* ---------------- Level 3: Dermaga Sore (harbour) ---------------- */
function boat(c, x, y, s, hull, sail, flag) {
  tri(c, x - 46 * s, y, x + 46 * s, y, x + 32 * s, y + 20 * s, hull);
  rect(c, x - 46 * s, y - 6 * s, 92 * s, 8 * s, hull);
  line(c, x, y - 4 * s, x, y - 78 * s, '#5d4037', 4 * s);
  tri(c, x + 4 * s, y - 76 * s, x + 4 * s, y - 12 * s, x + 40 * s, y - 12 * s, sail);
  tri(c, x - 4 * s, y - 68 * s, x - 4 * s, y - 12 * s, x - 32 * s, y - 12 * s, '#fff7e8');
  if (flag) { tri(c, x, y - 78 * s, x + 20 * s, y - 72 * s, x, y - 66 * s, '#e63946'); }
  ell(c, x, y + 28 * s, 44 * s, 5 * s, 'rgba(255,255,255,.35)');
}
function drawDermaga(c, v) {
  rect(c, 0, 0, 560, 420, grad(c, 0, 0, 0, 250, [[0, '#2b4a7a'], [.55, '#c65d7b'], [1, '#ffb26b']]));
  circ(c, 280, 238, 34, '#ffd166'); circ(c, 280, 238, 52, 'rgba(255,180,90,.3)');
  cloud(c, 110, 66, .95, 'rgba(255,205,200,.85)');
  cloud(c, 440, 50, .8, 'rgba(255,190,205,.8)');
  bird(c, 180, 104, 1, '#26324d'); bird(c, 222, 88, .8, '#26324d');
  if (v) bird(c, 392, 118, .95, '#26324d');          // extra gull
  // lighthouse on rocks (left)
  tri(c, 0, 268, 96, 268, 60, 226, '#4a4e69'); tri(c, 30, 268, 130, 268, 92, 232, '#3a3e57');
  for (let i = 0; i < 5; i++) rect(c, 50 - i * 1.5, 196 - i * 22, 38 + i * 3, 22, i % 2 ? '#fff' : '#e63946');
  rect(c, 50, 84, 38, 14, '#26324d');
  rect(c, 58, 64, 22, 22, v ? '#3a3e57' : '#ffd166'); // lamp lit / dark
  tri(c, 52, 64, 69, 44, 86, 64, '#e63946');
  if (!v) { c.fillStyle = 'rgba(255,225,140,.35)'; c.beginPath(); c.moveTo(80, 74); c.lineTo(230, 44); c.lineTo(230, 104); c.closePath(); c.fill(); }
  rect(c, 63, 168, 12, 18, '#26324d');
  // sea
  rect(c, 0, 252, 560, 96, grad(c, 0, 252, 0, 348, [[0, '#e8875c'], [.35, '#7a5a8c'], [1, '#2e4a7a']]));
  for (let i = 0; i < 26; i++) {
    const wx = (i * 67) % 540 + 10, wy = 264 + (i * 29) % 74;
    line(c, wx, wy, wx + 22 + (i % 3) * 8, wy, i % 3 ? 'rgba(255,220,170,.5)' : 'rgba(255,255,255,.55)', 2.6);
  }
  ell(c, 280, 300, 26, 52, 'rgba(255,200,110,.35)');
  // boats
  boat(c, 196, 282, .92, '#b5522f', '#ffd166', !v);  // flag missing
  boat(c, 392, 272, 1.08, '#2a7f9e', v ? '#ff8fab' : '#fff7e8', true); // sail colour
  boat(c, 492, 300, .66, '#6a4c93', '#a8dadc', !v); // little boat flag
  // pier
  rect(c, 0, 344, 560, 76, '#7a5230');
  for (let i = 0; i < 9; i++) line(c, i * 70, 344, i * 70, 420, '#5d3d22', 4);
  line(c, 0, 372, 560, 372, '#5d3d22', 3);
  for (const px of [40, 190, 340, 500]) rect(c, px, 330, 14, 26, '#5d3d22');
  // lamp posts
  for (const lx of [120, 448]) {
    line(c, lx, 352, lx, 272, '#26324d', 5);
    circ(c, lx, 264, 11, '#ffd166'); circ(c, lx, 264, 20, 'rgba(255,210,120,.3)');
    tri(c, lx - 14, 256, lx, 242, lx + 14, 256, '#26324d');
  }
  if (v) { circ(c, 448, 264, 11, '#4a4e69'); circ(c, 120, 264, 11, '#7bf1a8'); } // right lamp dark, left lamp green
  // sign
  rect(c, 236, 318, 92, 34, '#4a2c17');
  c.strokeStyle = '#ffd166'; c.lineWidth = 2.5; c.strokeRect(239, 321, 86, 28);
  text(c, v ? 'PELABUHAN' : 'DERMAGA', 282, 336, v ? 14 : 17, '#ffd166');
  line(c, 252, 352, 252, 384, '#5d3d22', 6); line(c, 312, 352, 312, 384, '#5d3d22', 6);
  // crates, barrels, net, anchor, crab, cat
  crate(c, 36, 368, 88, 40, '#ffb703', '#fb8500');
  for (let i = 0; i < 2; i++) {
    const bx2 = 150 + i * 40;
    ell(c, bx2, 366, 18, 26, i ? '#8a5a34' : '#a9713d');
    c.strokeStyle = '#5d3d22'; c.lineWidth = 3;
    c.beginPath(); c.ellipse(bx2, 352, 17, 5, 0, 0, 7); c.stroke();
    c.beginPath(); c.ellipse(bx2, 380, 17, 5, 0, 0, 7); c.stroke();
  }
  if (!v) { // fish in a basket
    rect(c, 196, 376, 46, 28, '#b08968');
    ell(c, 212, 372, 13, 6, '#a8dadc', -.3); tri(c, 223, 368, 233, 362, 232, 376, '#457b9d');
    ell(c, 228, 376, 11, 5, '#f1fa8c', .25);
  } else rect(c, 196, 376, 46, 28, '#b08968');
  // fishing net draped
  c.strokeStyle = 'rgba(240,240,220,.75)'; c.lineWidth = 1.6;
  for (let i = 0; i < 6; i++) { line(c, 356 + i * 13, 352, 348 + i * 13, 404, 'rgba(240,240,220,.75)', 1.6); line(c, 352, 358 + i * 9, 424, 358 + i * 9, 'rgba(240,240,220,.75)', 1.6); }
  line(c, 350, 352, 428, 352, '#8a6242', 4);
  for (let i = 0; i < 5; i++) circ(c, 358 + i * 16, 350, 4.5, v ? '#ffd166' : '#e63946'); // net floats
  // anchor
  const ax = 478, ay = 372;
  c.strokeStyle = '#37474f'; c.lineWidth = 6; c.lineCap = 'round';
  c.beginPath(); c.arc(ax, ay - 26, 8, 0, 7); c.stroke();
  line(c, ax, ay - 18, ax, ay + 26, '#37474f', 6);
  line(c, ax - 16, ay - 8, ax + 16, ay - 8, '#37474f', 5);
  c.beginPath(); c.arc(ax, ay + 6, 24, .25, Math.PI - .25); c.stroke();
  tri(c, ax - 26, ay + 16, ax - 14, ay + 26, ax - 30, ay + 30, '#37474f');
  tri(c, ax + 26, ay + 16, ax + 14, ay + 26, ax + 30, ay + 30, '#37474f');
  // crab
  if (!v) {
    ell(c, 300, 402, 16, 10, '#e63946');
    circ(c, 280, 392, 8, '#e63946'); circ(c, 320, 392, 8, '#e63946');
    circ(c, 294, 394, 2.6, '#222'); circ(c, 306, 394, 2.6, '#222');
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) line(c, 300 + s * 14, 404 + i * 3, 300 + s * 26, 410 + i * 3, '#c62828', 3);
  }
  cat(c, 84, 352, '#3a3e57', v);                      // harbour cat gets a hat
  flowers(c, 500, 398, ['#ff8fab', '#ffd166']);
}

const LEVELS = [
  {
    id: 'warung', name: 'Level 1 · Warung Senja', scene: 'a dusk food stall', draw: drawWarung, time: 180,
    diffs: [
      { x: 492, y: 58, r: 42, label: 'The sun became the moon' },
      { x: 280, y: 126, r: 46, label: 'The sign now says PAGI' },
      { x: 280, y: 216, r: 34, label: 'The middle lantern turned teal' },
      { x: 424, y: 262, r: 40, label: 'The cat got a party hat' },
      { x: 516, y: 306, r: 36, label: 'The bicycle basket lost its flowers' },
      { x: 90, y: 330, r: 46, label: 'Oranges became green apples' },
      { x: 91, y: 285, r: 36, label: 'Kopi vanished from the menu' },
      { x: 386, y: 150, r: 30, label: 'A string-light bulb went dark' },
      { x: 240, y: 240, r: 34, label: 'The kettle stopped steaming' },
      { x: 280, y: 362, r: 34, label: 'The middle stool turned red' },
      { x: 128, y: 116, r: 30, label: 'A bird flew away' },
      { x: 62, y: 208, r: 40, label: 'Two coconuts are missing' },
    ],
  },
  {
    id: 'pasar', name: 'Level 2 · Pasar Pagi', scene: 'a morning market', draw: drawPasar, time: 210,
    diffs: [
      { x: 280, y: 129, r: 48, label: 'The arch now says PASAR MALAM' },
      { x: 501, y: 116, r: 30, label: 'The clock shows a different time' },
      { x: 420, y: 220, r: 44, label: 'The right awning turned purple' },
      { x: 284, y: 208, r: 36, label: "The vendor's hat turned red" },
      { x: 182, y: 268, r: 32, label: 'The top watermelon is gone' },
      { x: 344, y: 272, r: 32, label: 'The apples left the scale' },
      { x: 418, y: 278, r: 34, label: 'A spice cone turned purple' },
      { x: 66, y: 238, r: 34, label: 'The umbrella lost its tip ball' },
      { x: 214, y: 390, r: 36, label: 'A chicken wandered off' },
      { x: 516, y: 316, r: 40, label: 'The basket cat turned dark' },
      { x: 368, y: 82, r: 28, label: 'A bird flew away' },
      { x: 148, y: 340, r: 40, label: 'Mangoes became limes' },
    ],
  },
  {
    id: 'dermaga', name: 'Level 3 · Dermaga Sore', scene: 'a harbour at sunset', draw: drawDermaga, time: 240,
    diffs: [
      { x: 69, y: 72, r: 44, label: 'The lighthouse lamp went dark' },
      { x: 196, y: 208, r: 34, label: 'The small boat lost its flag' },
      { x: 420, y: 228, r: 46, label: 'The big sail turned pink' },
      { x: 448, y: 264, r: 34, label: 'The right pier lamp went dark' },
      { x: 282, y: 336, r: 44, label: 'The sign now says PELABUHAN' },
      { x: 219, y: 374, r: 36, label: 'The fish basket is empty' },
      { x: 300, y: 400, r: 38, label: 'The crab scuttled away' },
      { x: 106, y: 336, r: 42, label: 'The harbour cat got a party hat' },
      { x: 392, y: 118, r: 30, label: 'An extra gull arrived' },
      { x: 492, y: 262, r: 40, label: 'The little boat lost its flag' },
      { x: 120, y: 264, r: 34, label: 'The left pier lamp turned green' },
      { x: 390, y: 378, r: 42, label: 'The net floats turned yellow' },
    ],
  },
];
