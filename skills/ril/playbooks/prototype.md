# Prototype

## Goal

Screens made for this product by a good designer, and finished: nobody would guess that a machine drew them.

## Checks

- **Direction first**, a few sentences in `design-language.md` before anything is drawn: who uses this, where and in what mood; what is particular to its subject; the one thing worth remembering; what it must never look like. Type, colour, density, layout and motion each follow from it. An existing design system or look comes first: then the craft goes into hierarchy, layout, states and words, never into a new style.
- **References are looked at, never remembered**: the person's own examples, then two or three of the best products for the same job, as real screenshots; note what each does well, take the principle, never the look.
- **Refuse the default.** The first idea is what every generated page looks like: a purple or blue gradient; cream with a serif and one warm accent; near-black with one neon accent; everything in the same rounded, shadowed card; a centred headline over three feature cards; decorative icons, emoji and badges; filler words. Use one only when the direction gives a reason.
- **Finished, not half-baked**: real content, worst case included, and final words; every state in `screens.md`, and hover, focus, pressed and disabled; one clear main action; spacing and alignment on one system; type sizes with real contrast; motion only where it explains a change; good at every width, and in dark mode where the platform has it.
- **Anchor**, by an author, `.ril/docs/mockups/`: 2-3 labeled variants of the central screen behind one switcher, different in layout and idea, not only colour; the lightest thing that renders, no tests, never shipped. The chosen look goes into `design-language.md`.
- **Reviewers first**, both modes, before any pick, on the anchor and on each gallery: one fresh reviewer attacks it through five lenses (beauty: beside the references, beautiful or only fine, and what would lift it most; character: does it follow the direction, or could it belong to any product; layout: alignment, spacing, sameness across screens, every width; flow and wording; accessibility and platform fit), a verdict for each by name, and walks each scenario's path; the author fixes and lifts; one round, a second only for the anchor.
- **Each other screen** in `screens.md`, and each visual asset in `parts.md`, in that look: two options, one for a routine screen (a plain list or form), with its states, in one gallery shown in the person's browser through an approved tool, else say which file to open. Per screen: your pick and why, in a line; the person chooses or changes it in their words; revise only that screen until "this is it" or "you decide". A remark on the whole look goes into `design-language.md` and reshows pending screens.
- **Beauty against the existing design system**: ask, with a before and after picture; until they agree, the system wins.
- **"Your say" leaves the look to you**: same options; that reviewer picks for every screen; nothing shown.
- **New screens** (new scenario, pivot) go into `screens.md` first.
- **Finish** each screen, after a screenshot of each option on its surface (`skills/ril/references/proof-kit.md`): log the decision "Look chosen: <screen>: <their words>"; save the screenshot under `.ril/docs/mockups/chosen/<screen>.png`, name it in its feature map as the real screen's reference, and write the look into its scenario's criteria (`ril scenario update <id> --criterion "<text>"` once imported). A chosen screen is frozen; changing it is a new pick here.

## Evidence required for done

- Every screen of the plan about to be built is chosen and finished as above.
