const byId = id => document.getElementById(id)

function element(tag, text, className) {
  const node = document.createElement(tag)
  if (text !== undefined) node.textContent = text
  if (className) node.className = className
  return node
}

function link(text, href) {
  const node = element('a', text)
  if (href.startsWith('https://github.com/')) node.href = href
  return node
}

function stat(label, value) {
  const box = element('div')
  box.append(element('dt', label), element('dd', String(value)))
  return box
}

function finding({ name, file, line, baseCheck, affected }) {
  const item = element('li')
  item.append(element('strong', name), element('code', file + ':' + line))
  const links = element('p')
  links.append(link('Base branch also fails', baseCheck))
  for (const pull of affected) links.append(link('#' + pull.number, pull.check))
  item.append(links)
  return item
}

function render(data) {
  const minutes = Math.round((new Date(data.last) - new Date(data.first)) / 60000)
  byId('stats').replaceChildren(
    stat('Repository', data.repo),
    stat('Open PRs inspected', data.inspected),
    stat('Shared failures', data.shared.length),
    stat('Cycles completed', data.cycles),
    stat('Logged minutes', minutes),
    stat('Errors', data.errors))
  const items = data.shared.map(finding)
  byId('findings').replaceChildren(...(items.length ? items : [element('li', 'No shared failures in this run.')]))
  byId('caveat').textContent = data.unmatched + ' other failures had no confirmed base match, and ' +
    data.incomplete + ' PRs had incomplete check coverage. Last event: ' + new Date(data.last).toLocaleString() + '.'
}

try {
  const response = await fetch('data.json')
  if (!response.ok) throw new Error('HTTP ' + response.status)
  render(await response.json())
} catch (error) {
  byId('findings').replaceChildren(element('li', 'The report could not be loaded: ' + error.message))
}
