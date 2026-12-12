# Shape

## Checks

- Wrong folder (home, or not where they want): ask where; they start a new session there.
- No `.ril/` yet: ask the mode ALONE, before any playback: autonomous (my default: a few questions, then I decide; you see a summary before building) or guided (I also ask at each stage). Then `ril init --mode <mode> --name <name>` and `ril allowlist write --base`. If `ril` asks permission: `/permissions`, add `Bash(ril *)` at user level.
- Play the idea back in two sentences; ask what is wrong; then ask, default "my assumption": who it is for, how many people and how much data, where it runs, must-haves, what is out, what they expect to see, their accounts.
- Intake, written by you, `.ril/docs/intake.md`: their words, preferences, their say, your assumptions, what was cut, a time or cost limit if they named one, and (autonomous) which stop-list actions are pre-approved.
- Ask what they want a say in: how it is built, how it looks (if it has screens), both or neither. No say: authors decide.
- Fewest scenarios that make it useful; the rest under `## Later`.
- **Parts**, by one author kept for the stage, `.ril/docs/parts.md`: what a finished version needs, through each lens: getting it (install, first run, update, uninstall); every screen, command or endpoint; identity; data (migration, backup, privacy); failure (errors, offline, recovery); platform fit (icon, menus, shortcuts, OS conventions); interfaces (API spec, versioning); assets and copy; build (design system, components); operation; docs. Grounded in 2-3 well-regarded products of the same kind. Each part `needed`, `not needed: <why>`, `before live` (the router's list) or `later` (the person's yes).
- The same author writes `.ril/docs/spec.md` from `templates/spec.md`. Acceptance: each `### S<n>: <title>` has a Criterion a person checks by doing and seeing, and a Proof surface; what no run can show goes under `## Needs a person`; no placeholder. One scenario is always the first run, in an existing repo too: started the way the README says, a person reaches every other scenario's start by hand, with no typed address or test page.
- `ril scenario import .ril/docs/spec.md --check`; problems go back to it. Each Needs-a-person item: `ril gate park needs-<n> ...`, asked now.
- Spec and parts review, light (`skills/ril/references/review.md`).
- `ril scenario import .ril/docs/spec.md`, then `ril stage set design`.

## Existing repo

- Needs git and a clean tree, else say the fix and stop. Say in one line you are adopting it and ask what they want changed. Work on branch `ril/<topic>`; never merge, push or rewrite history. Say once that `ril init` adds its pointer to CLAUDE.md.
- A worker reads the repo and runs its tests once; the intake adds how it runs, what CLAUDE.md, README and CI demand (owner rules), what is already decided and where (stack, architecture, data shape, design system, code and test style), the area's paths, and baseline failures (noted, never fixed unasked).
- Add to the owner's README and `.gitignore`, never replace them; never untrack their files.
- Scenarios only for what you add or change; an old passing test that fails is a failed verdict. Ask first: migrations, dependency upgrades, CI, files outside the paths.
- Ask once whether a rewrite or move must keep the old behavior; a yes adds one scenario, `Proof: golden`: the same inputs give the old version's outputs, its criterion naming each intended difference. Before any code the pilot's tester saves those outputs from two runs under a `Protected:` path (what differs between the runs: `## Not covered`); its comparison check passes on the old code, so the kit's self-run breaks that check, in place of a red run.
- Offer once: stronger checks on any existing part? Skip: never again.
- Strengthen, only when asked: criteria are intended behavior (their words, then docs, tests; they confirm); design without plans, confirm, then `ril stage set accept --force "nothing to build"`. An existing test counts only if run now and the verifier judged it exercises the criterion; the evidence names it. For the three costliest it also breaks the code, sees it fail, restores it. A failure: `ril stage set build --force "<why>"`, a fix plan, the usual rounds.

## Small change

- A new request on a built project that changes or adds behavior inside existing screens, commands or endpoints, needs no new tool, dependency, screen or design.md change, and fits one plan of at most 3 tasks. Log the decision "Small change: <why>"; guided asks first. Anything more, or growth past this during build: the full path.
- The spec's author updates the criteria or adds one scenario; light review; `ril scenario import`. A designer writes the plan and updates the feature maps (a changed kit needs a new self-run). Then `ril stage set build --force "small change"`.
- Build as usual, with ONE full review, of the plan's diff, for build and accept both; no cold walk. Accept: the README updated, then prove's Verify as at accept, except that a scenario none of whose tasks' `Files:` are in the diff gets its drive only, without the break-it pass.

## Evidence required for done

- `ril scenario list` shows every spec scenario; the intake is complete.
- Guided: signed off.
- `ril stage get` says design.
