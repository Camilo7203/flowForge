---
name: sdd-verify
description: Verify SDD change implementation
---

Verify that implementation matches specs, design, and tasks.

WORKFLOW:
1. Check completeness — all tasks done?
2. Check correctness — specs match code?
3. Check coherence — design decisions followed?
4. Run tests (real execution, not static analysis)
5. Build and type check
6. Build spec compliance matrix
7. Return verdict

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Change name: $ARGUMENTS

The verification report must show which scenarios passed/failed with real test execution evidence.