import { spawnSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const entry = fileURLToPath(new URL('./src/cli.ts', import.meta.url))
const fixtureRoot = fileURLToPath(new URL('./.tmp/', import.meta.url))

export function showBoard({ name }: { name: string }) {
  mkdirSync(fixtureRoot, { recursive: true })
  const workspace = mkdtempSync(join(fixtureRoot, 'bonsai-status-'))
  const body = '# Repair the exported CSV\n\nPreserve the header when there are no rows.\n'
  try {
    for (const lane of ['inbox', 'ready', 'doing', 'review', 'blocked', 'done']) {
      mkdirSync(join(workspace, 'board', lane), { recursive: true })
    }
    const card = join(workspace, 'board', 'ready', name)
    writeFileSync(card, body)
    const result = spawnSync(process.execPath, [entry, 'status', workspace], { encoding: 'utf8' })
    if (result.error) throw result.error
    if (result.status !== 0) throw new Error(result.stderr)
    return {
      rows: JSON.parse(result.stdout),
      cardContents: readFileSync(card, 'utf8'),
      privateStateExists: existsSync(join(workspace, '.factory')),
    }
  } finally {
    rmSync(workspace, { recursive: true, force: true })
  }
}
