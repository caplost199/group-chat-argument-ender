# Group-Chat Argument Ender

[![make.fun bounty](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![rank](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/caplost199/group-chat-argument-ender/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)
[![reward](https://make.fun/badge/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/caplost199/group-chat-argument-ender/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-namduong-dev1809-the-one-reply-that-ends-any-group-b7630e26)

One deadpan reply that ends any heated group-chat argument instantly — built for make.fun's "The One Reply That Ends Any Group-Chat Argument" bounty.

## The reply

> Referee ruling: argument suspended. Admin just sent the screenshot to Mum; next voice note chooses the holiday hotel and pays the deposit. Case closed.

24 words, 151 characters — within the 25-word / 280-character limit, on a single line.

It works like a mock-official referee ruling, then stacks concrete consequences nobody wants to trigger: the admin has already screenshotted the thread to Mum, and whoever speaks next — by voice note — inherits choosing the holiday hotel and paying the deposit. Silence suddenly becomes the cheapest, safest option for everyone.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-groupchat node main.ts
```

This writes the reply (no trailing newline) to `$MAKEFUN_OUTPUT_DIR/entry.txt`, falling back to `/output/entry.txt`, and prints it. No network, no randomness — byte-identical on every run. The program self-checks the 1–280 character, ≤25 word, single-line limits before writing.

## License

MIT — see [LICENSE](LICENSE).
