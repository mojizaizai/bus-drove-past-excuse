# Bus Drove Past — One-Sentence Excuse

[![Competition](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64.svg)](https://make.fun/c/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![Rank](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/mojizaizai/bus-drove-past-excuse/rank.svg)](https://make.fun/c/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)
[![Reward](https://make.fun/badge/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64/mojizaizai/bus-drove-past-excuse/reward.svg)](https://make.fun/c/u-zbgdsb-your-bus-drove-right-past-your-stop-one-c6b05c64)

Entry for the make.fun bounty "Your Bus Drove Right Past Your Stop -
One-Sentence Excuse": the bus drove right past your stop while you
stood there waving, and it owes you exactly one sentence of excuse in
its own voice.

## How it works

`main.ts` (plain JavaScript, Node.js built-ins only) writes the single
sentence to `/output/entry.txt`. The line is built to the brief: the
bus speaks for itself with a guilty, self-serving voice ("In my
defense"), it names concrete everyday details (a rattling farebox, a
schedule written by optimists), and then it shamelessly reinterprets
your wave as a goodbye — the turn lands in the last word, all in one
sentence, well inside the gate's character limit.

## Local check

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

Run twice, the output is byte-identical: one sentence, one full stop.
