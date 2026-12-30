# RIL (Run in loop)

RIL is a Claude Code plugin that turns an idea, described in plain words, into working software that has been proven by running it.
You answer a few questions. RIL writes down what the software must do, builds it test first, and checks each promise on the real thing before it says it is done.
It is made for anyone, not only developers, and aims to work for any kind of software.

## Install and start

You need Claude Code, Node.js 20.10 or newer, and git.
Install it from GitHub, inside Claude Code:

```
/plugin marketplace add pradeep-mishra/ril
/plugin install ril@ril
```

Then start a new session (or run `/reload-plugins`).

If the clone fails (for example, you have no GitHub SSH key), use the full HTTPS URL instead:
`/plugin marketplace add https://github.com/pradeep-mishra/ril.git`

From a terminal instead:

```
claude plugin marketplace add pradeep-mishra/ril
claude plugin install ril@ril
```

To update later: `/plugin marketplace update ril`, then reinstall or update the plugin.

To try it from a local copy without installing: `claude --plugin-dir <path to this ril folder>`

Then make an empty folder, open Claude Code in it, type `/ril` and describe what you want.
Say yes when Claude Code asks you to trust the folder, so RIL's helpers can work without stopping to ask.
Once per machine, so the `ril` command itself never asks: in Claude Code run `/permissions` and add the rule `Bash(ril *)` at user level.
If git does not know your name and email, RIL shows you the exact commands to set them for this project only.

## Try it

**Example 1: a command-line tool**

```
mkdir bigfiles && cd bigfiles
claude
```

Type `/ril`, then paste:

> I want a command-line tool called bigfiles. I give it a folder path and it prints the 10 largest files inside that folder and its subfolders, biggest first, with sizes like "4.2 MB". If the folder does not exist it says so in one clear line.

**Example 2: a small web page**

```
mkdir todo-page && cd todo-page
claude
```

Type `/ril`, then paste:

> I want a single web page for my daily to-do list. I type a task and press Enter to add it, click a task to tick it off, and can delete a task. My tasks are still there when I reload the page. No login, no server.

RIL interviews you, builds it, runs it to prove it works, and tells you how to start it.
The more you say about what it must do, the fewer questions you get. Every question comes with a recommended answer; say "you decide" at any time and RIL takes care of the rest.

## Use it on a project you already have

Open Claude Code in the project and type `/ril`. RIL sees the code, says it is adopting the project, and asks what you want changed.

Before you start: the project must be a git repository with a clean tree (`git status` shows nothing).

- **A change is the default.** Ask for a feature, a fix or a refactor. RIL works on a new branch named `ril/<topic>`, runs your existing tests once as a baseline, and proves everything it adds or changes the usual way. Your old tests must stay green. It never merges, pushes or rewrites history; you review and merge the branch.
- **Your code is taken as it is.** Old tests count as the baseline. To get stronger checks on an existing part, ask for them as a change.
- **What it touches.** The two-line RIL pointer in `CLAUDE.md` (created if missing), and `.ril/`, which git ignores. It adds to your README and `.gitignore`; it never replaces them or untracks your files. It asks first before migrations, dependency upgrades, CI changes, or files outside the area you named.
- **Another job later.** Open the project and type `/ril` again. A new request after done is a new job.

## What happens

The path is: idea, spec, design, plans, build, proof, fixes, run, done. RIL sets the goal and the limits of each plan; the agent that builds it chooses how.

- **Your settings, in one place.** `.ril/settings.md` holds how you want RIL to work: mode, pace, depth, what you want a say in, the worker model, comments in code (none unless you allow them), and rules of your own. Tell RIL ("go fast") or edit the file at any time; it holds from the next worker on. An older project gets the file the next time you open it.
- **Two modes.** You pick one at the start. Autonomous: RIL decides and tells you what it decided. Guided: RIL also asks you to sign off each stage's key document.
- **What you are asked.** An interview first: in depth for a new project, short for a feature, shortest for a bug. Plain questions, each with RIL's recommended answer. RIL also asks how fast to go (steady, or fast: more features side by side for more tokens), how deep the checks should go (personal, real users or production), and whether you want a say in how it is built, how it looks, both or neither (unless you say otherwise, you choose how it looks); where you have no say, it compares options and has them reviewed before it picks. RIL stops and asks first before it spends money, deletes data, uses secrets, publishes or sends anything off this computer, or does anything else risky.
- **It does not wait for small answers.** RIL asks with its pick, goes on with that pick, and changes it if you answer differently. What needs your approval still waits. It asks for keys, permissions and the like before building, and notifies you when it cannot go on without you and when it is finished.
- **Try it as it grows.** After the foundation is in place and after each feature, RIL tells you how to run a stable copy and what to try. It keeps building while you look, and what you say goes into the next step.
- **It is used like a person would.** After each feature, a checker who did not build it first uses the software as a newcomer, before reading any code. What is broken gets fixed; what is confusing is shown to you. For a web page this can be Claude in Chrome, in your own browser, only if you approve it; otherwise it uses a separate test browser.
- **Safety checks always run.** Leaked keys, personal data in the wrong place, one person seeing another's data, libraries with known holes, bad input. Production adds a security audit and harder attempts to break it.
- **Screens are meant to be beautiful, not only working.** Mockups are held against the best real products and improved before you see them; built screens are checked for alignment, consistency and every window size. If a better look would go against your design system, RIL asks first.
- **What "proven" means.** Each promise in the spec is a scenario. A scenario is proven only when a separate checker, not the builder, ran the real software the way a person would, kept the evidence, reviewed the work, and tried to break it. What is proven is checked again only when something it depends on changes; everything runs together once, at the end. If any proof fails, the failure goes back to be fixed, round after round, up to a limit. Rare faults outside the costliest places are listed for you to harden before going live, not chased while building.
- **Done** means every scenario is proven on the current saved version (later edits to the documentation alone do not undo this), or set aside as not proven: with your okay, after too many failed rounds, or because only you can check it. The final report says what is not covered, starting with what needs your eyes.

Your folder gets `.ril/` (state, documents, evidence), a permissions file for the helpers, a short block in `CLAUDE.md`, and a git repository.

## If it stops

Close the window, lose the machine, crash: open Claude Code in the same folder and type `/ril`.
If RIL itself was updated since, it brings the project up to the new version first, keeping your settings, decisions and proofs; if the project was last used with a newer RIL, it asks you to update.
RIL checks the project, repairs what is safe, removes working copies it no longer needs (their saved work stays), tells you what happened, and continues. Proven work is not redone.

## What is in the repo

```
skills/ril/       the one skill: router (SKILL.md), playbooks/, references/, worker-rules.md
agents/           ril-agent, the one worker agent
templates/        briefs, reports, spec, verification and final-report forms
bin/  lib/        the ril command line: state, rails and recovery (no dependencies)
tests/            node tests
docs/             decisions.md, cut-list.md
CHARTER.md  principles.md
```

## Tests

`npm test` (same as `node --test`). It needs only Node.
A real run with a model cannot be automated. After one, add what happened to the Run log in `docs/decisions.md`.

## Charter, decisions, limits

- `CHARTER.md` holds the owner's words and the size targets every change is checked against.
- `docs/decisions.md` lists every rule, what enforces it, the run log, and the known limits: rules that are only instructions to an agent, not checked by code.

Known limits in short: real runs so far covered a command-line tool, a visual app and a macOS desktop app; other kinds of software are a goal, not a measured result. Windows is not verified. Nothing is deployed or published. See `docs/decisions.md` for the full list.
