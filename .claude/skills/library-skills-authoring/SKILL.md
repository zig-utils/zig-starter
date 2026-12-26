---
name: library-skills-authoring
description: Author and maintain agent skills (.claude/skills/ + .agents/skills symlink) for zig-utils libraries created from zig-starter. Use when creating skills for a newly scaffolded zig-* library or updating skill metadata and triggers.
---

# Authoring skills in zig-utils libraries

Every `zig-utils` repository follows one layout so Claude Code, Antigravity,
Codex, and Cursor all load the exact same skills without drift:

```text
.claude/skills/
  README.md                 # index table of skills in this repo
  <skill-name>/SKILL.md     # kebab-case directory matching frontmatter `name`
.agents/skills -> ../.claude/skills   # relative symlink
```

## Rules for high-signal skills

1. **Concrete trigger descriptions:** Frontmatter `description` must name the
   exact source files, subsystems, build steps, and problem keywords that appear
   in real requests.
2. **Zero drift from the tree:** Only list `zig build` steps, `-D` options,
   `package.json` scripts, and file paths that actually exist in the repository.
   Cite owning docs (`docs/DESIGN.md`, `AGENTS.md`) instead of duplicating them.
3. **Capture hard-won invariants and pitfalls:** Document real traps (e.g. Zig
   test caching `--summary all`, version pin files, allocator/leak contracts,
   hostile-input bounds, FFI ABI sync) rather than generic Zig tutorials.
4. **Update when renaming from `zig-starter`:** Replace `starter-development`
   with a domain-specific `<lib>-development` skill tailored to the new library.
