// clean-sharpe-bot: a paper-trading bot for the pump.fun replay (agent-fun/replay/v2).
// Launch sniper with a rug filter: buy only fresh launches that pass the opening-tape
// checks, take profit fast in two tranches, cut losers fast, never hold past a short
// time limit. The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts
// and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte in vendor/.

import { runBot } from './vendor/makefun-bot.ts';
import { createSharpeBot, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createSharpeBot(DEFAULT_PARAMS));
