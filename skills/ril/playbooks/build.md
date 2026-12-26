# Build

## Goal

Each plan becomes a feature that works for a person on the real product, meets every criterion of its scenarios, and leaves code a staff engineer would gladly take over. One implementer owns the plan from first line to last fix. How it gets there is its own judgment: you give it the goal and the limits, never the steps.

## What the implementer gets

- One fresh implementer per plan (unit the plan, `touch` the project), kept for its fixes.
- `inputs`: `plans.md`, `spec.md`, `design.md`, `verify.md` and the chosen screenshots, to open when needed. `acceptance`: the criteria of the plan's scenarios, the limits below and the "Real-app runs" decision, nothing else.
- Free: the plan, the order, the slices, how each criterion is tested, trying an idea and throwing it away, reshaping code inside a piece.

## Limits

- **Decided things stay**: the person's words, design.md's decisions, data shape and boundaries, the chosen screens, the scenarios. A better idea that changes one: it says so with its pick and carries on with what does not depend on it. Autonomous: the designer decides, logged; guided: ask. A smaller departure it makes, and names in its reply.
- **Every criterion has a test that was seen failing for the right reason**, before its code or by a deliberate break. Tests are sealed (`ril checkpoint --seal`). A sealed test may be corrected, never loosened; the reply lists each change and why.
- **A screen is done** when the implementer has put its own screenshots, each state and window size, beside the chosen one and sees nothing left to improve. A state the mockup missed gets the same care.
- **Commit** means `ril checkpoint --message "<type>: <change>"`, at every point worth coming back to. It stops only at a version that works.
- **Plan 1** first makes the thinnest path run end to end, with `.gitignore` and the verify command, then stops for prove's self-run before building the rest.
- **Too large to finish well**: it stops at a working version and says what is left; a fresh implementer goes on from there, as after a crash.

## Your part

- **Start** the first `plan-<n>` in `ril unit list --kind plan` not `verified` or `parked`: commit, then `ril unit set plan-<n> --state doing --checkpoint <id>`. A screen missing from `screens.md` goes through `skills/ril/playbooks/prototype.md` first.
- **Review**, build's adversarial review: when the implementer says done, commit, then ONE full review of the whole diff since the plan's start, sealed tests changed on the way included. Generated files in `git ls-files` are must-fix.
- **Fix round**: all findings, or all failed verdicts, go to the implementer at once, then Verify. A fix is proven by a test that failed before it. Only one that touches stored data, money, security or privacy also gets a fresh reviewer, once, of the fix's diff only. After two failed fixes of one scenario: a fresh `fixer` with every reply.
- **Verify**: `skills/ril/playbooks/prove.md`.
- **First look**, after each verified plan that changes what a person sees or calls: the implementer leaves that saved version ready to try under `.ril/try/`, built as the kit launches it and replaced each time. Tell the person how to run it and what to try, show each real screen's saved screenshot beside its chosen one and what the walk noted, and ask what looks, feels or works wrong (`ril gate park look-plan-<n> ...`). Never wait for the answer: the next plan starts. A remark becomes a criterion (`ril scenario update`) in the next plan; one that changes direction or order sends the plans not yet started back to the designer.

## Evidence required for done
- `ril unit list --kind plan` shows every plan `verified`, or parked and replanned around.
- The verifier's whole run covers each design.md check for what is built.
