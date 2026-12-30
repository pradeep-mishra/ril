# Build

## Goal

Each plan becomes a feature that works for a person on the real product, meets every criterion of its scenarios, and leaves code a staff engineer would gladly take over.

## What the implementer gets

- One fresh implementer per plan (unit the plan, `touch` the project folder and, side by side, its copy: until the join, product code and tests only in the copy), kept for its fixes.
- `inputs`: `plans.md`, `spec.md`, `design.md`, `verify.md`, `proof-kit.md` and the chosen screenshots. `acceptance`: the criteria of the plan's scenarios and the limits below, nothing else.
- Free: the plan, the order, the slices, patterns and structure inside a piece, how each criterion is tested, reshaping code. It brings today's best practice for the stack, looked up when unsure, fitted to the project.

## Limits

- **Decided things stay**: the person's words, design.md's decisions, data shape and boundaries, the chosen screens, the scenarios. A better idea that changes one: it says so with its pick and carries on with what does not depend on it. Guided, or where "Your say" covers it: ask; else the designer decides, logged. A smaller departure it makes, and names in its reply.
- **Every criterion has a test that was seen failing for the right reason**, before its code or by a deliberate break. Tests are sealed (`ril checkpoint --seal`). A sealed test may be corrected, never loosened (dropping a check the person's own rule drops is not loosening); the reply lists each change and why.
- **A screen is done** when the implementer has put its own screenshots, each state and window size, beside the chosen one, mended what fails the visual floor, and sees nothing left to make more beautiful.
- **Commit** means `ril checkpoint --message "<type>: <change>"` (in a copy: `git commit`), at every point worth coming back to, the scan for keys and passwords green first. It stops only at a version that works.
- **Plan 1** first makes the thinnest path run end to end, with `.gitignore` and the verify command, then stops for prove's self-run before building the rest.
- **Too large to finish well**: it stops at a working version and says what is left; a fresh implementer goes on from there, with its steps file.

## Your part

- **Start** the first `plan-<n>` in `ril unit list --kind plan` not `verified`, `parked` or open: commit, then `ril unit set plan-<n> --state doing --checkpoint <id>`. Its screens without a chosen screenshot go through `skills/ril/playbooks/prototype.md` first, while the plan before is built.
- **Check**: when the implementer says done, commit, then one fresh checker (a `verifier`, `--unit plan-<n>`; in plan 1 the self-run's, resumed): the FULL review (`skills/ril/references/review.md`) of the whole diff since the plan's start, sealed tests included, then, once joined, the proof (`skills/ril/playbooks/prove.md`). Generated files in `git ls-files` are must-fix. A must-fix is a failed verdict for the scenario it touches.
- **Fix round**: all findings, failed verdicts and slow checks go to the implementer at once; then the same checker, resumed, takes only the fix and what it can reach. A fix is proven by a test that failed before it. One touching stored data, money, security or privacy gets a fresh checker instead. After two failed fixes of one scenario: a fresh `fixer` with every reply.
- **Side by side.** After plan 1 is proven, each plan is built in its own copy (`git worktree add .ril/copies/plan-<n> -b plan-<n>`, which the project's tools ignore).
  - Steady: when a plan goes to its checker, the next starts, from that version if it rests on it; at most two open. Fast: every plan that rests on nothing unproven and shares no area with an open one, as the computer carries; heavy runs take turns.
  - A built plan goes to its checker before a new one starts. The checker reviews in the copy.
  - Then the builder joins, one plan at a time: the project's branch into the copy, what the join can reach green, the copy's branch into the project folder, `ril checkpoint --seal`, copy removed. Proof is recorded only there, the folder standing still.
  - **Before a copy is removed**: anything in a `.ril/` of its own moves to the project's, since git neither shows nor keeps it.
  - A plan set aside before its join is not joined: its work committed on its branch, which stays, its copy removed, what rests on it replanned.
- **First look**, after each verified plan that changes what a person sees or calls: the implementer leaves that saved version ready to try under `.ril/try/`, built as the kit launches it and replaced each time. Tell the person how to run it and what to try, show each real screen's saved screenshot beside its chosen one and what the walk noted, and ask what looks, feels or works wrong (`ril gate park look-plan-<n> ...`). A remark is a request.
- **Requests** along the way: what a person would notice becomes a criterion (`ril scenario update <id> --criterion "<whole new text>" --force "<their words>"`). If it touches:
  - the plan being built: message its builder now, or, while a checker runs, with its findings; then it is checked like the rest.
  - a later plan: its brief.
  - something proven: the next plan, or its own when large or none is left (from accept: `ril stage set build --force "<their words>"`).
  - direction, order, a costly decision, a new screen or feature: an affected builder stops at a working version; the designer updates the design and unfinished plans.

## Evidence required for done
- `ril unit list --kind plan` shows every plan `verified`, or parked and replanned around.
