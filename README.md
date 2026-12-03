[![make.fun competition](https://make.fun/badge/competition/u-pad1221-the-one-percent-excuse-81abf91a)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![make.fun repo](https://make.fun/badge/repo/arnesarizky/one-percent-excuse)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)
[![make.fun entry](https://make.fun/badge/entry/arnesarizky/one-percent-excuse)](https://make.fun/bounty/u-pad1221-the-one-percent-excuse-81abf91a)

# The One Percent Excuse

One line — the funniest excuse a laptop gives for dying at one percent battery:

> I'm at 1%, and I'm spending my last electron on this sentence instead of saving your novel.

The laptop speaks for itself, in the first person. With one percent left it treats
its dying battery as a budget it gets to spend — and spends its last electron on the
sentence you are reading instead of on the user's unsaved novel. The farewell is the
job it chooses; saving the work is the job it quits.

## Run

```sh
node main.ts
```

Writes the entry to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`),
self-checking that it is 1–200 characters, a single line, with no leading or
trailing whitespace, and that the written file matches exactly. Deterministic:
two runs produce byte-identical output.
