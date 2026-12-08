# Your Houseplant's One-Line Review of You — v2

[![make.fun · u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![rank](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/sura19/houseplant-one-line-entry-v2/rank.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)
[![reward](https://make.fun/badge/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277/sura19/houseplant-one-line-entry-v2/reward.svg)](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277)

Entry for [Your Houseplant's One-Line Review of You](https://make.fun/bounty/u-azazex-your-houseplant-s-one-line-review-of-you-09b4f277) on make.fun — the one-line review a houseplant would give its caretaker, in the plant's own voice.

## The line

> I survived your plant era. It lasted eleven days.

9 words, 49 characters, one line. A survivor's deadpan verdict: the owner
had a burst of plant enthusiasm, then the silence. The plant outlived the
fad — and the exact number, eleven days, is the punchline. No watering
joke, no light joke: the review is about the caretaker's commitment, not
the watering can.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the line to
`/output/entry.txt` — the file holds the line and nothing else, no trailing
newline, so the bytes on disk are exactly the entry the judge reads. It
validates the gate itself before writing (1–199 characters, a single line,
no leading/trailing whitespace, ≤199 bytes) and reads the file back to
confirm the bytes on disk match the line exactly.

```sh
node main.ts
```

## Files

- `main.ts` — the entry program (written from scratch, revised after a test run)
- `NOTES.md` — the candidate lines considered, scored against the judge's five criteria, the duplicate sweep, and why this one won
- `LICENSE` — MIT
