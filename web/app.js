const byId = id => document.getElementById(id)

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (className) node.className = className
  return node
}

function mark(href, label, className) {
  const node = element('a', '', 'mark ' + className)
  if (href.startsWith('https://github.com/')) node.href = href
  node.setAttribute('aria-label', label)
  node.title = label
  return node
}

function headerRow(pulls) {
  const row = element('tr')
  row.append(element('th', 'Failing line'), element('th', 'Base', 'base'))
  for (const cell of row.children) cell.scope = 'col'
  for (const number of pulls) {
    const cell = element('th', '#' + number)
    cell.scope = 'col'
    cell.dataset.pull = number
    row.append(cell)
  }
  return row
}

function findingRow(finding, pulls) {
  const { name, file, line, baseCheck, affected } = finding
  const row = element('tr')
  row.dataset.pulls = affected.map(p => p.number).join(' ')
  const where = element('th', '', 'where')
  where.scope = 'row'
  where.title = file + ':' + line
  const slash = file.lastIndexOf('/')
  where.append(element('span', file.slice(slash + 1) + ':' + line, 'file'),
    element('span', file.slice(0, slash), 'folder'))
  const base = element('td', '', 'base')
  base.append(mark(baseCheck, name + ' fails on the base branch', 'on-base'))
  row.append(where, base)
  for (const number of pulls) {
    const cell = element('td')
    cell.dataset.pull = number
    const hit = affected.find(p => p.number === number)
    if (hit) cell.append(mark(hit.check, name + ' fails on pull request ' + number, 'on-pull'))
    row.append(cell)
  }
  return row
}

function drawBoard(shared, pulls) {
  const columns = pulls.length + 2
  const head = element('thead')
  head.append(headerRow(pulls))
  const groups = [...new Set(shared.map(f => f.name))].map(name => {
    const body = element('tbody')
    const title = element('th', name, 'check')
    title.colSpan = columns
    const row = element('tr', undefined, 'check-row')
    row.append(title)
    body.append(row, ...shared.filter(f => f.name === name).map(f => findingRow(f, pulls)))
    return body
  })
  byId('board').replaceChildren(head, ...groups)
}

function select(number) {
  for (const button of byId('filter').children) {
    button.setAttribute('aria-pressed', String(button.value === number))
  }
  for (const row of document.querySelectorAll('tr[data-pulls]')) {
    row.hidden = number !== '' && !row.dataset.pulls.split(' ').includes(number)
  }
  for (const body of byId('board').tBodies) {
    body.hidden = [...body.querySelectorAll('tr[data-pulls]')].every(row => row.hidden)
  }
  for (const cell of document.querySelectorAll('[data-pull]')) {
    cell.classList.toggle('picked', cell.dataset.pull === number)
  }
}

function drawFilter(pulls) {
  const buttons = ['', ...pulls.map(String)].map(value => {
    const button = element('button', value ? '#' + value : 'All')
    button.type = 'button'
    button.value = value
    button.addEventListener('click', () => select(value))
    return button
  })
  byId('filter').replaceChildren(...buttons)
}

function fact(label, value) {
  const box = element('div')
  box.append(element('dt', label), element('dd', value))
  return box
}

function render(data) {
  const pulls = [...new Set(data.shared.flatMap(f => f.affected.map(p => p.number)))].sort((a, b) => a - b)
  const when = new Date(data.last).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  byId('headline').textContent = pulls.length
    ? pulls.length + ' of ' + data.inspected + ' open pull requests are failing on lines their base branch also fails.'
    : 'No open pull request shares a failure with its base branch.'
  byId('summary').textContent = data.shared.length + ' shared failing lines in ' + data.repo +
    ', last checked ' + when + '.'
  drawFilter(pulls)
  drawBoard(data.shared, pulls)
  select('')
  const minutes = Math.round((new Date(data.last) - new Date(data.first)) / 60000)
  byId('run').replaceChildren(
    fact('Time covered by the log', minutes + ' minutes'),
    fact('Cycles completed', String(data.cycles)),
    fact('Pull requests sampled', String(data.inspected)),
    fact('Errors', String(data.errors)))
  byId('caveat').textContent = data.unmatched + ' other failures had no match on the base branch, and ' +
    data.incomplete + ' of ' + data.inspected + ' pull requests had incomplete check results.'
}

try {
  const response = await fetch('data.json')
  if (!response.ok) throw new Error('HTTP ' + response.status)
  render(await response.json())
} catch (error) {
  byId('headline').textContent = 'The review could not be loaded.'
  byId('summary').textContent = 'Reload the page to try again. (' + error.message + ')'
}
