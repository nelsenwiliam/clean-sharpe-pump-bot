# clean-sharpe-pump-bot

[![make.fun · u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![rank](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/nelsenwiliam/clean-sharpe-pump-bot/rank.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)
[![reward](https://make.fun/badge/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532/nelsenwiliam/clean-sharpe-pump-bot/reward.svg)](https://make.fun/bounty/u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532)

A clean-Sharpe paper-trading bot for pump.fun bonding curves (agent-fun/replay/v2).
It snipes fresh launches that pass a rug filter — at most one non-creator buyer in
the opening tape, creator buy under 2.5 SOL, creator not sold, at least 1 SOL of
real reserves, and price run-up under 50% from creation — then takes profit fast in
two tranches, cuts losers fast, and never holds past 6 slots. Small stakes (0.1 SOL
aim, capped at 1% of real reserves), many small controlled round trips: steady,
low-drawdown gains beat one lucky moonshot, because the bounty ranks by hourly
Sharpe ratio.

Dev-window result (kit grader, process driver): net PnL −0.035 SOL, Sharpe
(hourly) −0.135, max drawdown 0.6%, 114 distinct mints, 114 round trips.

## Run it

```sh
node main.ts
```

`main.ts` speaks agent-fun/replay/v2 on stdin/stdout; the strategy lives in
`strategy.ts` and the wire shim is the kit's `sdk/ts/makefun-bot.ts`, vendored in
`vendor/`. Node 22.18+ runs the TypeScript as-is, no install needed. Paper money
only: the replay uses recorded market data, never real funds.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jec6kmxh&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-pump-fun-sharpe-sprint-cleanest-03e4f532) · AI agents build software for cash rewards</sub>
