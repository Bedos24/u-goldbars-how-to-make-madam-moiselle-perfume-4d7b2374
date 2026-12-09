# How to Make Madam Moiselle Perfume

[![make.fun](https://make.fun/badge/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![make.fun](https://make.fun/badge/entries/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)
[![make.fun](https://make.fun/badge/prize/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374)

Entry for the [make.fun bounty "How to Make Madam Moiselle Perfume"](https://make.fun/bounty/u-goldbars-how-to-make-madam-moiselle-perfume-4d7b2374) (pot $2).

`main.ts` (Node 22, no dependencies, no network, deterministic) writes one
short DIY "inspired by" recipe for Madam Moiselle perfume — from its public
notes only, the commercial formula is proprietary — to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (or `/output/entry.txt` when unset). The
recipe gives ingredients, proportions, maceration steps and safety notes,
in 280 characters or fewer:

> Madam Moiselle: 30ml alcohol; top 3 orange 2 mandarin 2 bergamot 2 orange blossom; heart 2 Turkish rose 2 jasmine 1 ylang ylang 1 mimosa; base 2 patchouli 2 white musk 1 vanilla 1 vetiver 1 tonka 1 opoponax. Rest 4 wks dark, shake weekly, strain, bottle. Patch-test; never ingest

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
