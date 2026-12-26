---
name: starter-development
description: Maintain zig-starter and scaffold new zig-utils libraries from it — Zig 0.17.1 pin alignment, versioned C99 ABI (_v1 symbols & size-prefixed structs), Bun FFI (ts/index.ts), CPU-variant dispatch (src/cpu.zig), deterministic + coverage-guided fuzzing, zig-bench, and Pantry tarball dependencies. Use when editing zig-starter or spinning up a new zig-* library.
---

# zig-starter template development and library scaffolding

`zig-starter` is the canonical template for `zig-utils` libraries that ship as
a Zig module, CLI executable, versioned C99 ABI (`lib` + header), and Bun FFI
package across 6+ platforms. Read [`docs/SETUP.md`](../../../docs/SETUP.md) when
forking a new library from this template.

## 1. Template layout

- Core & CLI: [`src/`](../../../src/) (`lib.zig`, `main.zig`, `capi.zig`, `cpu.zig`)
- C ABI & smoke test: [`include/zig_starter.h`](../../../include/zig_starter.h), [`tests/c/`](../../../tests/c/)
- Bun FFI binding: [`ts/index.ts`](../../../ts/index.ts), [`ts/index.test.ts`](../../../ts/index.test.ts) (loads local `zig-out/lib` first, prebuilt package second)
- Fuzzing, benchmarks, & pin check: [`tools/fuzz.zig`](../../../tools/fuzz.zig), [`bench/main.zig`](../../../bench/main.zig), [`scripts/check-pin.ts`](../../../scripts/check-pin.ts)

## 2. Template invariants

1. **Five-file version pin agreement:** `bun scripts/check-pin.ts` enforces
   that `minimum_zig_version` in `build.zig.zon`, `zig:` in `deps.yaml`,
   `ZIG_VERSION` in `.github/workflows/ci.yml`, and `Zig \`...\`` in `README.md`
   all agree — and that `.version` in `build.zig.zon` matches `package.json`.
2. **Pantry tarball dependencies only:** Declare Zig dependencies via
   `zig fetch --save https://registry.pantry.dev/zig/packages/<pkg>/<ver>/tarball`,
   never relative paths.
3. **Versioned C ABI:** Keep `_v1` symbol suffixes, size-prefixed option
   structs, and explicit status codes synchronized across `src/capi.zig`,
   `include/zig_starter.h`, and `ts/index.ts`.
4. **Windows unwind tables & no committed binaries:** Preserve unwind tables on
   all Windows targets and ensure CI rejects committed binary artifacts.

## 3. Verification commands

```bash
zig build
zig build run -- "some input"
zig build test --summary all
zig build test -Doptimize=safe
zig build lib -Doptimize=fast
zig build fuzz -Dfuzz-iterations=100000 -Dfuzz-seed=1
zig build bench -- zig-out/bench.json
bun test ts
bun scripts/check-pin.ts
```

## 4. Commit conventions

- Push small conventional commits directly to `origin/main` as the human author,
  with no `Co-Authored-By` trailers.
