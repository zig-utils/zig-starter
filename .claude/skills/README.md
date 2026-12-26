# Project skills

Packaged workflows for maintaining `zig-starter` and scaffolding new `zig-*`
libraries.

| Skill | Use it for |
| --- | --- |
| [`starter-development`](starter-development/SKILL.md) | Template architecture, 5-file pin sync (`check-pin.ts`), C99 `_v1` ABI, Bun FFI, CPU dispatch, fuzz/bench. |
| [`library-skills-authoring`](library-skills-authoring/SKILL.md) | `.claude/skills/` + `.agents/skills` symlink convention when creating a new library from `zig-starter`. |

`.agents/skills` symlinks to this directory so all agent tools share one copy.
