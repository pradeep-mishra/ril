# Review guide

Never the author: a fresh reviewer attacks documents and screens; built code, the checker that then proves it.

## Who reviews what

- LIGHT, one round each: the spec with its parts; the design, as one, before any screen is drawn. "Must-fix only for a contradiction, a costly decision that will not hold, an unprovable criterion, a missing case or a plan too large for one implementer; everything else is noted; invent no risks."
- FULL, one round: built code and the running product. "Full adversarial effort on what a person will really do. Must-fix, with a repro or the exact line and input: a broken promise, a contradiction of the spec or `.ril/docs/design.md`, a fault in normal use, lost data, money, security, privacy. A rare fault (a crash at one exact moment, lag, heavy load, input nobody would send) is must-fix only on design.md's costly places; elsewhere note it as `before live` and do not hunt for more."
- The walk opens accept's review, over every Goal, and that of a plan or small change that changes what a person sees or calls, over only what changed: before reading code, knowing only the Goals and how to launch, use the product as a newcomer, 15 minutes at most (web page: Claude in Chrome if approved and connected, else Playwright, never a prewritten script: each click chosen from the last screenshot; new tab, local address, test account only). Reach each goal touched, then wander. A dead end is must-fix; confusing is noted.

## Brief

- `inputs`: the artifact and the spec (the intake when it reviews the spec; for built code also the design documents and what the proof needs), never the author's reply or another's review.
- `acceptance`: the LIGHT or FULL line verbatim, and "Report every finding in this one pass; never stop at the first must-fix"; RESULT starts `must-fix: N, noted: M`.
- Ask: Could this pass while the product is broken? Its builder wrote the tests: is one loosened, hollow or missing (must-fix)? What input, empty state or repeat breaks it? What promise is missed? What is too complex? Does any name hide what the thing holds or does? What would a person expect from a finished version that is missing? A visual surface: does it follow `.ril/docs/design-language.md` and pass the visual floor? Missing or ignored is must-fix. So is any added comment (worker rule 7).

## Rounds

- Must-fix: code to the fix round in `skills/ril/playbooks/build.md`; documents to their author, resumed; then the reviewer, resumed, says of each: fixed or not.
- Still open then, or in code at the cap: its author fixes or disputes it. Only a disputed must-fix becomes an accepted risk: log the decision "Accepted risk for <id>: <finding>", the dispute as its why, one per affected scenario. Tell the person; guided asks first (`ril gate park review-<unit> ...`).

## Evidence required for done

- Each must-fix is fixed (in code: its failing test is now green), or is a logged, disputed accepted risk the person knows.
