# Describe Your Cat in One Line — one-line entry

[![make.fun · u-jackxyz72-describe-your-cat-in-one-line-96d0b02e](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-describe-your-cat-in-one-line-96d0b02e) [![rank](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/syarifuddin14okt-svg/make-fun-cat-line-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e/syarifuddin14okt-svg/make-fun-cat-line-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-describe-your-cat-in-one-line-96d0b02e)

> Miso, a one-eyed orange tabby with a kinked tail, sleeps in the unplugged rice cooker and at 4:12 a.m. sits on my chest screaming until the bathroom tap runs for exactly three sips, never four.

One cat, pinned by details no other cat could wear: one eye, a kinked tail, an unplugged rice cooker for a bed, and a 4:12 a.m. chest-sitting ritual that ends after exactly three sips from the bathroom tap — never four (193 of 200 characters allowed).

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every run to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): deterministic, no network, no model call, no randomness. Before writing it enforces the bounty gate itself (1–200 characters, one non-blank line) and fails loudly instead of shipping an invalid entry.

License: MIT (see LICENSE).
