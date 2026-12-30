# Design

## Goal

Only the decisions that are costly to change later: architecture, stack, data shape, boundaries, security, the look, and how each promise can be proven. What is cheap to change (names, codes, messages, limits, file layout, steps) is the implementer's, and stays out of the documents.

## Checks

- **Two authors**, each kept for the stage, side by side: a designer, and for visual surfaces the look's author.
- **Foundation**, `.ril/docs/design.md` from `templates/design.md`: each costly decision, why, and what it beat; each needed part in `parts.md` has its decision. The riskiest assumption is tried, never argued: whether it works, not under load. Each pick is logged as "<part>: <pick>".
- **Surface and driver** per scenario: the surface a person uses and the driver kind that proves it (`skills/ril/references/proof-kit.md`). Unprovable: `ril gate park unprovable-<id>` (rewrite, accept unproven, or drop); a rewrite goes through the designer and `ril scenario update`, the others `ril skip <id> --scenario --reason "<their words>"`.
- **Tools**, `.ril/tools.json`: `requires` (each with `name`, `detect` as `<program> <version-flag>`, `guide`, `reason`, optional `install`; `human` for the person's own steps), `allow` patterns inside the project (and the walk's live tool), `humanSteps` (the person's own steps, and what proof needs from the machine: a permission, a download, a free port); then `ril preflight`.
- **Test strategy**, scope first, in design.md's Checks: how a change maps to the few checks it can reach, so that a small one takes minutes at most; then proof-kit's "Always". `skills/ril/playbooks/prove.md` writes the kit.
- **Look**, for visual surfaces: `.ril/docs/design-language.md`, the direction and short rules that can be checked, covering type, spacing, colour roles, shape, motion, component states and voice, each citing the platform's standard, fetched and saved as `skills/ril/references/design-sources.md` says (a failed fetch is `blocked`, never memory; an existing look: read from the product), marked `scripted`, `critic` or `taste`, values kept in one place, a scripted check refusing raw ones elsewhere; and `.ril/docs/screens.md`, every screen the scenarios touch: purpose, primary action, each state (empty, loading, error, first run, success, long content, smallest window) and each scenario's path, back, cancel and undo included. Scripted rules become verify-command checks.
- **Plans**, `.ril/docs/plans.md`, a few lines each: the goal, its scenarios, what the person can try at the end, the plans it rests on and the area it changes. Plan 1 is the foundation, proven by the first-run scenario, only what the planned features need, and in an existing repo only what is missing; each later plan is one feature a person can try once it is verified, the most useful first, small enough for one implementer; every scenario in a plan. `ril unit add plan-<n> --kind plan --title "<title>"`.
- **Design review**, light: design, tools, kit, look rules, screen list and plans as one; a look rule that cannot be checked is dropped.
- **Screens**, for visual surfaces: `skills/ril/playbooks/prototype.md`, now for the anchor and plan 1's screens; each later plan's just before it is built.
- **Brief**, by the designer, `.ril/docs/brief.md` from `templates/project-brief.md`, written last. Guided: sign-offs on design and plan list. Then `ril stage set confirm`.
- **Confirm.** Show the brief. "Tools I will use" and "What I can prove on this machine" are one question. If proof needs a real window, keyboard or screen, ask once how real-app checks run (`skills/ril/references/proof-kit.md` rule 11): batched (default), only at the end, or as they come. Write it under "Your own rules" in the settings: "Real-app runs: <batched|at the end|as they come>". Autonomous: batched, announced. On yes: log the decision "Approved tools <hash>" (from `ril preflight`), then `ril allowlist write --approved`. Missing tools: install if pre-approved, else ask: install or guide. Ask here, once, for everything that will need the person: keys, accounts, sign-ins, permissions, an unlocked screen, the checks only they can do. Their steps happen now, a worker tries each one, then `ril preflight` again. Keys stay in their own settings, never in the chat or a file.
- **Go** is the only start signal: `ril stage set build`. Given in the interview: show the brief and start, but tools that download, change the computer or cost money still wait for a yes. Changes instead: the authors, state kept in step, the reviewer, resumed, on what changed, new brief, ask again. A changed tool list, or a tool found later, needs one new approval question.

## Evidence required for done

- `ril scenario coverage` exits 0.
- Every needed part and every check in design.md is a scenario criterion, a named check of the verify command or a design.md section, or is listed under `## Before going live` or `## Not covered`.
