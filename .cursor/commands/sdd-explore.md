---
name: sdd-explore
description: Explore and investigate an idea or change
---

Explore and investigate a topic before committing to a change.

WORKFLOW:
1. Understand the request — is this a feature, bug fix, or refactor?
2. Investigate the codebase — read relevant code, search for patterns
3. Analyze options — compare approaches with pros/cons
4. Return structured analysis with recommendation

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Topic to explore: $ARGUMENTS

The orchestrator will give you the change name and artifact store mode. Investigate thoroughly but keep analysis concise.