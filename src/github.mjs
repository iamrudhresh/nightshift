import { execFile } from 'node:child_process'
import { promisify } from 'node:util'

const exec = promisify(execFile)

// Injection point so tests can replace the gh transport.
export const transport = { run: exec }
const run = (...args) => transport.run(...args)

export async function api(path) {
  const { stdout } = await run('gh', ['api', path], {
    timeout: 45000, maxBuffer: 16 * 1024 * 1024
  })
  return JSON.parse(stdout)
}

export function repoPath(repo) {
  if (!/^[\w-]+\/[\w.-]+$/.test(repo) || /^\.+$/.test(repo.split('/')[1])) {
    throw new Error('Expected owner/repository')
  }
  return 'repos/' + repo
}

export async function discover(repo, limit = 10) {
  const root = repoPath(repo)
  const pulls = await api(root + '/pulls?state=open&sort=updated&direction=desc&per_page=' + limit)
  return pulls.map(({ number, base, head, html_url }) => ({
    repo, number, base: base.sha, head: head.sha, url: html_url,
    external: head.repo?.full_name !== repo
  }))
}

async function documentationFailures(root, check) {
  if (check.name !== 'docs-outputs' || check.app?.slug !== 'github-actions') return []
  const job = /\/job\/(\d+)/.exec(check.html_url)?.[1]
  if (!job) return []
  const { stdout } = await run('gh', ['api', root + '/actions/jobs/' + job + '/logs'],
    { timeout: 30000, maxBuffer: 8 * 1024 * 1024 })
  const details = []
  let path
  for (const raw of stdout.split(/\r?\n/)) {
    const line = raw.replace(/^\S+Z\s+/, '')
    const header = /^([\w./-]+\.md)\s+\(\d+\)/.exec(line)
    if (header) path = header[1]
    const mismatch = /^L(\d+)\s+output-mismatch\s+(.+)/.exec(line)
    if (path && mismatch) details.push({ path, start_line: Number(mismatch[1]), message: mismatch[2] })
  }
  return details
}

async function failures(root, sha) {
  const data = await api(root + '/commits/' + sha + '/check-runs?per_page=100')
  const failed = data.check_runs.filter(c => c.conclusion === 'failure')
  const evidence = []
  for (const check of failed.slice(0, 5)) {
    const annotations = check.output.annotations_count
      ? await api(root + '/check-runs/' + check.id + '/annotations?per_page=30') : []
    const details = await documentationFailures(root, check).catch(() => [])
    const errors = details.length ? details : annotations.filter(a => a.annotation_level === 'failure')
    for (const error of errors.length ? errors : [null]) {
      evidence.push({
        app: check.app?.slug, name: check.name, check: check.html_url,
        file: error?.path, line: error?.start_line,
        message: error?.message?.slice(0, 500)
      })
    }
  }
  return { evidence, truncated: data.total_count > 100 || failed.length > 5,
    pending: data.check_runs.some(c => c.status !== 'completed'),
    checks: data.total_count }
}

export async function inspect(pull, cache) {
  const root = repoPath(pull.repo)
  const headChecks = await failures(root, pull.head)
  if (!cache.has(pull.base)) cache.set(pull.base, await failures(root, pull.base))
  return { ...pull, headChecks, baseChecks: cache.get(pull.base) }
}

export async function current(pull) {
  const latest = await api(repoPath(pull.repo) + '/pulls/' + pull.number)
  return latest.state === 'open' && latest.head.sha === pull.head && latest.base.sha === pull.base
}
