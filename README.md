[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/vansouthrace/worst-sentence-code-review/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/vansouthrace/worst-sentence-code-review/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

# The Worst Sentence in a Code Review

One line, 77 characters: the single most painful sentence you could hear in
a code review.

> Can we just delete the test that fails? The test is clearly the problem here.

`main.ts` writes that line to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` outside the grader), and refuses to write
anything outside the gate's 1–280 characters. The line stands alone, with
no setup and no explanation around it.

## License

MIT — see `LICENSE`.
