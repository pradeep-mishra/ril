# Prove

Kit workers get `skills/ril/references/proof-kit.md` in `inputs`.

## Write the kit (design, before code)
- An author writes `verify.md` and `.ril/docs/verification/feature-map/<id>.md` per scenario (set aside: its `Method:` line and why) from the spec and design.

## Trust the kit (the pilot's first build)
- A verifier runs the kit (its one real-app red run), then makes one deliberate break, in a throwaway copy, of what one check covers: that check fails; undone, it passes. Both runs saved under `.ril/evidence/kit/<saved version>/`.
- It runs `ril ledger selfrun <saved version> --break <file> --restored <file> --verifier <agent id>` and sets line 1 to `Trusted: yes (<saved version>)`.

## Drift check (after a stop, and each plan after the first)
- One verifier registered for the current plan unit reruns the kit's Doctor check and, if worker rule 11 allows, the whole suite, changing and recording nothing.
- Regression: a fresh verifier records `failed` for that scenario. Kit drift (a Doctor failure included): an author repairs it, then a new self-run. Stale test: the plan's tester.

## Verify (each plan, and accept)
- At saved version V, after build's or accept's full review there; Verify itself starts none.
- One fresh verifier for the plan (`--unit plan-<n>`), started only after `ril ledger ready <scenario> <V> --verifier <agent id>` (plus `--review risks` when the review left any) prints READY for each of its scenarios, given the spec, `verify.md`, their feature maps and the reviewer's reply:
  1. It runs the whole suite and saves the output under `.ril/evidence/suite/<V>/`. A red check, or a difference, is a failed verdict for its scenario; it goes on through every scenario.
  2. For each scenario it reads the checks that claim each path in its map: a green one that observes the path as a person would is its proof, never driven again. It drives only the paths no such check covers (a finding for the tester), looks at each changed screen in the real app, and does the break-it pass where no check did (a costly promise: also one deliberate break in a throwaway copy that its check must catch).
  3. It saves evidence and records each: `ril ledger record <scenario> <V> <proven-<method>|failed|blocked> --evidence <file> --verifier <agent id> --review <clean|risks|none> --checks <n>`.

## Fix loop
- `failed`: the fix round with every failed verdict (`skills/ril/playbooks/build.md`), then one fresh verifier for those scenarios and each one whose checks the fix's files touch: it gets the failed reply, runs its repros first, then only those checks, as worker rule 11 says. Earlier proofs stand until accept.
- Failed self-run: weak check to a tester, wrong kit step to an author, a product that will not start to the fix round.
- All proven or set aside: `ril unit set <id> --state verified --checkpoint <V>` for the plan and each task.

## Evidence required for done
- `ril ledger check` prints VERIFIED for each scenario at the version it was proven on.
