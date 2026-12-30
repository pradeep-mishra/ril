# Prove

## Goal

Someone who did not build it is convinced, by evidence from the real product, that every criterion holds, and has tried hard to show it does not. That checker (a `verifier`) decides how to drive the product, what to try and how to break it. Kit workers and checkers get `skills/ril/references/proof-kit.md` in `inputs`.

## The kit

- An author writes, from `templates/`, `.ril/docs/verification/verify.md` and, per scenario, `feature-map/<id>.md` beside it (set aside: its `Method:` line and why): what must be seen, never the steps.
- **Trusted once it has caught a break.** In plan 1's first working path a verifier runs its checks (the one real-app red run), then makes one deliberate break, in a throwaway copy, of what one check covers: that check fails; undone, it passes. Both runs are saved under `.ril/evidence/kit/<saved version>/`. It runs `ril ledger selfrun <saved version> --break <file> --restored <file> --verifier <agent id>` and sets line 1 to `Trusted: yes (<saved version>)`. A weak check, or a product that will not start, goes to the implementer; a wrong kit step to an author. Only a changed kit file, feature maps aside, needs a new self-run.
- **After a stop** nothing is run again; code changed outside RIL is checked with the plan at hand.

## Verify (each plan, a small change, accept)

- At saved version V in the project folder (after its join) the checker gets the spec, `verify.md` and the feature maps, started once `ril ledger ready <scenario> <V> --verifier <agent id>` prints READY for each scenario it will record.
- It runs only what worker rule 11 asks for. A green check that its review found honest and that observes a criterion as a person would is its proof, never driven again. A red one, a difference, or a sealed test loosened (it reads each change) is a failed verdict.
- It drives only the rest: what no such check covers, each changed screen in the real app, proof-kit's "Always" over what changed; for a costly promise, once, also a deliberate break in a throwaway copy that its check must catch.
- It records every scenario of the plan, failed ones too: `ril ledger record <scenario> <V> <proven-<method>|failed|blocked> --evidence <file> --verifier <agent id> --review <clean|risks> --checks <n>` (`risks`: a disputed must-fix, accepted). At accept and after a small change it records all scenarios, those no change since can reach from their last green run.

## Until it holds

- `failed`: build's fix round; the failed repros first, then worker rule 11. Earlier proofs stand until accept.
- All proven, set aside or waiting only for the person: `ril unit set plan-<n> --state verified --checkpoint <V>`.

## Evidence required for done
- `ril ledger check` prints VERIFIED for each scenario at the version it was proven on.
