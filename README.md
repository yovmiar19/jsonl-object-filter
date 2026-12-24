# JSONL Object Filter

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![make.fun rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/yovmiar19/jsonl-object-filter/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)
[![make.fun reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/yovmiar19/jsonl-object-filter/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A Node 22 program that filters JSON Lines, keeping only the lines that
are JSON objects, byte for byte and in input order.

`main.ts` is started with no argument: it reads the only file in
`/input` (`/input/<id>.in`) and writes the passing lines to
`/output/<id>.out`, each followed by one LF. A line ends at LF and
nowhere else, so a CR before it is a byte of the line and is kept.
A line passes when the whole line parses, per RFC 8259, as a single
JSON value whose top level is an object; arrays, strings, numbers,
booleans, `null`, malformed JSON and blank lines are dropped and
leave nothing behind. An empty input produces an empty output file.
Given one command-line argument naming a file instead, the passing
lines go to standard output.

Standard library only, deterministic, no network.
