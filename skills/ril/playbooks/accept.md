# Accept

## Checks

- Every plan verified or parked: `ril stage set accept`. Nothing proven: the stop report, `ril stage set parked`.
- An author writes the README (install, run, each feature with an example, what to do when it fails) BEFORE the final check. Commit.
- One fresh checker (a `verifier`, `--unit accept`): the FULL review (`skills/ril/references/review.md`), only the walk over every Goal and what breaks between features. Then `skills/ril/playbooks/prove.md`: the whole suite, then, on the product installed by the README, the first-run scenario and each needed part in `parts.md` that no check covers.
- What only the person can check never holds up the finish: all else is proven, that scenario set aside (`ril skip <id> --scenario --reason "needs their eyes"`) and listed first in the final report with the steps to try. Say "finished, except what needs your eyes", never "all proven". Works: a checker records it, labelled theirs. Does not: a request.
- Depth raised since a plan was proven: this checker also tries on it what the new depth adds (proof-kit's "Break-it pass").
- Depth `production`: side by side, a second fresh checker audits security over the whole product: sign-in, rights, injection, keys, personal data, libraries, settings.
- Failed: build's fix round. After a change to documentation alone every proof stands; only a changed install or run step, or text the product shows, is checked again.
- The README's author, resumed, writes `.ril/docs/reports/final.md` from `templates/final-report.md`, first adding every `before live` finding to design.md's list.

## Evidence required for done

- `ril stage set done` exited 0; or the project is parked with a stop report.
