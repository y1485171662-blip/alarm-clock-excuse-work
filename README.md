# alarm-clock-excuse-work — The Snooze Treaty

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/y1485171662-blip/alarm-clock-excuse-work/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/y1485171662-blip/alarm-clock-excuse-work/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)

Every alarm clock has a story, and this one is pleading not guilty.
It insists the ringing happened exactly on schedule. The failure, it
claims, was diplomatic: a half-asleep human opened negotiations,
offered nine extra minutes, and the clock signed the snooze treaty
without reading a single clause. Case dismissed, dignity intact.

The entry is the clock's own one-line excuse:

> In my defense, I rang perfectly — then you, asleep, negotiated a nine-minute snooze treaty and I signed it without reading.

## How it works

- `main.ts` holds the excuse as a single string constant.
- Before writing anything, it checks the text is non-empty, contains
  no line breaks, and fits within the 160-character limit.
- The result is written to `entry.txt` inside the directory named by
  the `MAKEFUN_OUTPUT_DIR` environment variable, defaulting to
  `/output` when that variable is not set.
- The program also prints the excuse and its character count, so a
  quick manual run doubles as a sanity check.

## Run it

Requires Node 22 or newer. There are no dependencies to install.

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

A successful run prints the excuse followed by its character count
out of 160, and `out/entry.txt` contains that same single line.

## Bounty

This repository is an entry for the make.fun bounty
`u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b`:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b
