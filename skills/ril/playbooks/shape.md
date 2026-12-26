# Shape

## Checks

- Wrong folder (home, or not where they want): ask where; they start a new session there.
- No `.ril/` yet: ask the mode ALONE: autonomous (my default: I interview you, then decide the rest; you see a summary before building) or guided (I also ask at each stage). Then `ril init --mode <mode> --name <name>` and `ril allowlist write --base`. If `ril` asks permission: `/permissions`, add `Bash(ril *)` at user level.
- The interview, below, in both modes.
- Intake, written by you as the answers come, `.ril/docs/intake.md`: their words and answers, what they want a say in, each recommendation taken for them, what was cut, and (autonomous) which stop-list actions are pre-approved.
- Fewest scenarios that make it useful; the rest under `## Later`.
- **Parts**, by one author kept for the stage, `.ril/docs/parts.md`: one line for each thing a finished version needs: getting it, every screen, command or endpoint, identity, data, failure, platform fit, interfaces, assets and copy, operation, docs. Each part `needed`, `not needed: <why>`, `before live` (the router's list) or `later` (the person's yes).
- The same author writes `.ril/docs/spec.md` from `templates/spec.md`. Acceptance: each `### S<n>: <title>` has a Criterion a person checks by doing and seeing, and a Proof surface; what no run can show goes under `## Needs a person`; no placeholder. One scenario is always the first run, in an existing repo too: started the way the README says, a person reaches each built scenario's start by hand, with no typed address or test page.
- `ril scenario import .ril/docs/spec.md --check`; problems go back to it. Each Needs-a-person item: `ril gate park needs-<n> ...`, asked now.
- Spec and parts review, light (`skills/ril/references/review.md`).
- `ril scenario import .ril/docs/spec.md`, then `ril stage set design`.

## Interview

- Read what they gave, and a worker's report on any code; never ask what that answers. Open with: "Tell me everything you already have in mind, in any order: notes, links, files, examples you like."
- **New project: in depth.** The most decisive first: the goal and who it is for; each main thing a person does, start to end; what is in, later and out; the data, how much, how many people; the look, with products they like or dislike and any brand or design system; technical needs (stack, where it runs, what it connects to, accounts, what exists already); sign-in, privacy, rules to follow; time or cost limits; what they would call a success; whether they want a say in how it is built, how it looks, both or neither; autonomous: which stop-list actions they pre-approve.
- **Feature or change: shorter.** What should be different and for whom, what must stay as it is, and each case the request leaves open.
- **Bug: shortest.** What they did, saw and expected; the builder reproduces it before you ask more.
- Every question carries your recommended answer and why, in a line. Up to four related ones at once, in the host's question tool. Follow up when an answer opens something new; stop when no answer left could change what gets built.
- "I don't know" takes your recommendation. Close by playing back what you will build, what is out and what you decided for them; ask what is wrong or missing.

## Existing repo

- Needs git and a clean tree, else say the fix and stop. Say in one line you are adopting it; the interview follows the worker's report. Work on branch `ril/<topic>`; never merge, push or rewrite history. Say once that `ril init` adds its pointer to CLAUDE.md.
- A worker reads the repo and runs its tests once (a small change: only the area's); the intake adds how it runs, what CLAUDE.md, README and CI demand (owner rules), what is already decided and where (stack, architecture, data shape, design system, code and test style), the area's paths, and baseline failures (noted, never fixed unasked).
- Add to the owner's README and `.gitignore`, never replace them; never untrack their files.
- Scenarios only for what you add or change; an old passing test that fails is a failed verdict. Ask first: migrations, dependency upgrades, CI, files outside the paths.
- Ask once whether a rewrite or move must keep the old behavior; a yes adds one scenario, `Proof: golden`: the same inputs give the old version's outputs, except the differences its criterion names. Before any code the implementer saves those outputs from two runs under a `Protected:` path (what differs between them: `## Not covered`); the comparison passes on the old code, so the kit's self-run breaks it in place of a red run.

## Small change

- A request on a project that already works, built by RIL or not, that fixes, changes or adds behavior inside existing screens, commands or endpoints, needs no new tool, dependency, screen or costly decision, and fits one short plan. Log the decision "Small change: <why>"; guided asks first. Anything more, also found during build: the full path.
- **Two workers, one review, one proof.** `ril unit add` one plan, then `ril stage set build --force "small change"`.
  1. A builder (an implementer, kept) does it all: a bug first reproduced by a failing test; what only the person can answer sent back, then on once you have asked; a new or changed promise written into `spec.md` and its feature map in the words the person agreed to; the change; the README where no longer true. Commit, `ril scenario import` or `update`, `ril stage set accept`.
  2. A fresh checker (a verifier, `--unit accept`) gives the diff its FULL review, the walk over only what changed, then proves it as worker rule 11 says. A must-fix is a failed verdict: the builder fixes, a fresh checker takes only the fix.
  3. Proven: `ril unit set plan-<n> --state verified --checkpoint <V>`, `ril stage set done`, tell the person what changed and how to try it; no report.
- **New to RIL**: "Existing repo" holds, the builder as its worker. First it writes `.ril/tools.json`: the project's own build, start and test commands; you ask for them and its questions together, approved as in design's Confirm. `spec.md` holds only the change's scenarios, no first run; the kit, written as `skills/ril/playbooks/prove.md` says, runs the project's own tests.

## Evidence required for done

- `ril scenario list` shows every spec scenario; the intake is complete.
