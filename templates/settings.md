# Settings

Change a line here, or just tell RIL: your latest word wins. It holds from the next worker on.

Mode: autonomous
Pace: steady
Depth: real users
Your say: how it looks
Worker model: opus
Comments in code: none

## Your own rules
<!-- One per line, in your own words, for example: "- Always use Postgres." -->

## What each one means
- Mode: `autonomous` (RIL decides and tells you) or `guided` (you also sign off each stage's key document).
- Pace: `steady` (at most two plans open) or `fast` (independent plans side by side: more tokens, less time).
- Depth: `personal`, `real users` or `production` (money, private data): how hard the checks try. The safety checks always run.
- Your say: `how it is built`, `how it looks`, `both` or `neither`: the choices RIL waits for you to make.
- Worker model: `opus`, or the one you name.
- Comments in code: `none` (strict, in an existing project too; comments already there stay) or `allowed`.
- Your own rules change any default. A check you drop is reported as not proven, and a builder's own word never counts as proof.
