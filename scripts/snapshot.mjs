import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, mkdtemp, readFile, lstat, rm } from 'node:fs/promises'
import { homedir, tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { constants } from 'node:fs'

// Only snapshot application sources, approved assets and build inputs.
// Never include ignored files, credentials, generated output or Git metadata.
const files = execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
  { encoding: 'utf8' },
)
  .split('\0')
  .filter((file) =>
    /^(?:(?:src|scripts|tests|docs)\/.+\.(?:tsx?|jsx?|mjs|scss|css|md|csv)|public\/(?:ahrefs_[a-f0-9]{64}|[\w-]+\.(?:html|xml|txt)|icons\.svg|favicon\.(?:svg|png)|og-image\.jpeg|arkon\.svg|control\.jpg|school\.svg|ui-home\.svg|fonts\/.+\.(?:woff2|otf))|package(?:-lock)?\.json|(?:next|playwright)\.config\.ts|eslint\.config\.js|tsconfig\.json|README\.md|AGENTS\.md|\.gitignore|\.env\.example)$/.test(
      file,
    ),
  )
const parent = join(homedir(), '.arkon-backups')
await mkdir(parent, { recursive: true, mode: 0o700 })
const snapshot = await mkdtemp(
  join(parent, new Date().toISOString().replaceAll(':', '-') + '-'),
)
const check = await mkdtemp(join(tmpdir(), 'arkon-restore-'))
let count = 0
try {
  for (const path of new Set(files)) {
    const stat = await lstat(path).catch((e) => {
      if (e.code !== 'ENOENT') throw e
    })
    if (!stat?.isFile()) continue
    const saved = join(snapshot, path)
    const restored = join(check, path)
    await mkdir(dirname(saved), { recursive: true })
    await mkdir(dirname(restored), { recursive: true })
    await copyFile(path, saved, constants.COPYFILE_EXCL)
    await copyFile(saved, restored, constants.COPYFILE_EXCL)
    if (!(await readFile(path)).equals(await readFile(restored)))
      throw new Error('Restore mismatch: ' + path)
    count++
  }
  for (const required of [
    'package-lock.json',
    'src/app/layout.tsx',
    'src/app/page.tsx',
    'next.config.ts',
  ])
    await lstat(join(check, required))
  console.log('Restored and compared', count, 'files. Local backup:', snapshot)
} finally {
  // Only the empty-at-creation test directory from mkdtemp is disposable.
  if (
    dirname(check) === tmpdir() &&
    check.startsWith(join(tmpdir(), 'arkon-restore-'))
  )
    await rm(check, { recursive: true })
}
