# Design

## Checks

- **Two authors**, each kept for the stage, side by side: the designer writes everything below except the look; the look's author writes its documents and the mockups.
- **Foundation**, by the designer, `.ril/docs/design.md` from `templates/design.md`, numbers first. Architecture, stack and data are ONE decision, made the Parts way: whole candidates judged against the numbers, the leader's riskiest assumption spiked for whether it works, never for load. Each "never true" becomes a generated-input check, each "may call" a verify-command check.
- **Parts**: each needed part in `parts.md` gets a decision, the person's where they have a say, else the designer's: current options from fetched sources, 2-3 candidates mocked or spiked when cheap (visual ones through `skills/ril/playbooks/prototype.md`), then two fresh reviewers, independently, each critique the foundation and every part in one pass, a verdict for each by name; the pick logged as "<part>: <pick>".
- **Surface and driver** per scenario: the surface a person uses and the driver kind that proves it (`skills/ril/references/proof-kit.md`). Unprovable: `ril gate park unprovable-<id>` (rewrite, accept unproven, or drop); a rewrite goes through the designer and `ril scenario update`, the others `ril skip <id> --scenario --reason "<their words>"`.
- **Tools**, `.ril/tools.json`: `requires` (each with `name`, `detect` as `<program> <version-flag>`, `guide`, `reason`, optional `install`; `human` for the person's own steps), `allow` patterns inside the project, `humanSteps` (the person's own steps, and what proof needs from the machine: a permission, a download, a free port); then `ril preflight`.
- **Kit**: `skills/ril/playbooks/prove.md` writes it.
- **Look**, for visual surfaces, before the brief. An author fetches the platform's standard (`skills/ril/references/design-sources.md`), saves verbatim excerpts with URL and date under `.ril/docs/design-sources/` (a failed fetch is `blocked`, never memory), then writes `.ril/docs/design-language.md`: short rules covering type, spacing, colour roles, shape, motion, component states and voice, each citing its source and marked `scripted`, `critic` or `taste`, its values kept in one place, a scripted check refusing raw ones elsewhere (an existing look: read from the product); and `.ril/docs/screens.md`: every screen the scenarios touch, each with purpose, primary action and its empty, loading, error, first-run, success, long-content and smallest-window states, plus each scenario's path through the screens (back, cancel, undo). Scripted rules become verify-command checks; a fresh reviewer drops any rule that cannot be checked. Then `skills/ril/playbooks/prototype.md`.
- **Plans**, by the designer, `.ril/docs/plans/plan-<n>.md`: plan 1 a walking skeleton proving one scenario; later plans vertical slices; every scenario in a plan; at most 10 tasks; a larger one splits by slice, tasked after the earlier plan is verified. `ril unit add plan-<n> --kind plan --title "<title>"`.
- **Brief**, by the designer, `.ril/docs/brief.md` from `templates/project-brief.md`, written last.
- **Bundle review**, design's adversarial review: ONE light review of design, tools, kit, plans and brief together. Guided: sign-offs on design and plan list. Then `ril stage set confirm`.
- **Confirm.** Show the brief plainly. "Tools I will use" and "What I can prove on this machine" are one question. If proof needs a real window, keyboard or screen, ask once how real-app checks run (`skills/ril/references/proof-kit.md` rule 11): batched (default), only at the end, or as they come. Log the decision "Real-app runs: <batched|at the end|as they come>". Never ask again unless they say runs disrupt them: stop the worker, log the new choice. Autonomous: batched, announced. On yes: log the decision "Approved tools <hash>" (from `ril preflight`), then `ril allowlist write --approved`. Missing tools: install if pre-approved, else ask: install or guide. Their steps happen now; `ril preflight` again.
- **Go** is the only start signal: `ril stage set build`. Changes instead: the authors, state kept in step, bundle review again, new brief, ask again. A changed tool list, or a tool found later, needs one new approval question.

## Evidence required for done

- `ril scenario coverage` exits 0.
- Each "never true", "may call" and static check in design.md is a scenario criterion or a named check in the verify command; each needed part in `parts.md` is one of those or a design.md section; anything else is under `## Before going live` or `## Not covered`.
- `ril unit list --kind plan` matches the plan files.
- `ril preflight` reports all installed; `ril allowlist write --approved` succeeded.
- The person said "go"; `ril stage get` says build.
