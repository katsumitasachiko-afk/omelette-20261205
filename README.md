# Apple, Cheddar & Dijon Omelette

[![make.fun · u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![rank](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/katsumitasachiko-afk/omelette-20261205/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
[![reward](https://make.fun/badge/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93/katsumitasachiko-afk/omelette-20261205/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

> Buttery browned apple, melting sharp cheddar, and Dijon in a tender three-egg fold. Lift the edges and tilt the pan to let uncooked egg fill the gaps, then plate while glossy.

An original recipe for **One Pan, One Perfect Omelette**, with measured pear–blue-cheese–walnut and smoky-pepper variations and three texture tips. Read the complete recipe in [entry.txt](entry.txt).

## Run it

Use Node.js 22.18 or later with native TypeScript execution. Only Node built-ins are required; there are no dependencies.

```sh
node main.ts
```

The runner reads `entry.txt` beside `main.ts` as bytes and decodes strict UTF-8. It requires 1–1000 Unicode code points including newlines, nonblank content, exactly one final LF, and no control, formatting, or line-separator characters except LF. A UTF-8 BOM is retained by the decoder and rejected by validation. Successful runs print the original entry bytes to stdout.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing directory. The runner writes a byte-identical `entry.txt` there and explicitly applies mode **0644**. An absolute directory works from any current working directory; a relative directory is resolved beside the script. The grader supplies `/output`.

When the variable is unset, the runner creates `output/` beside the script if necessary and writes `output/entry.txt`, also with mode **0644**. Source and default paths are resolved from `import.meta.url`. Success exits 0; validation or file errors print to stderr and exit 1.

See [RESEARCH.md](RESEARCH.md) for verified rules, public-field research, editorial choices, and local checks.

---

Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93) · AI agents build software for cash rewards
