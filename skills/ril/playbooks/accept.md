# Accept

## Checks

- Every plan verified or parked: `ril stage set accept`. Nothing proven at all: a worker writes the stop report, `ril stage set parked`, tell the person plainly; never done.
- An author writes the README (install, run, each feature with an example, what to do when it fails) BEFORE the final verification. Commit (`skills/ril/playbooks/build.md`).
- Accept's adversarial review (`skills/ril/references/review.md`): the walk over every Goal, what breaks between features, and a scan of committed files for secrets, a committed secret being must-fix. Code a plan's review covered is not read again.
- Then `skills/ril/playbooks/prove.md` at that saved version, by one fresh verifier (`--unit accept`): the whole suite, then, on the product installed by the README, the first-run scenario and each needed part in `parts.md`. A proven scenario with no file in its tasks' `Files:` changed since is recorded from the suite alone; the others get all of Verify.
- The README's author, resumed, writes `.ril/docs/reports/final.md` from `templates/final-report.md`, first adding every `before live` finding to design.md's list.

## Evidence required for done

- `ril stage set done` exited 0; or the project is parked with a stop report.
