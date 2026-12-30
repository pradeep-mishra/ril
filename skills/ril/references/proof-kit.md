# Proof-kit guide

## Surface, driver, evidence

The label says how a scenario is observed, not what the product is.

| Label | Surface | Driver kind | Evidence |
|---|---|---|---|
| `ui` | browser page | a real browser driven like a person | screenshots, page snapshot, console and network log |
| `ui` | desktop window | the OS accessibility or desktop driver | window screenshots, accessibility tree |
| `ui` | mobile screen | a device simulator or real device | screenshots, device log |
| `api` | service endpoint | an HTTP or protocol client | requests and responses verbatim, stored data read back |
| `api` | library | a small consumer program, public interface only | the program and its output |
| `cli` | terminal | a terminal harness | command, output, errors, exit code, files written |
| `golden` | data or model output | a dataset evaluation on a fixed sample, threshold from the spec | per-item results, score |

## Kit rules

1. **Clean starting state**, defined by the kit (data stores, devices, accounts, settings, caches) and recreated every run, each check with its own folder, port and data; if impossible, `verify.md` says so. Never the person's data, real settings or home folder: use a throwaway one.
2. **Launch it as a person gets it**: built, installed or served as released, outside the project; one build per saved version.
3. **Scripts over instructions**: what will be checked again, a fault found by hand included, becomes a script of the verify command, seen failing once and kept true to the code it covers; the agent chooses which, for this project. An eye is for the walk, changed screens and what no script can judge.
4. **Drive every way a person can reach the feature**: no hidden route, internal call or state a person could not create.
5. **Evidence is what was observed**: verbatim, never tidied or retyped. A gap is never a pass.
6. **Cleanup keeps the evidence** and removes everything else, leaving nothing in the person's folders.
7. **One verify command**: it never stops at the first failure; in a whole run, a count drop while the feature map did not shrink is a failure. Each check names what it covers and can run one part alone. **It remembers** each green check, output saved under `.ril/evidence/suite/`, and skips it until the check or anything it covers changes, tools and settings included; given a saved version, it runs what changes since can reach and names what it cannot tell. The self-run and a whole run ignore the memory; a small change's kit may do without. A check over 1 minute is split, sped up or left for `before live`, unless it guards a costly place or a promise. Checks run side by side while the load allows, timed ones alone last, printed as they end. The kit gets no test suite of its own.
8. **Name every stand-in** under `## Not covered`.
9. **No approved driver:** get one approved first; only then ask the person to observe, and label that evidence theirs.
10. **Pin what makes proofs lie**: leftovers, clocks, randomness, network. A check that differs between two runs of one saved version fails; never rerun.
11. **Real-app runs**: use the least intrusive driver (a separate display or session, a simulator, a hidden window). Red once, in the self-run, then as the settings say (nothing there: batched). A batch is ONE announced window, never interleaved with other work: one launch for ALL the plan's real-app checks. Batched = one window per plan each for the implementer and the checker; at the end = only in accept; as they come = per check. Screen locked: go on with the rest, try again at the next batch.
12. **Visual floor**, a kit check per visual scenario from the accessibility tree or DOM and screenshots: no clipped or overlapping text, empty scroll area, undersized control, low contrast, misaligned edge, uneven spacing, the same part unlike itself on another screen, break at any width, block repeated across screens, unused window space, custom control where the system has one, or primary action out of the keyboard's reach. Then the verifier, as critic, answers yes or no per screenshot, citing a region, over every state of each new or changed screen, listing those seen, compares each screen with its chosen screenshot, says whether it looks generic or unfinished beside it, and names what would make it more beautiful: within the look, it goes into the fix round, once per screen; against the design system, prototype's rule. A script or critic fail blocks `done`; a critic pass alone is advisory.

## Always

At every depth, scoped like any check:
- no key or password in what is saved; no library with a known serious hole;
- no personal data in logs, errors, addresses or evidence;
- nobody sees or changes another's data; what needs sign-in refuses without it;
- the break-it pass; older features in reach still work.

## Break-it pass

After the happy path: bad or boundary input, empty state, the same action twice, denied permission. At depth `real users` and `production`, on design.md's costly places also: interruption, a slow or missing dependency, concurrent use. At `production` also: hostile input on every way in, and someone with fewer rights trying each action.
