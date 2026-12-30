# Upgrade

RIL version: 1

For the main chat, only when `ril doctor` says the project is from an older RIL. Before any playbook: "Always", then each "To <n>" above the project's number, lowest first, then `ril doctor --ported`. Every step is safe to repeat: stopped halfway, start again from the top. What already fits is left as it is; the person's words, settings, decisions and proofs are never changed or dropped. Work a step gives to a worker goes into the brief of the next one for that job, unless the step says now. Then tell the person in one line what changed for them.

## Always

- `.ril/settings.md`: each line and its explanation that `templates/settings.md` has and this one lacks, added with its default.
- A worker that started before the upgrade and is not finished: collect its reply, else replace it (the router's "Running workers").

## To 1

- Settings: what the intake and `ril decision list --json` already decided (pace, depth, a say in the look or the build, the worker model, comments, real-app runs) written into `.ril/settings.md`, the latest word winning.
- `plans.md`, plans not yet started: the designer adds, now, what each rests on and the area it changes.
- `design.md`: the designer adds, now, the Security and Checks lines of `templates/design.md` it lacks, for the work that is left.
- The kit, if `verify.md` exists: the next builder brings the verify command to rule 7 of `skills/ril/references/proof-kit.md` (each check names what it covers; green ones remembered); then one new self-run before the next proof.
