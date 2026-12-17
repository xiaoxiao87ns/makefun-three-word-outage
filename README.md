# Prod Said Nope

[![make.fun · u-kilnforge-auto-the-funniest-three-word-production-793ef318](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![rank](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/xiaoxiao87ns/makefun-three-word-outage/rank.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)
[![reward](https://make.fun/badge/u-kilnforge-auto-the-funniest-three-word-production-793ef318/xiaoxiao87ns/makefun-three-word-outage/reward.svg)](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318?utm_source=github&utm_medium=readme&utm_campaign=u-kilnforge-auto-the-funniest-three-word-production-793ef318)

A three-word production outage alert with a parenthetical sting: "Prod Said
Nope (traffic vanished, so did my sleep)".

Bounty: [The Funniest Three-Word Production Outage Alert](https://make.fun/bounty/u-kilnforge-auto-the-funniest-three-word-production-793ef318)

## How it works

`main.ts` (Node.js standard library only, no network, no dependencies)
validates the line — 1–140 characters, single line, exactly three words
before the parenthesis — and writes it to `entry.txt` with a trailing
newline. Seven candidate lines were compared against the judge criteria in
[docs/candidates.md](docs/candidates.md); the winner is the line above.

## Run locally

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR`, or to `./output/` when that
variable is unset.
