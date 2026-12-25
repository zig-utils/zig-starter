// Fails when the Zig version pin disagrees between build.zig.zon, deps.yaml, CI and the README,
// or when package.json version disagrees with build.zig.zon.
import { readFileSync } from 'node:fs'

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8')
const found: Record<string, string | undefined> = {
  'build.zig.zon': read('build.zig.zon').match(/minimum_zig_version = "([^"]+)"/)?.[1],
  'deps.yaml': read('deps.yaml').match(/^\s*zig:\s*(\S+)/m)?.[1],
  '.github/workflows/ci.yml': read('.github/workflows/ci.yml').match(/ZIG_VERSION:\s*'?([^'\s]+)/)?.[1],
  'README.md': read('README.md').match(/Zig `([^`]+)`/)?.[1],
}
const versions = new Set(Object.values(found))
if (versions.size !== 1 || versions.has(undefined)) {
  console.error('Zig pin mismatch:')
  for (const [file, version] of Object.entries(found)) console.error(`  ${file}: ${version ?? 'not found'}`)
  process.exit(1)
}
console.log(`Zig pin ${[...versions][0]} agrees across ${Object.keys(found).length} files`)

const zonVer = read('build.zig.zon').match(/\.version = "([^"]+)"/)?.[1]
const pkgVer = (JSON.parse(read('package.json')) as { version?: string }).version
if (!zonVer || !pkgVer || zonVer !== pkgVer) {
  console.error(`Package version mismatch: build.zig.zon=${zonVer ?? 'missing'} package.json=${pkgVer ?? 'missing'}`)
  process.exit(1)
}
console.log(`Package version ${zonVer} agrees across build.zig.zon and package.json`)
