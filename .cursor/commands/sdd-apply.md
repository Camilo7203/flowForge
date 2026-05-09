---
name: sdd-apply
description: Implement SDD change tasks
---

Implement tasks from an SDD change.

WORKFLOW:
1. Read specs (WHAT) and design (HOW)
2. Read existing code patterns
3. Check delivery strategy and workload forecast
4. Implement tasks
5. Mark tasks complete
6. Report progress

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Change name: $ARGUMENTS
- Tasks to implement: $ARGUMENTS_2 (optional, e.g., "Phase 1 tasks 1.1-1.3")

If the workload forecast recommends chained PRs, ask the user which chain strategy to use (stacked-to-main or feature-branch-chain) before implementing.