# Build

## Checks
- **Commit** means `ril checkpoint --message "<type>: <change>"`, always; `--seal` also seals.
- **Which plan.** The first `plan-<n>` in `ril unit list --kind plan` not `verified` or `parked`. Start: commit, then `ril unit set plan-<n> --state doing --checkpoint <id>`. Plans after the first start with prove's drift check, run while the tasks are written. Each plan gets a fresh tester and implementer, kept for the plan (unit the plan). On resume, never rebuild a task `built` or later.
- **Tasks.** When the plan starts, its implementer writes `.ril/docs/plans/plan-<n>-tasks.md`: at most 10 vertical slices (else split), each with `Scenarios:`, `Files:` (at most 5, its `touch`), `Screen:` (its chosen screenshot, when it draws a screen), `Tests:` (what to prove, the public interface called, no bodies), `Run:` (its tests, plus only the earlier tests that exercise its files, never their whole files or the whole suite), and `Expected:`; every scenario served. Light review, then `ril unit add plan-<n>-t<k> --kind task --parent plan-<n> --title "<title>"`.
- **Pilot.** Plan 1's T1 is the thinnest end-to-end slice and builds the verify command. It goes through prove's self-run and verification before any other task. First, before any other file, it writes `.gitignore` for what the stack generates (dependencies, build output, caches, local settings, OS files), nothing the project needs. Its first acceptance: the build command succeeds and the test command runs, from a worker; a block is a person step (design.md `humanSteps`). If it shows the tasks, kit or size wrong, fix that first and log why.
- **Each task:**
  1. The tester, never shown an implementer's reply, writes the acceptance tests and shows the red run in the project (it builds), unit tests only, before any code.
  2. Commit with `--seal`, only after a tester whose reply is `done` with that red run.
  3. The implementer makes them pass and runs `Run:`.
  4. Commit. Protected files changed, or a sealed test reported wrong: the tester restores or corrects it (same acceptance, never loosened) and seals; the implementer resumes.
  5. A task marked `Risk: high: <which>` in the tasks file, naming one of rails, security, money, data loss, concurrency or a design.md costly-bug place, gets a full review of its files now; others skip it.
  6. `ril unit set plan-<n>-t<k> --state built`.
- **First look**, after the pilot's proof and after each verified plan that changes what a person sees or calls: tell the person how to run it and what to try, show each real screen's saved screenshot beside its chosen one, and ask what looks or feels wrong (`ril gate park look-plan-<n> ...`). Never wait for the answer: the next plan starts. A remark becomes a criterion (`ril scenario update`) and a task in the next plan.
- **Plan close**, last task built: the implementer runs the verify command; a failure goes to the fix round, then it runs again; a third red: stop report, ask. A `slow:` item for the verify command goes to the tester before the review: same checks in less time, or its reply says why not.
- **Review**, build's adversarial review: ONE full review of the plan's whole diff since its start, after a green plan close (commit first), before the verifiers. It checks `git ls-files` for generated output; any found: fix `.gitignore`, `git rm -r --cached <path>`, commit.
- **Fix round**, for review findings and failed verdicts, all those at one saved version in one round: one commit, one reviewer, then Verify. A code must-fix, or a failed verdict that needs code changes, goes to the implementer. The fix starts with a failing test; then commit and a fresh reviewer, of the fix's diff only, or verifier. A protected-file finding goes to the tester. A must-fix kind, or a failed verdict's cause, seen twice: a tester adds a verify-command check for it. After two failed fixes of one scenario: a fresh `fixer` with every reply.
- **Scope.** A screen missing from `screens.md` goes through `skills/ril/playbooks/prototype.md` first. One file outside `touch` that no other task's `Files:` lists: add it, resume the implementer as in a fix round. More files, another scenario or a design change stops; a split adds a plan (`ril unit add`). Autonomous: the implementer changes the tasks, a fresh author the plan, decision logged. Guided: ask first.

## Evidence required for done
- `ril unit list --kind task` shows every task `built`, or parked and replanned around.
- The plan close reply shows exit 0, a count above zero, and each design.md check that covers what is built.
