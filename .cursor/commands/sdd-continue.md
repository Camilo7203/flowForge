---
name: sdd-continue
description: Continue an SDD change from where it left off
---

Resume an SDD change from where the previous run stopped.

WORKFLOW:
1. Read the change artifacts (proposal, specs, design, tasks)
2. Identify which phase was the last completed
3. Continue from the next phase
4. Report progress

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Change name: $ARGUMENTS

Check apply-progress first if resuming implementation. Skip completed phases.