import test from 'node:test'
import assert from 'node:assert/strict'
import { correlate, report } from '../src/evidence.mjs'

const item = (over = {}) => ({
  app: 'github-actions', name: 'lint', check: 'https://example.test/check/1',
  file: 'src/a.js', line: 3, message: 'unexpected token', ...over
})
const checks = (evidence, over = {}) => ({ evidence, checks: 5, pending: false, truncated: false, ...over })
const record = (number, head, headEvidence, baseEvidence = [], over = {}) => ({
  number, head, base: 'base1111', url: 'https://example.test/pull/' + number,
  headChecks: checks(headEvidence), baseChecks: checks(baseEvidence), ...over
})

test('groups PRs whose failure also exists on the base commit', () => {
  const base = item({ check: 'https://example.test/base' })
  const result = correlate([
    record(1, 'aaaaaaaa11', [item({ check: 'https://example.test/1' })], [base]),
    record(2, 'bbbbbbbb22', [item({ check: 'https://example.test/2' })], [base])
  ])
  assert.equal(result.findings.length, 1)
  assert.equal(result.findings[0].affected.length, 2)
  assert.equal(result.findings[0].baseCheck, 'https://example.test/base')
})

test('failures absent from the base stay per-PR with no base match', () => {
  const result = correlate([
    record(1, 'aaaaaaaa11', [item()]),
    record(2, 'bbbbbbbb22', [item()])
  ])
  assert.equal(result.findings.length, 2)
  assert.ok(result.findings.every(f => f.baseCheck === null && f.affected.length === 1))
})

test('generic exits and unannotated failures never match the base', () => {
  const generic = item({ message: 'Process completed with exit code 1.' })
  const bare = item({ file: undefined, line: undefined, message: undefined })
  const long = item({ message: 'x'.repeat(500) })
  const dotGithub = item({ file: '.github' })
  for (const evidence of [generic, bare, long, dotGithub]) {
    const result = correlate([record(1, 'aaaaaaaa11', [evidence], [evidence])])
    assert.equal(result.findings[0].baseCheck, null)
  }
})

test('flags coverage as incomplete when checks are missing, pending or truncated', () => {
  const cases = [
    record(1, 'aaaaaaaa11', [], [], { headChecks: checks([], { checks: 0 }) }),
    record(2, 'bbbbbbbb22', [], [], { baseChecks: checks([], { checks: 0 }) }),
    record(3, 'cccccccc33', [], [], { headChecks: checks([], { pending: true }) }),
    record(4, 'dddddddd44', [], [], { baseChecks: checks([], { pending: true }) }),
    record(5, 'eeeeeeee55', [], [], { headChecks: checks([], { truncated: true }) }),
    record(6, 'ffffffff66', [], [], { baseChecks: checks([], { truncated: true }) })
  ]
  assert.ok(correlate(cases).coverage.every(row => row.incomplete))
  assert.equal(correlate([record(7, 'abababab77', [])]).coverage[0].incomplete, false)
})

test('does not list the same PR twice in one group', () => {
  const base = item({ check: 'https://example.test/base' })
  const twice = record(1, 'aaaaaaaa11', [item(), item()], [base])
  assert.equal(correlate([twice]).findings[0].affected.length, 1)
})

test('orders findings by number of affected PRs', () => {
  const shared = item({ message: 'shared failure' })
  const solo = item({ message: 'solo failure' })
  const result = correlate([
    record(1, 'aaaaaaaa11', [solo, shared], [solo, shared]),
    record(2, 'bbbbbbbb22', [shared], [shared])
  ])
  assert.equal(result.findings[0].affected.length, 2)
})

test('report lists shared candidates, strips markup and marks incomplete coverage', () => {
  const base = item({ check: 'https://example.test/base', name: 'lint <script>' })
  const text = report(correlate([
    record(1, 'aaaaaaaa11', [{ ...base, check: 'https://example.test/1' }], [base]),
    record(2, 'bbbbbbbb22', [{ ...base, check: 'https://example.test/2' }], [base],
      { headChecks: checks([{ ...base, check: 'https://example.test/2' }], { truncated: true }) }),
    record(3, 'cccccccc33', [item({ file: undefined, line: undefined, message: undefined })])
  ]))
  assert.match(text, /^# Morning review/)
  assert.match(text, /3 PRs inspected\. 1 shared failure candidates\./)
  assert.match(text, /\[Also on base\]\(https:\/\/example\.test\/base\)/)
  assert.match(text, /No confirmed base match · lint · no annotation/)
  assert.doesNotMatch(text, /<script>/)
  assert.match(text, /aaaaaaaa · 5 checks\n/)
  assert.match(text, /bbbbbbbb · 5 checks · incomplete/)
})
