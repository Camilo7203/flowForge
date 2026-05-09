---
name: sdd-new
description: Start a new SDD change
---

Start a new SDD change: runs explore then creates a proposal.

WORKFLOW:
1. Launch sdd-explore to investigate the codebase
2. Present exploration summary to the user
3. Launch sdd-propose to create a proposal
4. Present proposal summary and ask if they want to continue with specs and design

CONTEXT:
- Working directory: !`echo -n "$(pwd)"`
- Current project: !`echo -n "$(basename $(pwd))"`
- Change name: $ARGUMENTS

Ask the user which artifact store mode they prefer (engram/openspec/hybrid/none) and cache it for this session.