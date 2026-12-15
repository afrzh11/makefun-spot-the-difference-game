// Tiny synthesized sound effects — no audio files, no network.
'use strict';
const Sfx = (() => {
  let ctx = null, muted = false;
  function ensure() {
    if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { /* silent */ } }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(freq, t0, dur, type = 'sine', vol = .16) {
    if (muted || !ensure()) return;
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(vol, ctx.currentTime + t0);
    g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(ctx.currentTime + t0); o.stop(ctx.currentTime + t0 + dur);
  }
  return {
    found() { tone(880, 0, .14); tone(1318, .09, .22); },
    miss() { tone(196, 0, .2, 'triangle', .14); },
    hint() { tone(1568, 0, .12, 'sine', .1); tone(1568, .16, .12, 'sine', .1); },
    win() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .13, .32)); },
    toggle() { muted = !muted; return muted; },
    get muted() { return muted; },
  };
})();
