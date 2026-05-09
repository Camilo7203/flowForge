---
name: sdd-ff
description: Fast-forward through all SDD phases
---

Run ALL SDD phases automatically: explore → propose → spec → design → tasks.

Skip interactive stops. Present the final task breakdown when done.

WORKFLOW:
1. Launch sdd-explore
2. Launch sdd-propose
3. Launch sdd-spec
4. Launch sdd-design
5. Launch sdd-tasks
6. Present summary and ask about delivery strategy

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Change name: $ARGUMENTS

This is for when you want to sprint through planning without stopping. The user can still intervene if they want to adjust something.