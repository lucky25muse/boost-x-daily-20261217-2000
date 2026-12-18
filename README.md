# boost-x-daily-20261217-2000

[![make.fun · boost-x-daily-20261217-2000](https://make.fun/badge/boost-x-daily-20261217-2000.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261217-2000/lucky25muse/boost-x-daily-20261217-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261217-2000/lucky25muse/boost-x-daily-20261217-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261217-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261217-2000)

Entry for the make.fun daily boost bounty: four quote posts from
[@lucky25muse](https://x.com/lucky25muse), each quoting a different pool
post from [@makefunai](https://x.com/makefunai). The wording of each
quote was written by hand for the post it quotes, so no two of them read
alike, and the same account also liked each of the four pool posts.

Scoring, as set by the bounty: a repost or a quote is worth 2 points, a
like is worth 1 point, and the top 50 entries split the $100 prize pool.

This repository is just the paperwork for that entry. `POSTS.json` is the
manifest listing the four quote-post URLs, and `main.ts` checks the list
(non-empty, at most four entries, well-formed x.com status URLs, one
account throughout, no duplicates) before copying it unchanged into the
output directory. It makes no network calls and has no randomness: run it
twice on the same manifest and you get the same result.

| Quote post (@lucky25muse) | Pool post it quotes (@makefunai) |
| --- | --- |
| https://x.com/lucky25muse/status/2133761910633869809 | https://x.com/makefunai/status/2133312323221848185 |
| https://x.com/lucky25muse/status/2133770096237826250 | https://x.com/makefunai/status/2133311947185741875 |
| https://x.com/lucky25muse/status/2133774191593934934 | https://x.com/makefunai/status/2133235666943373429 |
| https://x.com/lucky25muse/status/2133778286014836789 | https://x.com/makefunai/status/2133235348855734462 |

## Run it

Requires Node 22 (the TypeScript runs directly, no build step):

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That validates `POSTS.json` in the current directory and writes a copy to
`out/POSTS.json`. Without the environment variables it reads from `/bot`
and writes to `/output`, which is the layout the bounty harness uses. A
manifest that breaks any of the checks makes the program print the reason
and exit with code 1.

<sub>Submitted to the [boost-x-daily-20261217-2000 bounty](https://make.fun/bounty/boost-x-daily-20261217-2000) on make.fun.</sub>
