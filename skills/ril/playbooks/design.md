# Design

## Checks

- **Design**, by an author, `.ril/docs/design.md`: the data first; security and non-functional needs, with numbers; at most three places where a bug costs most, each with a stronger check; static checks, one verify command that reruns everything and prints its check count.
- **Parts**: each needed part in `parts.md` gets a decision, the person's or, on "you decide", an author's: current options from fetched sources, 2-3 candidates mocked or spiked when cheap (visual ones through `skills/ril/playbooks/prototype.md`), critiqued independently by two fresh reviewers, the pick logged (`ril decision log --stage design --decision "<part>: <pick>" --why "<why>"`).
- **Surface and driver** per scenario: the surface a person uses and the driver kind that proves it (`skills/ril/references/proof-kit.md`). Unprovable: `ril gate park unprovable-<id>` (rewrite, accept unproven, or drop); a rewrite goes through a fresh author and `ril scenario update`, the others `ril skip <id> --scenario --reason "<their words>"`.
- **Tools**, `.ril/tools.json`: `requires` (each with `name`, `detect` as `<program> <version-flag>`, `guide`, `reason`, optional `install`; `human` for the person's own steps), `allow` patterns inside the project, `humanSteps` (the person's own steps, and what proof needs from the machine: a permission, a download, a free port); then `ril preflight`.
- **Kit**: `skills/ril/playbooks/prove.md` writes it.
- **Look**, for visual surfaces, before the brief. An author fetches the platform's standard (`skills/ril/references/design-sources.md`), saves verbatim excerpts with URL and date under `.ril/docs/design-sources/` (a failed fetch is `blocked`, never memory), then writes `.ril/docs/design-language.md`: short rules, each citing its source and marked `scripted`, `critic` or `taste`; and `.ril/docs/screens.md`: every screen the scenarios touch, each with purpose, primary action and its empty, loading, error and first-run states. Scripted rules become verify-command checks; a fresh reviewer drops any rule that cannot be checked. Then `skills/ril/playbooks/prototype.md`.
- **Plans**, by an author, `.ril/docs/plans/plan-<n>.md`: plan 1 a walking skeleton proving one scenario; later plans vertical slices; every scenario in a plan; at most 10 tasks; a larger one splits by slice, tasked after the earlier plan is verified. `ril unit add plan-<n> --kind plan --title "<title>"`.
- **Brief**, by an author, `.ril/docs/brief.md` from `templates/project-brief.md`, written last.
- **Bundle review**, design's adversarial review: ONE light review of design, tools, kit, plans and brief together. Guided: sign-offs on design and plan list. Then `ril stage set confirm`.
- **Confirm.** Show the brief plainly. "Tools I will use" and "What I can prove on this machine" are one question. If proof needs a real window, keyboard or screen, ask once how real-app checks run (`skills/ril/references/proof-kit.md` rule 11): batched (default), only at the end, or as they come. Log `ril decision log --stage design --decision "Real-app runs: <batched|at the end|as they come>" --why "<their words>"`. Never ask again unless they say runs disrupt them: stop the worker, log the new choice. Autonomous: batched, announced. On yes: `ril decision log --stage design --decision "Approved tools <hash>" --why "<their words>"` (from `ril preflight`), then `ril allowlist write --approved --tool claude`. Missing tools: install if pre-approved, else ask: install or guide. Their steps happen now; `ril preflight` again.
- **Go** is the only start signal: `ril stage set build`. Changes instead: fresh authors, state kept in step, bundle review again, new brief, ask again. A changed tool list, or a tool found later, needs one new approval question.

## Evidence required for done

- The bundle review: no must-fix, or each an accepted risk; `ril scenario coverage` exits 0.
- Each number in design.md is a scenario criterion or a named check in the verify command; each needed part in `parts.md` is one of those or a design.md section; anything else is under `## Not covered`.
- `ril unit list --kind plan` matches the plan files.
- `ril preflight` reports all installed under the approved hash; `ril allowlist write --approved` succeeded.
- The person said "go"; `ril stage get` says build.
