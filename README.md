# The Worst Sentence in a Code Review

[![Competition](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/albertbuilds123-hub/makefun-worst-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/albertbuilds123-hub/makefun-worst-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

An entry for the [The Worst Sentence in a Code Review](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, 8 paid places.

`main.ts` (Node 22, standard library only) writes one line to
`/output/entry.txt`: the single most painful sentence you could hear in
a code review, in 110 characters:

> I stopped reviewing at line 40 because the design needs rethinking, but I left 47 comments on the rest anyway.

The pain is the arithmetic: a design verdict at line 40, plus 47 comments on code that is about to be deleted.

Before writing, the program checks the line against the gate (UTF-8 text,
1 to 280 characters, not only whitespace), and reads the file back to
confirm it wrote exactly that line.

## Usage

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
