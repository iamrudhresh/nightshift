import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync, appendFileSync } from 'node:fs'
import { setTimeout as pause } from 'node:timers/promises'
import { AgentWorkflowRunner, OmegaRuntime, ToolRegistry, ProviderRegistry,
  defineWorkflow, inputStep, tool, toolStep, outputStep } from '@future-agi/omega-core'
import { discover, inspect, current, repoPath } from './github.mjs'
import { correlate, report } from './evidence.mjs'

if (existsSync('.env')) process.loadEnvFile()
const repo = process.env.TARGET_REPO || 'future-agi/omega'
repoPath(repo)
const dir = '.state/' + repo.replace('/', '--')
mkdirSync(dir, { recursive: true })
mkdirSync('runs', { recursive: true })
const file = dir + '/active.json'

function save(path, value) {
  writeFileSync(path + '.tmp', value)
  renameSync(path + '.tmp', path)
}

function log(event, detail) {
  const line = JSON.stringify({ at: new Date().toISOString(), repo, event, detail })
  appendFileSync('runs/collection.jsonl', line + '\n')
  console.log(line)
}

async function collect(batch) {
  const records = []
  const cache = new Map()
  for (const pull of batch.pulls) {
    const path = dir + '/' + batch.id + '-' + pull.number + '.json'
    if (!existsSync(path)) {
      const record = await inspect(pull, cache)
      save(path, JSON.stringify(record))
      log('inspected', { number: pull.number, sha: pull.head, checks: record.headChecks.checks })
    }
    records.push(JSON.parse(readFileSync(path, 'utf8')))
  }
  return records
}

async function review(batch) {
  const records = await collect(batch)
  const valid = []
  for (const record of records) {
    if (await current(record)) valid.push(record)
    else log('superseded', record.number)
  }
  const result = correlate(valid)
  save('runs/morning.md', report(result))
  save(dir + '/findings.json', JSON.stringify(result, null, 2))
  log('reported', { reviewed: valid.length, findings: result.findings.length })
  return { reviewed: valid.length }
}

async function cycle() {
  const batch = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8'))
    : { id: Date.now(), pulls: await discover(repo) }
  log(batch.checkpoint ? 'resume' : 'begin', batch.id)
  const persist = () => save(file, JSON.stringify(batch))
  persist()
  const tools = new ToolRegistry()
  const actions = {
    collect_checks: async () => ({ count: (await collect(batch)).length }),
    review_checks: () => review(batch)
  }
  for (const [name, execute] of Object.entries(actions)) {
    tools.register(tool({ name, description: name, inputSchema: {}, execute }))
  }
  const workflow = defineWorkflow({
    id: 'nightshift', name: 'Review GitHub checks',
    steps: [inputStep(), ...Object.keys(actions).map(name => toolStep(name, name, { arguments: {} })),
      outputStep('final', { inputFrom: 'nodes.review_checks.content' })]
  }).workflow
  const runtime = new OmegaRuntime({ tools, providers: new ProviderRegistry() })
  const runner = new AgentWorkflowRunner({ runtime, agents: [], onEvent(event) {
    if (event.kind !== 'workflow.checkpointed') return
    batch.checkpoint = event.checkpoint
    persist()
    log('checkpoint', { id: batch.id, step: event.checkpoint.superstep, phase: event.checkpoint.phase })
  } })
  const input = { input: { repo, id: batch.id } }
  const result = batch.checkpoint
    ? await runner.resume(workflow, input, { checkpoint: batch.checkpoint })
    : await runner.run(workflow, input)
  if (result.status !== 'succeeded') throw new Error('Omega workflow ended with ' + result.status)
  renameSync(file, dir + '/' + batch.id + '.json')
  log('complete', batch.id)
}

const watch = process.argv[2] === 'watch'
const until = Date.now() + Number(process.env.WATCH_HOURS || 6) * 3600000
while (true) {
  try {
    await cycle()
  } catch (error) {
    log('error', error.name)
    if (!watch) throw error
  }
  if (!watch || Date.now() >= until) break
  await pause(Math.min(900000, Math.max(0, until - Date.now())))
}
