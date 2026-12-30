# Cut list

Every rule the R3 rewrite removed, where it was, and why. Reasons: duplicate, wording-level, product-specific, enforced by a CLI rail, hypothetical.

| Rule | Where it was | Why dropped |
|------|--------------|-------------|
| Per-cause fixes when `ril` cannot run (runtime version, PATH clash, chmod) | ril SKILL.md | product-specific (names a runtime); replaced by "tell the person the plain fix" |
| Question-id prefix table routing answers to skills | ril SKILL.md | wording-level; "hand the answer to the playbook that asked" |
| Skip-list of decision prefixes for the catch-up (`ril doctor:`, `Sealed`, `Carried`...) | ril SKILL.md | wording-level; "only choices made for them; repairs as one line" |
| Confirm-stage summary in the front door | ril SKILL.md | moved: confirm is the last step of design.md |
| Vocabulary list (unit, stage, ledger, verdict) | ril, ril-verify, ril-build | duplicate; kept once as "saved version, proof, step" |
| Separate control skill; ten numbered spawn steps | ril-control | duplicate; folded into router "Running workers" |
| Write the report to `report.md` | ril-control, all roles | replaced by I2: the reply is the report, saved verbatim by the controller |
| Probe a running agent read-only via `ril agent list --active` | ril-control | wording-level; resume is forbidden except an implementer's own fix rounds |
| `ril unit set <unit> --state doing/todo` around spawns | ril-control | wording-level; build.md sets unit states |
| Confirm a verdict landed with `ril ledger check` | ril-control | duplicate; lives in prove.md |
| Late result reconciled before applying | ril-control | kept as one clause ("apply what still fits") |
| Command-line programs only; offer a CLI version | ril-shape | product-specific; RIL is product-open |
| Default stack: built-in runtime and test runner | ril-shape, ril-design | product-specific |
| Ask "may I install libraries" in both modes, with package-manager commands | ril-shape | product-specific; dependencies are now in the approved tool list |
| Write target, stack, recipe into intake | ril-shape | product-specific (recipe deleted in R2) |
| Install-or-guide loop against `recipes/cli` | ril-shape, ril-recipe | enforced by a CLI rail (`ril preflight` reads `.ril/tools.json`); moved to design confirm |
| `ril allowlist write --recipe` | ril-shape, ril-recipe | command removed in R2; replaced by `--approved` after the hash decision |
| Guided sign-off of target and stack | ril-shape | duplicate; guided sign-offs live once in the router |
| `ril status --full` line 1 holds the mode, repeated per skill | all stage skills | duplicate; said once in the router |
| "When ril refuses, read its Next: line" repeated per skill | all stage skills | duplicate; once in the router |
| `## Checks` part of the design names linter/type check/formatter | ril-design | product-specific; kept as "static checks" |
| Property-based test library as a dev dependency | ril-design, ril-recipe | product-specific; kept as "a stronger check" |
| Red flags: internals importable; list kept by hand twice | ril-design | wording-level; four main red flags kept |
| Set-aside scenario gets a stub feature map so coverage passes | ril-design | moved to prove.md (B) / CLI coverage; hypothetical here |
| Brief "every Needs a person item, every Later item" checklist | ril-design | duplicate; the template carries the parts |
| Accept: separate how-to-use guide | ril-verify | wording-level; README covers install, run, each feature, failure |
| Accept: secret-scan regex list and dependency audit command | ril-verify | product-specific; kept as "scan committed files for secrets" |
| Final report built from named CLI lists | ril-verify | wording-level; the template defines the content |
| Review: `findings.md` file | ril-review | replaced by I2: findings are `- finding:` items in the reply |
| Review cap: accept remaining must-fix as risk directly | ril-review | replaced by I8: one more fresh author or fixer; only disputed items become risks |
| Never let author and reviewer be the same agent | ril-review | duplicate of "a fresh reviewer, never the author" |
| Spec template example `Proof: cli` and two sample scenarios | templates/spec.md | product-specific; one sample, neutral surface |
| Brief "built with JavaScript for Node.js" example | templates/project-brief.md | product-specific |
| Placeholder prose in brief, stop and final report sections | templates | wording-level; headings carry the structure |
| Principle 7 "verified before the next"; principle 10 "reversible work proceeds" | principles.md | wording-level |
| Principles preamble line | principles.md | wording-level |
| T1's tester writes the protected script keys of the package manifest and an ignore file for installed dependencies | ril-build step 1, 3 | Product-specific |
| Manual seal check after every implementer or fixer (diff the acceptance folder and six script keys against the sealed version) | ril-build step 3, ril-verify acceptance | Enforced by a CLI rail: `ril checkpoint --seal`, `ril ledger record` and `ril ledger carry` refuse a changed protected file; `ril checkpoint` prints the change |
| "Sealed at <T> for <task>" decision after each tester | ril-build step 3 | Enforced by a CLI rail: the seal lives in state via `ril checkpoint --seal` |
| Each task has one test file; T1 also lists the verify script | ril-build step 1 | Wording-level (kept: at most 5 files, T1 builds the verify command) |
| Acceptance tests in a fixed tests folder, regression tests in another fixed folder | ril-build, ril-verify, fixer role, verify template | Product-specific (paths are the project's, named on the `Protected:` line) |
| A test must still pass when only internals change; no "never called X" check without a positive case | ril-build step 3, tester role | Wording-level (kept: through the interface a person uses, no hollow tests) |
| `ril progress "<task> built."` / "Plan <n> proven." lines | ril-build step 3, 5; ril-verify | Duplicate (progress lines are a router rule) |
| Testers, implementers and fixers run one at a time | ril-build step 3, ril-verify | Duplicate (router: one worker at a time) |
| How you talk, When ril refuses, Involve the person when, Ask the CLI | ril-build, ril-verify, ril-recipe | Duplicate (router) |
| Scope change: autonomous involves the person only when it changes the promise | ril-build | Duplicate (router: modes and stop list) |
| Set-aside scenarios listed in a plan are skipped | ril-build, ril-verify | Duplicate (prove: "all proven or set aside"; router owns set-aside) |
| Four numbered proof layers (tests, live, review, break-it) | ril-verify | Wording-level (same four kept as prove's steps) |
| Review must-fix loop counted by the review cap, never `ril round bump` | ril-verify | Duplicate (review guide owns its cap) |
| Verifier's temp folder made and filled with the runtime's one-liners, pack and install | ril-verify, ril-recipe, verify template | Product-specific (proof-kit rule 2: launch as a person gets it, outside the project) |
| `failure.md` in the evidence folder | ril-verify, ril-recipe | Replaced: the reply carries expected, observed, repro and evidence (I2) |
| After two same-cause failures, write the assumption down and test it | ril-verify, fixer role | Duplicate (principles 4) |
| Diagnosis-only fixer with a throwaway prototype | ril-verify, fixer role | Hypothetical (no Run log row) |
| Drift-regression routing (which plan's tasks and seals, return to build for the new plan) | ril-verify | Wording-level |
| At-cap options (simplify, change approach, hint, stop) and their gate commands | ril-verify | Duplicate (router: cap, stop report, modes) |
| Accept mode: README, how-to guide, secret scan, final report, carry, `done` | ril-verify | Moved to accept (writer A) |
| Dependency audit with a package-manager command | ril-verify accept step 2 | Product-specific |
| One shipped recipe; any non-`cli` scenario is parked as unprovable | ril-recipe | Product-specific (any surface is now provable; the table names driver kinds) |
| Property-based library installed as a dev dependency in the manifest | ril-recipe | Product-specific (kept: a generated-input check in the feature map) |
| `ril preflight` and `ril allowlist write --recipe` on the recipe folder | ril-recipe | Enforced by a CLI rail: the recipe is gone; tool approval lives in design (writer A) |
| Kit documents changed only by an author or verifier whose `touch` lists them | ril-recipe | Duplicate (standing rule 1) |
| Drift checker rewrites `Synced at:`; feature map `Synced at:` line | ril-recipe, feature-map template | Enforced by a CLI rail: any kit-folder change voids the self-run (kit hash); nothing reads the line |
| Doctor: earlier proofs stay proven | verify template | Enforced by a CLI rail (`ril doctor` demotes only for lost evidence or version) |
| `git status` after cleanup | verify template | Wording-level (kept: cleanup removes everything but evidence) |
| `--review none` when no reviewer report; ril then refuses a pass | verifier role | Enforced by a CLI rail (`ril ledger record`) |
| A self-run or drift brief records no verdict unless told | verifier role | Duplicate (prove: drift check records nothing) |
| Tool lists per role (reviewer and verifier without Edit) | agents/*.md | Replaced by a stated restriction in worker-rules (the wrapper inherits approved tools) |
| Prove on the real artifact; simplest design; pointers, not pasted content; plain words | standing-rules 4-6, author role | Duplicate (principles) |
| Write the report to `report.md` and reply with the same text | every role, ril-control step 4, 6 | Replaced: the reply is the report (I2) |
| Whole-suite output saved as evidence by the implementer | implementer role | Wording-level (kept: runs the whole suite; rule 6 saves output) |
| `ril ledger carry` and its trivial-path list (`.ril/`, top-level Markdown, test and doc folders, test files) | CLI (`lib/proof.mjs`, `ledger`), accept playbook | Replaced (R6, baseline I4 and the carry trouble): `.ril/` is git-ignored, so documents, evidence and state never change the saved version; any other change needs a new proof, and accept writes the README before the final verification |
| `ril unit list --state`, `ril scenario list --status` | CLI (`unit`, `scenario`) | Never called in the baseline logs, not named by any direction text (R6) |
| Commit `.ril` documents with the product; `.ril/.gitignore` that tracked only `.ril/docs` | `ril init`, `ril checkpoint` | Replaced (R6): the repository's own exclude file lists `.ril/` |
| Role and goal restated in the wrapper; "name the data first", "best practice by default" and "small steps" principles; the simplest-design clause and "red flags fixed" in design; the author, implementer, reviewer and verifier role lines that restate rule 1 and the playbooks | ril-agent.md, principles.md, design.md, worker-rules.md | Duplicate of worker-rules rule 1, principle 1 and the playbooks; models do it unprompted; "red flags" had no list (prompt audit, 2026-10-25) |
| The router's restatements of the done rail and of the seal and `Trusted` rule | SKILL.md Evidence standard | Duplicate: accept.md evidence, templates/verify.md, build.md and the CLI refusals |
| `Goal:` lines of shape, build, accept and prototype | the four playbooks | Wording-level: each restated its own Checks and Evidence |
| Prototype loop detail (one question per round, no code or paths, the replies a person may give) | prototype.md | Duplicate (router: one question at a time, never a path); a model handles the replies |
| Restated pointers and contents: kit paths and audience, kit review, bundle contents, the fix-loop line in accept, `coverage` in design's kit line | proof-kit.md, prove.md, review.md, accept.md, design.md | Duplicate: design.md owns the bundle, prove.md and the templates own the kit |
| `Covers:` line of the feature map; "claims labelled ..." in the final and stop report templates; "or a simpler retelling" and "if refused, fix the brief" | templates, SKILL.md | Nothing reads `Covers:`; labels are worker rule 9; the rest was hypothetical or restated |
| `ril scenario add` | lib/commands/scenario.mjs | Duplicate: `ril scenario import` adds scenarios from the spec, and the playbooks only use import; freed the lines for the `.ril` deny check |
| `(Run log ...)` provenance tags on worker rules 3 and 4; "each fits one worker" on plans; "Depends on:" and "Risk:" as listed task fields | worker-rules.md, design.md, build.md | Provenance lives in docs/decisions.md; the plan size is now a number (10 tasks); `Risk: high` is defined where it is used |
| "Runs the whole suite" (implementer) and the whole suite on every task | worker-rules.md, task `Run:` lines | Sesame run: 64 of 103 tasks ran it at about 20 minutes each; it now runs once per plan at plan close, and prove's verifiers still run the verify command |
| Full `ril decision log` flags repeated in design, prototype and review | design.md, prototype.md, review.md | Duplicate (the router gives the syntax once) (2026-12-09) |
| What a worker's `--unit` may be | ril SKILL.md | Enforced by a CLI rail: `ril agent register` names the valid units when it refuses |
| Scenario format, and "a criterion is frozen after confirm" | ril SKILL.md | Enforced by a CLI rail: `ril scenario import` and Rail 3; the spec template carries the format |
| Brief format in the template header (60 lines, field lines, list items, paths only) | templates/agent-brief.md | Enforced by a CLI rail: `ril agent register` refuses a bad brief with one plain line per problem |
| Evidence is non-empty and under `.ril/evidence/`; zero checks is never a pass | proof-kit rule 5 | Enforced by a CLI rail: `ril ledger record` |
| "Every scenario proven at the current saved version" done line | accept.md | Enforced by a CLI rail: `ril stage set done` (Rail 2) |
| "A recorded self-run" done line | prove.md | Enforced by a CLI rail: an untrusted kit accepts only a blocked result |
| "No generated output" done line; `ril round bump` in the fix loop | build.md, prove.md | Duplicate (build Pilot and Review; the router's fix rounds) |
| Report codes (I1 to I8, M3, M4) and the Run log date in the router | ril SKILL.md, review.md | Wording-level: they point at the baseline report, which the Run log already keeps |
| "A seal followed every tester; the last commit reported no protected change" done line | build.md | Enforced by a CLI rail: `ril ledger record` refuses a proof when the protected files are unsealed or changed since the last seal |
| "Each tester's reply shows its red run" done line | build.md | Duplicate (build step 2 seals only after the red run; the tester contract) |
| "The last review says must-fix: 0, or each left is an accepted risk" done lines | build.md, design.md, shape.md | Duplicate (the review guide's own done line) |
| "The bundle review covered the kit" done line | prove.md | Duplicate (design's bundle review names the kit) |
| "A must-fix kind seen twice" line | review.md | Moved to build.md's fix round, where review findings and failed verdicts meet; it now also counts a failed verdict's cause |
| "prove reuses its reply" | accept.md | Duplicate (prove's Verify now says it starts no review of its own, after build's or accept's) |
| "Offer once: stronger checks" and the Strengthen steps | shape.md, Existing repo | Unused in the two runs read back on 2026-12-12; stronger checks on an existing part are now asked for as a change |
| "A must-fix kind, or a failed verdict's cause, seen twice" becomes a verify-command check | build.md, Fix round | No check came from it in the two runs read back on 2026-12-12 |
| Accept's cold walk by a second reviewer | playbooks/accept.md, playbooks/shape.md | folded: the walk now opens the full review, before its reviewer reads any code |
| Doctor runs after a stop | references/proof-kit.md | duplicate; the drift check in prove.md says it |
| Attack questions of the proof kit | references/proof-kit.md | duplicate; the tester contract bans expected values from the code under test, and the self-run is the deliberate break |
| `final.md` has its table and "What is not covered" | playbooks/accept.md | duplicate; `templates/final-report.md` holds both |
| Done line "The plan is `verified`" | playbooks/prove.md | duplicate; the fix loop sets it, and accept starts only on it |
| Done line on the person's words for each look | playbooks/prototype.md | duplicate; each screen's Finish logs their words |
| Done line "The person said go" | playbooks/design.md | duplicate; the Go line is the only way to build |
| "Your checks run one command each" | SKILL.md | no effect measured for workers (run log 2026-12-12); a refused chain is rerun as simple commands |
| "None that verified it before" for every scenario at accept | playbooks/accept.md | narrowed to the first-run scenario and those whose files changed: 65 accept passes in one run found one README line (run log 2026-12-25) |
| Small change's own accept wording | playbooks/shape.md | duplicate; accept now proves only what changed |
| Done lines: coverage, plan files, preflight, allowlist, sign-off, `ril stage get` | playbooks/prove.md, design.md, shape.md | duplicate; each repeats a step of the same playbook, the router or a CLI rail |
| "You choose the method; this is the standard", "Drive every surface a person or caller really uses", why the kit has no test suite, an intrusive driver named in the brief | references/proof-kit.md | wording-level, or duplicate of rule 4 and of design's Confirm |
| The implementer's whole verify run at plan close | playbooks/build.md | moved: the first verifier's whole run, after the review's fixes, is the one for the plan |
| Full review of each high-risk task, beside the next one | playbooks/build.md, SKILL.md | owner's cut (run log 2026-12-25): the plan's one full review covers it |
| Review rounds 2 and 3 of built code; a fresh reviewer after every fix | references/review.md, playbooks/build.md | owner's cut: a fix is proven by its failing test; a second review only where stored data, money, security or privacy is touched |
| Accept's second reading of the code | playbooks/accept.md | duplicate; each plan's review read it |
| Rounds 2 and 3 of the screens' review; three blind pickers | playbooks/prototype.md | owner's cut: 41 design reviews in one run, most later ones agreeing with the picks |
| One verifier per scenario, side by side, each driving its whole map; the drift check's drives | playbooks/prove.md | none of 6 failed verdicts came from driving again what the suite had passed |
| Accept's second whole run | worker-rules.md | the plans' runs and accept's one are already separate runs |
| Every screen rechecked after a visual fix | references/proof-kit.md | only the changed ones |
| Task lists, the tester's hand-overs, plan close, the scope rule | playbooks/build.md, worker-rules.md | owner's cut (run log 2026-12-26): one implementer plans and owns the whole plan |
| `plan-<n>.md` files; a feature map's driving steps | playbooks/design.md, templates/feature-map.md | the implementer and the verifier choose their own steps |
| Drift check before each later plan | playbooks/prove.md | the next plan's own whole run catches the same |
| The long list of lenses for parts; 2-3 products behind them | playbooks/shape.md | shortened; the interview now asks for them |
| A small change's spec author, light review, designer, separate reviewer, README author and final report | playbooks/shape.md | owner's cut (run log 2026-12-26): one builder, one checker |
| At most 3 fix rounds for the visual floor; telling the fixing worker the round and cap | references/proof-kit.md, ril SKILL.md | the fix-round cap already holds for every failed verdict |
| "Proven work is never redone", the loop sentence, the implementer's own judgment, designs sized to the numbers, "prepare the next brief", "workers do all the work" | ril SKILL.md, playbooks/prove.md, build.md, design.md | duplicate, or of no use with one kept builder; said by worker rule 11, "Until it holds", build's "Free" and "Build now" |
| "One line of progress as work advances" | ril SKILL.md | replaced by "Progress": 23 such lines in one hour told the person nothing about the whole (run log 2026-12-27) |
| "open items with your pick" in the catch-up; "the next plan starts" in First look; the routes for a first-look remark | ril SKILL.md, playbooks/build.md | duplicate; said by "what waits for them, with your pick", by the router's limit on ending a reply with work left, and by build's "Requests" |
| A separate reviewer for each plan and at accept; a fresh verifier after each fix | playbooks/build.md, prove.md, accept.md, references/review.md | owner's cut (run log 2026-12-29): one checker reviews, proves and takes the fixes |
| Second round of the spec and design reviews; two reviewers of the foundation; the reviewer of the look's rules; "a screen with no chosen screenshot" as must-fix | playbooks/design.md, references/review.md | owner's cut: one design review before the screens; prototype's done line covers the screenshots |
| The whole suite at the self-run and whenever a change touches shared code or its reach is unknown | worker-rules.md | owner's cut: once, at accept |
| The recheck after a stop; the kit's Doctor section | playbooks/prove.md, templates/verify.md | owner's cut: nothing changed since the last saved version |
| "Real-app batches follow rule 11" in the router; "The verifiers' runs cover each design.md check" ; "Never ask again" on real-app runs | ril SKILL.md, playbooks/build.md, design.md | duplicate; worker rule 10, design's done line and "ask once" say it |
| "Taste is not a pass" (its checkable parts stay in the visual floor) | references/proof-kit.md | against the owner's wish that beauty is judged and lifted (run log 2026-12-30) |
| Every screen drawn, two options each, before the first build | playbooks/design.md, prototype.md | owner's cut: each plan's screens just before it is built, one option for a routine screen |
| The secrets scan in accept's review | playbooks/accept.md | moved: at every save, in proof-kit's "Always" |
| The list of which stage calls which guide; "use the pre-approvals", "do all work that does not need it"; the brief's links | ril SKILL.md, templates/project-brief.md | duplicate; the playbooks, the stop list and the limit on ending a reply say it |
