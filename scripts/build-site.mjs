// Turns the latest findings and run log into web/data.json for the static page.
import { readFileSync, writeFileSync } from 'node:fs'

const repo = process.env.TARGET_REPO || 'future-agi/omega'
const state = '.state/' + repo.replace('/', '--')
const { findings, coverage } = JSON.parse(readFileSync(state + '/findings.json', 'utf8'))
const events = readFileSync('runs/collection.jsonl', 'utf8').trim().split('\n').map(line => JSON.parse(line))
const shared = findings.filter(f => f.baseCheck && f.affected.length > 1)

writeFileSync('web/data.json', JSON.stringify({
  repo,
  first: events[0].at,
  last: events.at(-1).at,
  cycles: events.filter(e => e.event === 'complete').length,
  errors: events.filter(e => e.event === 'error').length,
  inspected: coverage.length,
  incomplete: coverage.filter(row => row.incomplete).length,
  unmatched: findings.length - shared.length,
  shared: shared.map(({ name, file, line, baseCheck, affected }) => ({
    name, file, line, baseCheck,
    affected: affected.map(({ number, check }) => ({ number, check }))
  }))
}, null, 1) + '\n')
