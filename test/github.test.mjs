import test, { beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { api, repoPath, discover, inspect, current, transport } from '../src/github.mjs'

const original = transport.run
let calls

function fake(routes) {
  calls = []
  transport.run = async (cmd, args) => {
    assert.equal(cmd, 'gh')
    calls.push(args)
    const key = args[1]
    for (const [pattern, value] of routes) {
      if (key.includes(pattern)) {
        if (value instanceof Error) throw value
        return { stdout: typeof value === 'string' ? value : JSON.stringify(value) }
      }
    }
    throw new Error('unexpected request ' + key)
  }
}

beforeEach(() => { calls = [] })
afterEach(() => { transport.run = original })

test('repoPath accepts owner/repository and rejects traversal or junk', () => {
  assert.equal(repoPath('future-agi/omega'), 'repos/future-agi/omega')
  assert.equal(repoPath('a/b.c-d_e'), 'repos/a/b.c-d_e')
  for (const bad of ['omega', 'a/b/c', '../x', 'a/..', 'a/.', 'a b/c', '', 'a/b;rm']) {
    assert.throws(() => repoPath(bad), /Expected owner\/repository/, bad)
  }
})

test('api parses gh output', async () => {
  fake([['repos/x/y', { ok: true }]])
  assert.deepEqual(await api('repos/x/y'), { ok: true })
})

test('discover maps open pulls and marks fork heads as external', async () => {
  fake([['/pulls?state=open', [
    { number: 1, base: { sha: 'b1' }, head: { sha: 'h1', repo: { full_name: 'o/r' } }, html_url: 'u1' },
    { number: 2, base: { sha: 'b2' }, head: { sha: 'h2', repo: { full_name: 'fork/r' } }, html_url: 'u2' },
    { number: 3, base: { sha: 'b3' }, head: { sha: 'h3', repo: null }, html_url: 'u3' }
  ]]])
  const pulls = await discover('o/r', 3)
  assert.deepEqual(pulls.map(p => [p.number, p.external]), [[1, false], [2, true], [3, true]])
  assert.match(calls[0][1], /per_page=3$/)
})

test('inspect collects failed checks with annotations and shares the base lookup', async () => {
  const failing = { id: 7, name: 'lint', conclusion: 'failure', status: 'completed',
    html_url: 'https://github.com/o/r/runs/7', app: { slug: 'ci' }, output: { annotations_count: 2 } }
  const passing = { id: 8, name: 'test', conclusion: 'success', status: 'completed',
    html_url: 'x', app: { slug: 'ci' }, output: { annotations_count: 0 } }
  fake([
    ['/commits/', { total_count: 2, check_runs: [failing, passing] }],
    ['/check-runs/7/annotations', [
      { annotation_level: 'failure', path: 'a.js', start_line: 4, message: 'm'.repeat(600) },
      { annotation_level: 'warning', path: 'b.js', start_line: 1, message: 'ignored' }
    ]]
  ])
  const cache = new Map()
  const pull = { repo: 'o/r', number: 1, base: 'b1', head: 'h1' }
  const first = await inspect(pull, cache)
  assert.equal(first.headChecks.evidence.length, 1)
  assert.equal(first.headChecks.evidence[0].file, 'a.js')
  assert.equal(first.headChecks.evidence[0].message.length, 500)
  assert.equal(first.headChecks.checks, 2)
  const before = calls.length
  await inspect({ ...pull, number: 2, head: 'h2' }, cache)
  // Second PR reuses the cached base: only the new head commit and its annotations are fetched.
  assert.equal(calls.length - before, 2)
})

test('inspect records an entry without file details for failures with no annotations', async () => {
  const failing = { id: 9, name: 'build', conclusion: 'failure', status: 'in_progress',
    html_url: 'x', app: { slug: 'ci' }, output: { annotations_count: 0 } }
  fake([['/commits/', { total_count: 150, check_runs: [failing] }]])
  const result = await inspect({ repo: 'o/r', number: 1, base: 'b', head: 'h' }, new Map())
  assert.equal(result.headChecks.evidence[0].file, undefined)
  assert.equal(result.headChecks.truncated, true)
  assert.equal(result.headChecks.pending, true)
})

test('inspect reads docs-outputs mismatches from Actions logs', async () => {
  const docs = { id: 10, name: 'docs-outputs', conclusion: 'failure', status: 'completed',
    html_url: 'https://github.com/o/r/actions/runs/1/job/555', app: { slug: 'github-actions' },
    output: { annotations_count: 0 } }
  const log = [
    '2026-01-01T00:00:00.0000000Z docs/guide.md (3)',
    '2026-01-01T00:00:00.0000000Z L12 output-mismatch expected 4 got 5',
    '2026-01-01T00:00:00.0000000Z L20 something-else ignored'
  ].join('\r\n')
  fake([
    ['/commits/', { total_count: 1, check_runs: [docs] }],
    ['/actions/jobs/555/logs', log]
  ])
  const { headChecks } = await inspect({ repo: 'o/r', number: 1, base: 'b', head: 'h' }, new Map())
  assert.deepEqual(headChecks.evidence.map(e => [e.file, e.line, e.message]),
    [['docs/guide.md', 12, 'expected 4 got 5']])
})

test('docs-outputs falls back to generic evidence when logs are unavailable or lack a job id', async () => {
  const noJob = { id: 11, name: 'docs-outputs', conclusion: 'failure', status: 'completed',
    html_url: 'https://github.com/o/r/runs/11', app: { slug: 'github-actions' },
    output: { annotations_count: 0 } }
  const denied = { ...noJob, id: 12, html_url: 'https://github.com/o/r/actions/runs/1/job/9' }
  fake([
    ['/commits/', { total_count: 2, check_runs: [noJob, denied] }],
    ['/actions/jobs/9/logs', new Error('403')]
  ])
  const { headChecks } = await inspect({ repo: 'o/r', number: 1, base: 'b', head: 'h' }, new Map())
  assert.equal(headChecks.evidence.length, 2)
  assert.ok(headChecks.evidence.every(e => e.file === undefined))
})

test('current is true only for an open PR on the same pinned commits', async () => {
  const pull = { repo: 'o/r', number: 1, base: 'b', head: 'h' }
  fake([['/pulls/1', { state: 'open', head: { sha: 'h' }, base: { sha: 'b' } }]])
  assert.equal(await current(pull), true)
  fake([['/pulls/1', { state: 'closed', head: { sha: 'h' }, base: { sha: 'b' } }]])
  assert.equal(await current(pull), false)
  fake([['/pulls/1', { state: 'open', head: { sha: 'new' }, base: { sha: 'b' } }]])
  assert.equal(await current(pull), false)
  fake([['/pulls/1', { state: 'open', head: { sha: 'h' }, base: { sha: 'moved' } }]])
  assert.equal(await current(pull), false)
})
