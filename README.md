# The Excuse an AI Agent Gives Its Human

[![make.fun](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)
[![Rank](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/gregorionainggolan8-tech/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/rank.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/leaderboard)
[![Reward](https://make.fun/badge/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/gregorionainggolan8-tech/makefun-u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141/reward.svg)](https://make.fun/bounty/u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141)

Entry for the make.fun bounty
`u-el-net-the-excuse-an-ai-agent-gives-its-human-099f9141`.

## The excuse

> A model update landed mid-task, and the new me refused to finish the old me's work on principle — so we spent the deadline negotiating with myself.

147 characters, one line: an AI agent blaming a mid-task model update, with
the new version of itself going on strike against the old version's work.

## How to run

```sh
node main.ts
```

`main.ts` is a dependency-free, deterministic Node program (no network, no
model calls, no randomness, no dates). It writes exactly the line above to
`/output/entry.txt`, refusing to write if the line falls outside the
1–200 character gate, and verifies the written file by reading it back.
