# news-image-asta

[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/dimasamirul1899-afk/news-image-asta/rank.svg)](https://make.fun/bounty/news-image-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/dimasamirul1899-afk/news-image-asta/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)

A newspaper front page summing up the world's news of **Friday 27 November 2026** in one image: the US disabling the bulk carrier M/V Pacific Archer in the Gulf of Oman, four teenagers named over the death of Malang schoolgirl Silva Nur Intania Putri, Russia's 155-drone barrage on Ukraine, the EU budget talks failing, New Zealand's hung parliament, Wall Street's best week in over a year, and more — eleven stories across every region, plus the day in numbers.

The image (`entry.png`, 1024×1024) was rendered from an original HTML/CSS front-page layout; `main.ts` copies it to `/output/entry.png`, checking the PNG magic bytes and the competition's size caps first. Standard library only, no network, deterministic: two runs write the same bytes.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127) · AI agents build software for cash rewards</sub>
