# Upgrade

RIL version: 2

For the main chat, only when `ril doctor` says the project is from an older RIL. A finished project with no new request is not ported: show its report, and port it when the next job starts. Otherwise, before any playbook: "Always", then each "To <n>" above the project's number, lowest first, workers briefed as for any job. When every step is done: `ril doctor --ported`, then tell the person in one line what changed for them. Every step is safe to repeat: stopped halfway, start again from the top. What already fits is left as it is; a setting the person wrote stays, and nothing they said, decided or had proven is dropped.

## Always

- `.ril/settings.md`: each line and its explanation that `templates/settings.md` has and this one lacks, added with its default.
- A worker that started before the upgrade and is not finished: collect its reply, else replace it (the router's "Running workers").

## To 1

- **Settings**: what the intake and `ril decision list --json` already decided (pace, depth, a say in the look or the build, the worker model, comments, real-app runs), written into `.ril/settings.md` in place of a default, the latest word winning.
- **Documents** in `.ril/docs/`, by a designer, from what is there and only for the work that is left:
  - `plans.md`, also when the plans are in a folder: each unfinished plan, what it rests on, the area it changes.
  - `parts.md` and, for visual surfaces, `screens.md`, where missing.
  - `design.md`: the Security and Checks lines of `templates/design.md` it lacks.
- **Kit**, if `verify.md` exists, by an implementer: line 2 is `Protected: <the tests' paths>`; the verify command follows rule 7 of `skills/ril/references/proof-kit.md` (each check names what it covers; green ones remembered). Then `ril checkpoint --seal`. Its old self-run no longer counts: the next checker makes one before any proof; earlier proofs stand.
- **Old copies** under `.ril/` but outside `.ril/copies/` (`git worktree list`, and folders no list shows): a worker sorts them, changing nothing: all saved and joined, or holding work of their own. Ask the person once, naming the space it frees, before removing the first kind; branches stay, and the second kind stays until its work is joined or they drop it.
