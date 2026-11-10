# Build

## Checks
- **Commit** means `ril checkpoint --message "<type>: <change>"`, always; `--seal` also seals.
- **Which plan.** The first `plan-<n>` in `ril unit list --kind plan` not `verified` or `parked`. Start: commit, then `ril unit set plan-<n> --state doing --checkpoint <id>`. Plans after the first start with prove's drift check. On resume, never rebuild a task `built` or later.
- **Tasks.** When the plan starts, an author writes `.ril/docs/plans/plan-<n>-tasks.md`: at most 10 vertical slices (else split), each with `Scenarios:`, `Files:` (at most 5, its `touch`), `Screen:` (its chosen screenshot, when it draws a screen), `Tests:` (what to prove, the public interface called, no bodies), `Run:` (its tests, plus earlier suites sharing its files; never the whole suite), and `Expected:`; every scenario served. Light review, then `ril unit add plan-<n>-t<k> --kind task --parent plan-<n> --title "<title>"`.
- **Pilot.** Plan 1's T1 is the thinnest end-to-end slice and builds the verify command. It goes through prove's self-run and verification before any other task. First, before any other file, it writes `.gitignore` for what the stack generates (dependencies, build output, caches, local settings, OS files), nothing the project needs. Its first acceptance: the build command succeeds and the test command runs, from a worker; a block is a person step (design.md `humanSteps`). If it shows the tasks, kit or size wrong, fix that first and log why.
- **Each task:**
  1. A tester writes the acceptance tests and shows the red run in the project (it builds), unit tests only, before any code.
  2. Commit with `--seal`, only after a tester whose reply is `done` with that red run.
  3. An implementer makes them pass and runs `Run:`; real-app checks in it follow `skills/ril/references/proof-kit.md` rule 11.
  4. Commit. Protected files changed, or a sealed test reported wrong: a fresh tester restores or corrects it (same acceptance, never loosened) and seals; the same implementer resumes.
  5. A task marked `Risk: high` in the tasks file (rails, security, money, data loss, concurrency, design.md's costly-bug places) gets a full review of its files now; others skip it.
  6. `ril unit set plan-<n>-t<k> --state built`.
- **Plan close**, last task built: a fresh implementer (`touch: none`) runs the verify command; a failure goes to the fix round, then it runs again; a third red: stop report, ask.
- **Review**, build's adversarial review: ONE full review of the plan's whole diff since its start, after a green plan close (commit first), before the verifiers. It checks `git ls-files` for generated output; any found: fix `.gitignore`, `git rm -r --cached <path>`, commit.
- **Fix round**, for review findings and failed verdicts. A code must-fix, or a failed verdict that needs code changes, resumes the implementer that wrote it: send the findings, `ril agent set <implementer id> --state running`, save each new reply as `report-2.md`, never overwriting. The fix starts with a failing test; then commit and a fresh reviewer or verifier. A protected-file finding goes to a fresh tester. If it cannot be resumed (stopped, crashed with no newer reply file, host refuses): a fresh `fixer` with the brief and the previous replies.
- **Scope.** A screen missing from `screens.md` goes through `skills/ril/playbooks/prototype.md` first. One file outside `touch` that no other task's `Files:` lists: add it, resume the implementer as in a fix round. More files, another scenario or a design change stops; a split adds a plan (`ril unit add`). Autonomous: a fresh author changes the tasks or plan, decision logged. Guided: ask first.

## Evidence required for done
- `ril unit list --kind task` shows every task `built`, or parked and replanned around.
- Each tester's reply shows its red run, failing for the stated reason.
- The plan close reply shows exit 0 and a count above zero.
- A seal followed every tester; the last commit reported no protected change.
- The last review says `must-fix: 0`, or each left is "Accepted risk for <id>" in `ril decision list`.
- `git ls-files` lists no generated output.
