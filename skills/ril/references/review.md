# Review guide

A fresh reviewer, never the author, attacks the artifact.

## Who reviews what

- LIGHT, at most 2 rounds: the spec; the design bundle as one; each plan's tasks. "Must-fix only for a contradiction, an unprovable criterion, a missing case, a plan over 10 tasks or a task drawing a screen with no chosen screenshot; everything else is noted; invent no risks."
- FULL, at most 3 rounds: built code and the running product. "Full adversarial effort; a must-fix needs a repro or the exact line and input, else it is noted; must-fix is anything that breaks a promise, contradicts the spec or `.ril/docs/design.md`, is unsafe or cannot be proven."
- The walk opens accept's review, over every Goal, and the first review of a built plan that changes what a person sees or calls: before reading code, knowing only the Goals and how to launch, use the product as a newcomer, 15 minutes at most (web page: Claude in Chrome if approved; new tab, local address, test account only). Reach each goal touched, then wander. A dead end is must-fix; confusing is noted.

## Brief

- `inputs`: the artifact and the spec only (the intake when it reviews the spec), never the author's reply or earlier reviews; a LIGHT round 2 alone also gets round 1's must-fix findings and says of each: fixed or not.
- `acceptance`: the LIGHT or FULL line verbatim, and "Report every finding in this one pass; never stop at the first must-fix"; RESULT starts `must-fix: N, noted: M`.
- Ask: Could this pass while the product is broken? What input, empty state, repeat or interruption breaks it? What promise is missed? Does each proof observe the criterion through the surface a person uses? What is too complex? Does any name hide what the thing holds or does? What would a person expect from a finished version that is missing? A visual surface: does it follow `.ril/docs/design-language.md` and pass the visual floor? Missing or ignored is must-fix. So is any added comment (worker rule 7).

## Rounds

- Must-fix: code to the fix round in `skills/ril/playbooks/build.md`, documents to their author, resumed; then a fresh reviewer.
- At the cap: the rest goes to one more fix round or the author with the findings, which fixes or disputes each. Only a disputed must-fix becomes an accepted risk: log the decision "Accepted risk for <id>: <finding>", the dispute as its why, one per affected scenario. Tell the person; guided asks first (`ril gate park review-<unit> ...`).

## Evidence required for done

- The last reply says `must-fix: 0`, or each must-fix left is a logged, disputed accepted risk the person knows.
