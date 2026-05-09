# SDD Workflow in Cursor

This project uses **Spec-Driven Development (SDD)** for planning and implementing changes.

## Quick Start

1. Type `/sdd-init` to initialize SDD context for this project
2. Type `/sdd-new <change-name>` to start a new change
3. Follow the phases: explore → propose → spec → design → tasks → apply → verify → archive

## Available Commands

| Command | Description |
|---------|-------------|
| `/sdd-init` | Initialize SDD context |
| `/sdd-new <name>` | Start new change (explore + propose) |
| `/sdd-explore <topic>` | Investigate an idea |
| `/sdd-ff <name>` | Fast-forward through all planning phases |
| `/sdd-continue <name>` | Resume a paused change |
| `/sdd-apply <name>` | Implement tasks |
| `/sdd-verify <name>` | Quality gate |
| `/sdd-archive <name>` | Close completed change |
| `/sdd-onboard` | Learn SDD workflow |

## SDD Phases

```
proposal → spec → design → tasks → apply → verify → archive
             ↑
             |
           design
             ^
             |
    magneto-practices
             ^
             |
           explore
```

## Artifact Storage

The orchestrator will ask which mode you prefer:

- **engram** — local memory database (solo, fast iteration)
- **openspec** — file-based, git-friendly (team projects)
- **hybrid** — both (recommended for teams)
- **none** — ephemeral, no artifacts

## Team Sharing

The `.cursor/agents/` and `.cursor/commands/` directories are version-controlled. All team members get the same SDD agents and commands when they clone the repo.

## Custom Agents

- **sdd-orchestrator**: Main coordinator — delegates to phase agents
- **sdd-explore/propose/spec/design/tasks/apply/verify/archive**: Phase executors

Each phase agent is specialized and focused on one part of the SDD lifecycle.