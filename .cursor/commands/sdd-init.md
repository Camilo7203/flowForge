---
name: sdd-init
description: Initialize SDD context in a project
---

Initialize Spec-Driven Development context:

1. Detect tech stack (package.json, go.mod, pyproject.toml, etc.)
2. Detect testing capabilities
3. Resolve Strict TDD Mode (default: true if test runner exists)
4. Bootstrap persistence backend

Ask the user which persistence mode they prefer:
- **engram** — local memory database (solo, fast iteration)
- **openspec** — file-based, git-friendly (team projects)
- **hybrid** — both (recommended for teams that want recovery)
- **none** — ephemeral, no artifacts

Use the sdd-orchestrator agent or run the init as an executor. Do NOT delegate to sub-agents for this phase.