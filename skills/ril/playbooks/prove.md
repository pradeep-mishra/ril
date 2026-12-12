# Prove

Kit workers get `skills/ril/references/proof-kit.md` in `inputs`.

## Write the kit (design, before code)
- An author writes `verify.md` and `.ril/docs/verification/feature-map/<id>.md` per scenario (set aside: its `Method:` line and why) from the spec and design.

## Trust the kit (the pilot's first build)
- A verifier runs the kit (its one real-app red run), then makes one deliberate break, in a throwaway copy, of what one check covers: that check fails; undone, it passes. Both runs saved under `.ril/evidence/kit/<saved version>/`.
- It runs `ril ledger selfrun <saved version> --break <file> --restored <file> --verifier <agent id>` and sets line 1 to `Trusted: yes (<saved version>)`.

## Drift check (after a stop, and each plan after the first)
- One verifier registered for the current plan unit reruns the kit's Doctor check, the verify command (only when a product, test or kit file changed since the last green output under `.ril/evidence/suite/`; else it cites that output) and the drive of each proven scenario whose tasks' `Files:` list a file changed since its proof, changing and recording nothing.
- Regression: a fresh verifier for that scenario records `failed`. Kit drift (a Doctor failure included): an author repairs it, then a new self-run. Stale test: the plan's tester.

## Verify (each plan, and accept)
- At saved version V, after build's or accept's full review there; Verify itself starts none.
- One fresh verifier per scenario (`--unit <scenario>`), started only after `ril ledger ready <scenario> <V> --verifier <agent id>` (plus `--review risks` when the review left any) prints READY, given the spec, `verify.md`, its feature map and the reviewer's reply. The first runs the verify command alone, twice for the pilot and at accept, else once, and saves each output under `.ril/evidence/suite/<V>/`; red or a difference is its failed verdict and stops the rest; once green, the others run side by side, at most four, unless `verify.md` says its runs collide, and cite that output for `--checks`. Each runs every path in its map, a failure never stopping the rest (its verdict lists every one), and the break-it pass (a costly promise: also one deliberate break in a throwaway copy that its check must catch), saves evidence, and records `ril ledger record <scenario> <V> <proven-<method>|failed|blocked> --evidence <file> --verifier <agent id> --review <clean|risks|none> --checks <n>`.

## Fix loop
- `failed`: the fix round with the verdict and its commit (`skills/ril/playbooks/build.md`), a fresh reviewer, then Verify again for that scenario and each one whose tasks' `Files:` list a file the fix changed; another scenario's check gone red there is that scenario's failed verdict. Earlier proofs stand until accept proves every scenario again. The failed scenario's next verifier also gets the failed reply and runs its repro first.
- Failed self-run: weak check to a tester, wrong kit step to an author, a product that will not start to the fix round.
- All proven or set aside: `ril unit set <id> --state verified --checkpoint <V>` for the plan and each task.

## Evidence required for done
- `ril scenario coverage` exits 0.
- `ril ledger check` prints VERIFIED for each scenario at the version it was proven on, from its own verifier; the verify command is green at V.
- The plan is `verified`.
