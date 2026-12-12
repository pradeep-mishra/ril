# Prototype

## Checks

- **Anchor**, by an author, `.ril/docs/mockups/`: 2-3 labeled variants of the central screen behind one switcher, each after a named well-regarded product, different in direction, not only colour; the lightest thing that renders, no tests, never shipped. Mockups hold realistic content, worst case included. The chosen look goes into `design-language.md`.
- **Reviewers first**, both modes, before any pick, on the anchor and on each gallery: one fresh reviewer attacks it through three lenses (layout; flow and wording; accessibility and platform fit), a verdict for each by name, and walks each scenario's path; the author fixes; at most 3 rounds.
- **Each other screen** in `screens.md`, and each visual asset in `parts.md`, in that look: two options with its states, in one gallery shown in the person's browser through an approved tool, else say which file to open. Per screen: your pick and why, in a line; the person chooses or changes it in their words; revise only that screen until "this is it" or "you decide". A remark on the whole look goes into `design-language.md` and reshows pending screens.
- **The person left the look to you**: same options; three fresh reviewers each pick blind for every screen, majority wins; nothing shown.
- **Later screens** (new scenario, pivot, task): add to `screens.md`, repeat before the task is briefed.
- **Finish** each screen, after a screenshot of each option on its surface (`skills/ril/references/proof-kit.md`): log the decision "Look chosen: <screen>: <their words>"; save the screenshot under `.ril/docs/mockups/chosen/<screen>.png`, name it in its feature map as the real screen's reference, and write the look into its scenario's criteria (`ril scenario update <id> --criterion "<text>"` once imported). A chosen screen is frozen; changing it is a new pick here.

## Evidence required for done

- Every screen in `screens.md` has a chosen screenshot, named in a feature map and its scenario's criteria; the person said "this is it" or "you decide" for each, or left the look to you.
