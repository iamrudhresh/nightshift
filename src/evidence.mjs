import { createHash } from 'node:crypto'

function fingerprint(item) {
  if (!item.file || !item.message || !item.app || !item.line) return null
  if (item.file === '.github' || item.message.length >= 500 || /exit code \d+\.?$/i.test(item.message)) return null
  const fields = [item.app, item.name, item.file, item.line, item.message]
  return createHash('sha256').update(JSON.stringify(fields)).digest('hex')
}

export function correlate(records) {
  const groups = new Map()
  const coverage = []
  for (const record of records) {
    const { number, headChecks, baseChecks, base, head, url } = record
    const known = new Map(baseChecks.evidence.map(item => [fingerprint(item), item]))
    coverage.push({ number, url, head, base, checks: headChecks.checks,
      failedAnnotationsOrJobs: headChecks.evidence.length,
      incomplete: !headChecks.checks || !baseChecks.checks || headChecks.pending ||
        baseChecks.pending || headChecks.truncated || baseChecks.truncated })
    for (const item of headChecks.evidence) {
      const hash = fingerprint(item)
      const match = hash && known.get(hash)
      const id = match ? base + hash : [head, number, item.check, hash].join('/')
      if (!groups.has(id)) groups.set(id, {
        base, file: item.file, line: item.line, name: item.name,
        baseCheck: match?.check ?? null, affected: []
      })
      const group = groups.get(id)
      if (!group.affected.some(p => p.number === number)) {
        group.affected.push({ number, head, url, check: item.check })
      }
    }
  }
  const findings = Array.from(groups.values())
  return { coverage, findings: findings.sort((a, b) => b.affected.length - a.affected.length) }
}

function plain(value) {
  return String(value).replaceAll(/[^a-zA-Z0-9 ./_:-]/g, ' ').slice(0, 150)
}

export function report(data) {
  const shared = data.findings.filter(f => f.baseCheck && f.affected.length > 1)
  const lines = ['# Morning review', '',
    data.coverage.length + ' PRs inspected. ' + shared.length + ' shared failure candidates.',
    'Identical annotations suggest a common cause. Reproduce before making changes.', '',
    '## Investigate first', '']
  for (const f of data.findings) {
    const reason = f.baseCheck ? '[Also on base](' + f.baseCheck + ')' : 'No confirmed base match'
    lines.push('- ' + reason + ' · ' + plain(f.name) + ' · ' + plain(f.file ?? 'no annotation') + (f.line ? ':' + f.line : '') +
      ' ' + f.affected.map(p => '[#' + p.number + '](' + p.check + ')').join(', '))
  }
  lines.push('', '## Coverage', '', 'Only GitHub check runs on the pinned commits are included.', '')
  for (const row of data.coverage) {
    lines.push('- [#' + row.number + '](' + row.url + ') ' + row.head.slice(0, 8) +
      ' · ' + row.checks + ' checks' + (row.incomplete ? ' · incomplete' : ''))
  }
  return lines.join('\n') + '\n'
}
