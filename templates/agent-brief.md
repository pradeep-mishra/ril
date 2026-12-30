<!-- `ril: ril`, never a path. Delete this line. -->
role: <author|implementer|reviewer|verifier|fixer>
unit: <the plan, scenario or stage>
goal: <one line: the outcome>
inputs:
- <absolute path of a file to read>
- <project folder>/.ril/settings.md
- <plugin folder>/templates/agent-report.md
acceptance:
- <a checkable condition, copied, never loosened>
touch:
- <absolute path this agent may change, or "none">
rules:
- <plugin folder>/skills/ril/worker-rules.md
- <plugin folder>/principles.md
ril: ril
report: agent-report
stop:
- <when to stop and reply, including the stop list>
