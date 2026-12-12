# Proof-kit guide

You choose the method; this is the standard.

## Surface, driver, evidence

The label says how a scenario is observed, not what the product is. Drive every surface a person or caller really uses.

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

1. **Clean starting state**, defined by the kit (data stores, devices, accounts, settings, caches) and recreated every run, each with its own folder, port and data so two can run at once; if they cannot, `verify.md` says so. Never the person's data, real settings or home folder: use a throwaway one.
2. **Launch it as a person gets it**: built, installed or served as released, outside the project.
3. **Doctor**: runs after a stop.
4. **Drive every way a person can reach the feature**: no hidden route, internal call or state a person could not create.
5. **Evidence is what was observed**: verbatim, never tidied or retyped. A gap is never a pass.
6. **Cleanup keeps the evidence** and removes everything else, leaving nothing in the person's folders.
7. **One verify command**: it never stops at the first failure; a count drop while the feature map did not shrink is a failure. The kit gets no test suite of its own: its self-run and its review are its proof.
8. **Name every stand-in** under `## Not covered`.
9. **No approved driver:** get one approved first; only then ask the person to observe, and label that evidence theirs.
10. **Pin what makes proofs lie**: leftovers, clocks, randomness, network. A check that differs between two runs of one saved version fails; never rerun.
11. **Real-app runs**: use the least intrusive driver (a separate display or session, a simulator, a hidden window); if only an intrusive one exists, say so in "What I can prove on this machine". Red once, in the self-run, then per the logged choice. A batch is ONE announced window: verifiers run back to back, never interleaved with other work, each running ALL its scenario's real-app checks in one launch. Batched = one window after each implementer (a task's, or the plan close) and one per plan for the proofs; at the end = only in accept; as they come = per check.
12. **Taste is not a pass**: split "feels right" into checkable parts; screenshots go to the person.
13. **Visual floor**, a kit check per visual scenario from the accessibility tree or DOM and screenshots: no clipped or overlapping text, empty scroll area, undersized control, low contrast, block repeated across screens, unused window space, custom control where the system has one, or primary action out of the keyboard's reach. Then an independent critic answers yes or no per screenshot, citing a region, over every screen and state, listing those seen, and compares each screen with its chosen screenshot. A script or critic fail blocks `done`; a critic pass alone is advisory. Fixes: at most 3 rounds, every screen rechecked.

## Break-it pass

After the happy path: bad or boundary input, empty state, the same action twice, denied permission. On design.md's costly places also: interruption, a slow or missing dependency, concurrent use. Each run is evidence.

## Attack questions

The review guide's questions, plus: is an expected value produced by the code under test? Would a deliberate break turn it red?
