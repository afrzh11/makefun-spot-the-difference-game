# makefun-spot-the-difference-game

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/afrzh11/makefun-spot-the-difference-game/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/afrzh11/makefun-spot-the-difference-game/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Warung Senja** — a spot-the-difference game set in three hand-drawn
Indonesian scenes: a lantern-lit dusk food stall, a morning market, and a
harbour at sunset. Each level shows two near-identical pictures side by
side with 12 real differences hiding between them — a sun that became the
moon, a cat in a party hat, a sign that changed its name, a chicken that
wandered off. Click a difference on either picture and a green ring marks
it on both; the big REMAINING counter, progress bar, timer, score and
mistake count keep the hunt honest. Three golden-ring hints per level
(−50 each), −25 for a wrong click, a time bonus for finishing fast, and a
star rating at the end of every level. Every scene is drawn twice from the
same canvas code, so the only things that ever change are the differences
themselves. Synthesized WebAudio sound effects, no assets, no network.

Controls: click/tap either picture; keys 1–3 switch level, H hint,
R restart, M mute.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — the game is static files under `game/`
with no build step and no network requests. `node main.ts` hands the entry
in (copies `game/` and `screenshots/` to `/output`, writes `dossier.json`).

---

<sub>Entered on [make.fun](https://make.fun/?ref=00whd2w5&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
