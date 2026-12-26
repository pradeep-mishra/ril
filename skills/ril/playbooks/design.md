# Design

## Goal

Only the decisions that are costly to change later: architecture, stack, data shape, boundaries, security, the look, and how each promise can be proven. All are sized to the real numbers and simple enough for the person's goal. What is cheap to change (names, codes, messages, limits, file layout, steps) is the implementer's, and stays out of the documents.

## Checks

- **Two authors**, each kept for the stage, side by side: a designer, and for visual surfaces the look's author. How each reaches its result is its own judgment.
- **Foundation**, `.ril/docs/design.md` from `templates/design.md`: each costly decision, why, and what it beat; the person's say where they want one; each needed part in `parts.md` has its decision. The riskiest assumption is tried, never argued: whether it works, not under load. Two fresh reviewers, independently, attack it in one pass. Each pick is logged as "<part>: <pick>".
- **Surface and driver** per scenario: the surface a person uses and the driver kind that proves it (`skills/ril/references/proof-kit.md`). Unprovable: `ril gate park unprovable-<id>` (rewrite, accept unproven, or drop); a rewrite goes through the designer and `ril scenario update`, the others `ril skip <id> --scenario --reason "<their words>"`.
- **Tools**, `.ril/tools.json`: `requires` (each with `name`, `detect` as `<program> <version-flag>`, `guide`, `reason`, optional `install`; `human` for the person's own steps), `allow` patterns inside the project (and the walk's live tool), `humanSteps` (the person's own steps, and what proof needs from the machine: a permission, a download, a free port); then `ril preflight`.
- **Kit**: `skills/ril/playbooks/prove.md` writes it.
- **Look**, for visual surfaces, before the brief. An author fetches the platform's standard (`skills/ril/references/design-sources.md`), saves verbatim excerpts with URL and date under `.ril/docs/design-sources/` (a failed fetch is `blocked`, never memory), then writes `.ril/docs/design-language.md`: short rules covering type, spacing, colour roles, shape, motion, component states and voice, each citing its source and marked `scripted`, `critic` or `taste`, its values kept in one place, a scripted check refusing raw ones elsewhere (an existing look: read from the product); and `.ril/docs/screens.md`: every screen the scenarios touch, each with purpose, primary action and its empty, loading, error, first-run, success, long-content and smallest-window states, plus each scenario's path through the screens (back, cancel, undo). Scripted rules become verify-command checks; a fresh reviewer drops any rule that cannot be checked. Then `skills/ril/playbooks/prototype.md`.
- **Plans**, `.ril/docs/plans.md`, a few lines each: the goal, its scenarios, what the person can try at the end. No steps: the implementer plans its own. Plan 1 is the foundation, proven by the first-run scenario, only what the planned features need, and in an existing repo only what is missing; each later plan is one feature a person can try once it is verified, the most useful first, small enough for one implementer; every scenario in a plan. `ril unit add plan-<n> --kind plan --title "<title>"`.
- **Brief**, by the designer, `.ril/docs/brief.md` from `templates/project-brief.md`, written last.
- **Bundle review**, design's adversarial review: ONE light review of design, tools, kit, plans and brief together. Guided: sign-offs on design and plan list. Then `ril stage set confirm`.
- **Confirm.** Show the brief plainly. "Tools I will use" and "What I can prove on this machine" are one question. If proof needs a real window, keyboard or screen, ask once how real-app checks run (`skills/ril/references/proof-kit.md` rule 11): batched (default), only at the end, or as they come. Log the decision "Real-app runs: <batched|at the end|as they come>". Never ask again unless they say runs disrupt them: stop the worker, log the new choice. Autonomous: batched, announced. On yes: log the decision "Approved tools <hash>" (from `ril preflight`), then `ril allowlist write --approved`. Missing tools: install if pre-approved, else ask: install or guide. Their steps happen now; `ril preflight` again.
- **Go** is the only start signal: `ril stage set build`. Changes instead: the authors, state kept in step, bundle review again, new brief, ask again. A changed tool list, or a tool found later, needs one new approval question.

## Evidence required for done

- `ril scenario coverage` exits 0.
- Each "never true", "may call" and static check in design.md is a scenario criterion or a named check in the verify command; each needed part in `parts.md` is one of those or a design.md section; anything else is under `## Before going live` or `## Not covered`.
