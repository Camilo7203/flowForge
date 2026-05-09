---
name: sdd-archive
description: Archive completed SDD change
---

Archive a completed SDD change: sync delta specs to main specs and move to archive.

WORKFLOW:
1. Read all artifacts (proposal, specs, design, tasks, verify-report)
2. Verify no CRITICAL issues in verification report
3. Sync delta specs to main specs
4. Move change folder to archive
5. Return archive summary

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Change name: $ARGUMENTS

CRITICAL: Never archive a change with unresolved CRITICAL issues.