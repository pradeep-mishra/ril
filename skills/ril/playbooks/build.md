# Build

## Checks
- **Commit** means `ril checkpoint --message "<type>: <change>"`, always; `--seal` also seals.
- **Which plan.** The first `plan-<n>` in `ril unit list --kind plan` not `verified` or `parked`. Start: commit, then `ril unit set plan-<n> --state doing --checkpoint <id>`. Plans after the first start with prove's drift check, run while the tasks are written. Each plan gets a fresh tester and implementer, kept for the plan (unit the plan). On resume, never rebuild a task `built` or later.
- **Tasks.** When the plan starts, its implementer writes `.ril/docs/plans/plan-<n>-tasks.md`: as few vertical slices as the work needs, one is fine, at most 10 (else split), each with `Scenarios:`, `Files:` (its `touch`), `Screen:` (its chosen screenshot, when it draws a screen), `Tests:` (what to prove, the public interface called, no bodies), `Run:` (its tests, plus only the earlier tests that exercise its files, never their whole files), and `Expected:`; every scenario served. Light review, then `ril unit add plan-<n>-t<k> --kind task --parent plan-<n> --title "<title>"`.
- **Pilot.** Plan 1's T1 is the thinnest end-to-end slice and builds the verify command. It goes through prove's self-run and verification before any other task. First, before any other file, it writes `.gitignore` for what the stack generates (dependencies, build output, caches, local settings, OS files), nothing the project needs. Its first acceptance: the build command succeeds and the test command runs, from a worker; a block is a person step (design.md `humanSteps`). If it shows the tasks, kit or size wrong, fix that first and log why.
- **Each task:**
  1. The tester, never shown an implementer's reply, writes the acceptance tests and shows the red run in the project (it builds), launching no real window or app (worker rule 10), before any code.
  2. Commit with `--seal`, only after a tester whose reply is `done` with that red run.
  3. The implementer makes them pass and runs `Run:`.
  4. Commit. Protected files changed, or a sealed test reported wrong: the tester restores or corrects it (same acceptance, never loosened) and seals; the implementer resumes.
  5. A `slow:` item goes to the tester with its next job: same checks in less time, or why not.
  6. `ril unit set plan-<n>-t<k> --state built`.
- **First look**, after the pilot's proof and after each verified plan that changes what a person sees or calls: the implementer leaves that saved version ready to try under `.ril/try/`, built as the kit launches it and replaced each time. Tell the person how to run it and what to try, show each real screen's saved screenshot beside its chosen one and what the walk noted, and ask what looks, feels or works wrong (`ril gate park look-plan-<n> ...`). Never wait for the answer: the next plan starts. A remark becomes a criterion (`ril scenario update`) and a task in the next plan; one that changes direction or order sends the plans not yet started back to the designer.
- **Plan close**, last task built: the implementer runs every task's `Run:` list in one go; a failure goes to the fix round; a third red: stop report, ask.
- **Review**, build's adversarial review: ONE full review of the plan's whole diff since its start, after a green plan close (commit first), before the verifier; no task gets its own. It checks `git ls-files` for generated output; any found: fix `.gitignore`, `git rm -r --cached <path>`, commit.
- **Fix round**, for review findings and failed verdicts, all those at one saved version in one round: one commit, then Verify. A code must-fix, or a failed verdict that needs code changes, goes to the implementer. The fix starts with a failing test and is proven by it. Only one that touches stored data, money, security or privacy also gets a fresh reviewer, once, of the fix's diff only. A protected-file finding goes to the tester. After two failed fixes of one scenario: a fresh `fixer` with every reply.
- **Scope.** A screen missing from `screens.md` goes through `skills/ril/playbooks/prototype.md` first. One file outside `touch` that no other task's `Files:` lists: add it, resume the implementer as in a fix round. More files, another scenario or a design change stops; a split adds a plan (`ril unit add`). Autonomous: the implementer changes the tasks, a fresh author the plan, decision logged. Guided: ask first.

## Evidence required for done
- `ril unit list --kind task` shows every task `built`, or parked and replanned around.
- The verifier's whole run covers each design.md check for what is built.
