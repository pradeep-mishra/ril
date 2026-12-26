# Prove

## Goal

Someone who did not build it is convinced, by evidence from the real product, that every criterion holds, and has tried hard to show it does not. The verifier decides how to drive the product, what to try and how to break it. The loop goes on until every scenario is proven and no must-fix is open, or the round cap is reached. Kit workers and verifiers get `skills/ril/references/proof-kit.md` in `inputs`.

## The kit

- An author writes `verify.md` and, per scenario, `.ril/docs/verification/feature-map/<id>.md` (set aside: its `Method:` line and why): what must be seen, never the steps.
- **Trusted once it has caught a break.** In plan 1's first working path a verifier runs it (its one real-app red run; after a later kit change, only the changed checks), then makes one deliberate break, in a throwaway copy, of what one check covers: that check fails; undone, it passes. Both runs are saved under `.ril/evidence/kit/<saved version>/`. It runs `ril ledger selfrun <saved version> --break <file> --restored <file> --verifier <agent id>` and sets line 1 to `Trusted: yes (<saved version>)`. A weak check, or a product that will not start, goes to the implementer; a wrong kit step to an author.
- **After a stop**, a verifier (unit the plan) reruns the Doctor check and what worker rule 11 asks for, recording nothing. A scenario now failing is recorded `failed` by a fresh verifier; kit drift goes to an author, then a new self-run.

## Verify (each plan, and accept)

- At saved version V, after that stage's review and its fixes: one fresh verifier for the plan (`--unit plan-<n>`), given the spec, `verify.md`, the feature maps and the reviewer's reply, started once `ril ledger ready <scenario> <V> --verifier <agent id>` (plus `--review risks` when the review left any) prints READY for each of its scenarios.
- It runs only what worker rule 11 asks for and saves the output under `.ril/evidence/suite/<V>/`. A green check that observes a criterion as a person would is its proof, never driven again, also from an earlier run when nothing it covers changed since; a red one, a difference, or a sealed test loosened since the review (it reads each change) is a failed verdict.
- The rest it drives itself: what no such check covers, each changed screen in the real app, and the break-it pass; for a costly promise also one deliberate break, in a throwaway copy, that its check must catch.
- It goes through every scenario, whatever fails, and records each: `ril ledger record <scenario> <V> <proven-<method>|failed|blocked> --evidence <file> --verifier <agent id> --review <clean|risks|none> --checks <n>`.

## Until it holds

- `failed`: build's fix round with every failed verdict, then one fresh verifier for those scenarios and any the fix can reach: the failed repros first, then what worker rule 11 asks for. Earlier proofs stand until accept.
- All proven or set aside: `ril unit set <id> --state verified --checkpoint <V>` for the plan.

## Evidence required for done
- `ril ledger check` prints VERIFIED for each scenario at the version it was proven on.
