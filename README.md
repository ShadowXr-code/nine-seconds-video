# Nine Seconds — video for make.fun's "Nine seconds before the deadline" bounty

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ShadowXr-code/nine-seconds-video/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/ShadowXr-code/nine-seconds-video/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

A 40-second vertical video (1080×1920) about the final seconds before a
make.fun contest closes: the clock running 10.0 → 0.0 in slow motion as nine
entries land, the leaderboard settling live, the last entry — "Midnight
Runner" — stealing first place with 0.8 seconds left, and the moment the
board locks. It says plainly what was at stake ($100, top 50 paid, 1st takes
$20) and what the last entry was, then ends on make.fun's referral end card
with the referral code typed in.

- `video.mp4` — the rendered video (H.264 + AAC, 40 s, 1080×1920)
- `POST.json` — the X post's address once it is posted (placeholder until then)
- `main.ts` — entrypoint: copies `POST.json` to `/output` (Node 22, stdlib only)

## How it was made

Every frame was drawn in code (Python/PIL) and encoded with ffmpeg, with a
synthesised soundtrack (rising drone, accelerating ticks, heartbeat, LOCK
boom). The end card is make.fun's own transparent 9:16 card from the press
pack (`https://make.fun/press/manifest.json`), laid over the frozen last frame
exactly as issued — never redrawn, re-coloured, cropped or cut — with the
referral code typed into its empty field.

## Posting

Post `video.mp4` natively on X from the public account @GhostedXXV with
this text (make.fun link + play code):

> 9 seconds left. $100 on the line. One last entry steals it all. ⏱️
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600
>
> makefun-badger-tollway-duck

Then replace the placeholder in `POST.json` with the real post URL and
submit the entry.
