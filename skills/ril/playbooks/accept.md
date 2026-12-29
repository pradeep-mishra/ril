# Accept

## Checks

- Every plan verified or parked: `ril stage set accept`. Nothing proven: the stop report, `ril stage set parked`.
- An author writes the README (install, run, each feature with an example, what to do when it fails) BEFORE the final check. Commit.
- One fresh checker (a `verifier`, `--unit accept`): the FULL review (`skills/ril/references/review.md`), only the walk over every Goal, what breaks between features, and a scan of committed files for secrets (must-fix). Then `skills/ril/playbooks/prove.md`: the whole suite, then, on the product installed by the README, the first-run scenario and each needed part in `parts.md` that no check covers.
- Failed: build's fix round. After a change to documentation alone every proof stands; only a changed install or run step, or text the product shows, is checked again.
- The README's author, resumed, writes `.ril/docs/reports/final.md` from `templates/final-report.md`, first adding every `before live` finding to design.md's list.

## Evidence required for done

- `ril stage set done` exited 0; or the project is parked with a stop report.
