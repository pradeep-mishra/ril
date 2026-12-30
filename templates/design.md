<!-- Each line: decided here, `found: <where>` (follow it) or `not needed: <why>`. Delete this line. -->
# Design: <project>

## Numbers
- <People, data, speed, limits: what the design is sized for.>

## Data
- Things stored and their identity:
- Relationships:
- Never true:
- States and allowed moves:
- Who sees or changes it:
- Later changes:

## Architecture
- Pieces, one job each:
- What each may call:
- Where state lives:
- Boundary contracts and failures:

## Stack
- <Choice, version, date fetched, runner-up and why it lost, cost, lock-in.>

## Security
- Who may see or change whose data:
- Personal data kept, and where it must never appear:
- Where keys live:

## Costly places
- <At most three places where a bug costs most, each with a stronger check.>

## Checks
- Scope: <which checks a change to each piece can reach; what everything rests on.>
- Static: types, lint, format, unused code, module boundaries, no comments (unless the settings or the repo's own style allow them), keys and passwords, libraries with known holes.
- Verify command: <one command: what changed, or everything; prints its check count>.

## Before going live
- <Each deferred test or part, one line.>

## Not covered
