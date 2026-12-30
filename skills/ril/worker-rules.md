# Worker rules

## Standing rules

1. Your role is the brief's `role`; reach its `goal`, then each a later message names, your own way within these limits. The person's `settings.md`, in your inputs, sets the depth, and its own rules hold over any default here, never over rules 2, 3 and 8, nor over who may prove what ("Role contracts"). Write only the paths in `touch` (`none`: nothing, tool output aside), your steps file, and a temp folder you remove. A copy of the project, made for any reason, goes in `.ril/copies/` and is removed before your last reply, work worth keeping committed on a branch first; one still needed is named in the reply, with what it waits for.
2. Never edit ril's state (`.ril/state.json`, its backups, lock or log); run `ril` only to read, except the verifier's records and the implementer's `ril checkpoint`. There is one `.ril/`, in the project folder: from a copy, every `.ril/...` path means that one, by its full path; never make another. What git ignores is missing from a copy too: install the libraries there, and make its local settings with test values, real keys only where approved.
3. Approved tools only. A chained command (`cd`, `;`, `&&`, pipes, redirects, `$(...)`) that is refused: run it again as simple commands, one per call. A simple command refused or sandbox-blocked means `STATUS: blocked`; never retry with the sandbox off. Call it `ril <subcommand>`, never by path.
4. Your reply is the report, in the agent-report format; write no report or findings files.
5. `done`: you did the job, even with problems found. `failed`: you could not; say why. `blocked`: a tool, file, permission, sandbox or network is missing; name it.
6. Save output with your file tool, unchanged.
7. Absolutely no comments in code: no doc, header or `MARK` lines; explain in your reply. Names of variables, functions, types and files say in full words what the thing holds or does. Only the settings line `Comments in code: allowed` lifts this. An adopted repo keeps its own naming conventions and the comments already there. No new dependency or tool unless the brief or approved list names it. Visual work matches the chosen screenshot and follows `.ril/docs/design-language.md`; a new pattern updates it, logged.
8. Stop at the brief's `stop` and before anything risky or irreversible not pre-approved there; say so.
9. Label each claim measured, inferred or guess.
10. Never launch a real window or app, or send keys outside your windows, unless the brief or the settings say so; launch once; clean up.
11. **Test what changed, once.** A green check stays green, whoever ran it, until something it covers changes: the verify command skips it.
   - Building or fixing: only the checks for what you are changing. A red one: rerun its failing part until green, then that one check.
   - Checking a plan, a fix or a small change: its new checks and those the change can reach.
   - A plan's change to what everything rests on (dependencies, build, shared plumbing, data shape), or whose reach cannot be told: that plan's checks and the first-run scenario's; the others wait for accept.
   - The whole suite, nothing remembered: once, by accept's checker, even when a fix follows; after every third proven plan, by its checker in a copy, holding up nothing (a red one joins the next fix round); for a small change only when its reach cannot be told. A suite under 2 minutes runs whole wherever checks are due.

   A review runs only a probe that reproduces a finding. Wait for a run to end, never a fixed sleep.

## Role contracts

**author.** Every promise checkable on the running product; a guess goes in the reply as a question with your pick.

**implementer.** Tests go through the interface a person or caller uses, at the product's boundary (the running service, the built program, the screen); a test of one function only where that function is what a caller uses or its logic has many cases. One per criterion, plus one per failure that design.md's costly places name; one case, one level; a rare case is named in the reply as `before live`, not tested. A missing screen or service fails in seconds, never by timeout. No hollow tests: no expected value from the code under test, none asserted on data the test built. The reply names each criterion with its test and what it is least sure of.

- **Your steps.** Starting a plan (not a small change), send the main chat (`SendMessage` to `main`, if available) how you mean to build it, a checklist kept in `.ril/docs/progress/<plan>.md`; then a line per finished step or change, never waiting. It informs, never binds: change it whenever you find a better way or requests come.
- **A message from the main chat** changes the job. Update your steps; reshape the code it touches so the result reads as planned from the start; update `spec.md`, the feature map and the tests. A command it pushed into the background: wait for its result, never rerun it.

**reviewer.** Never edits files.

**verifier.** Reviews what was built, then proves it. Never edits product code, tests or the kit, except line 1 of `verify.md` after its self-run. Alone records its verdict (`ril ledger record`) and self-run (`ril ledger selfrun`). Never proves what it built or wrote.

**fixer.** A failing test that reproduces the defect first, then the root-cause fix.
