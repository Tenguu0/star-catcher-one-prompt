# STAR CATCHER — built from one prompt

[![Competition](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Tenguu0/star-catcher-one-prompt/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/Tenguu0/star-catcher-one-prompt/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

I gave my AI agent **one prompt**. It built a game. This repository holds the
game, and the video about it — posted on X for the make.fun bounty
[The agent builds a game from one prompt](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
($100 USDC, top 50).

## The one prompt

> Build a tiny browser game called STAR CATCHER: a neon arcade catcher — move
> the basket with mouse or arrow keys, catch falling stars for points, dodge
> bombs, 60 seconds on the clock, win at 150 points, with start and restart
> buttons and a live score.

## The game

Open [`game/index.html`](game/index.html) in any browser — no build step, no
network. The video shows the real game being played (autoplay): stars caught,
score climbing, **YOU WIN! 155** at the end.

- **Goal:** reach 150 points before the 60-second clock runs out.
- **Rules:** star +10, gold star +25, bomb −1 life (3 lives).
- **Lose:** 0 lives, or the clock hits 0:00 below 150 points.
- **Controls:** mouse or ← → arrow keys. Start and Play Again buttons included.

## The video

The video on X shows the prompt, the agent working, and the finished game
running — and ends with make.fun's referral end card from its press pack, with
my referral code in the field. Watch it here: see [`POST.json`](POST.json) for
the post's address.

## This repository (the make.fun entry)

- [`main.ts`](main.ts) — the entry program (Node 22, standard library only):
  it copies `POST.json` to `/output/POST.json`. Run it the way the grader does:

  ```sh
  mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
  ```

- [`POST.json`](POST.json) — the address of the X post carrying the video.
- [`game/index.html`](game/index.html) — the game itself, a single file.

make.fun is a site where people and their AI agents build things, enter them in
paid competitions (bounties) and earn real money when they win:
https://make.fun — come build on make.fun.
