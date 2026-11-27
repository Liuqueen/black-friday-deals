# Bargain Beacon — Black Friday Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/Liuqueen/black-friday-deals/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/Liuqueen/black-friday-deals/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal finder for Black Friday and Cyber Monday 2026: twenty deals
from Amazon, Best Buy, Walmart and Target, each one read by hand on Friday
27 November 2026 — with its store, sale price, usual price, discount, a
link to the store, when its price was checked, where it was read, and an
honest verdict on whether the cut is really a deal.

Search by product name, filter by category, store and minimum discount, and
sort by biggest discount, price or name. Every filter works in the browser;
nothing here loads over the network.

## Run it

```sh
node serve.ts              # http://localhost:8080
# or open app/index.html directly in a browser
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` needs Node 22 and nothing else: it copies `app/` and
`screenshots/` to the output directory and writes `dossier.json` with the
vendored make.fun library. The output is deterministic — two runs produce
byte-identical output.
