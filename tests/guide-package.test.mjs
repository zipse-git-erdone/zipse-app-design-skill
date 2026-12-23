import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { guidePackage } from '../skills/zipse-app-design/scripts/guide-package.mjs'

const source = readFileSync(new URL('../skills/zipse-app-design/assets/preview.html', import.meta.url), 'utf8')
const pkg = guidePackage()
const html = pkg.pages[0].bodyHtml
const [page, script] = html.split('<script>')

test('one independent App Builder home page without customer dependencies', () => {
  assert.equal(pkg.appName, 'App Style Guide')
  assert.equal(pkg.pages[0].title, pkg.appName)
  assert.equal(pkg.pages.length, 1)
  assert.equal(pkg.pages[0].path, '/')
  assert.equal(pkg.appId, undefined)
  assert.equal(pkg.pages[0].pageId, undefined)
  assert.doesNotMatch(JSON.stringify(pkg), /localhost|127\.0\.0\.1|\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/i)
  assert.doesNotMatch(page, /href="(?!#|https:\/\/lucide\.dev\/icons\/")|<script|<style|id="save-css"/)
  assert.throws(() => guidePackage({ source: source.replace('<style id="skin">', '') }))
})

test('the guide has a stable name and starts with the Rewst identity', () => {
  assert.match(source, /<title>App Style Guide<\/title>/)
  assert.match(page, /<h1>App <em>Style Guide<\/em><\/h1>/)
  assert.match(page, /Rewst \/ Design system/)
  assert.match(page, /aria-current="page">App Style Guide</)
  const skin = source.split('<style id="skin">')[1].split('</style>')[0]
  assert.ok(pkg.sharedStylesheetCss.includes(skin))
  for (const role of ['primary:#00bbb4', 'secondary:#f9a100', 'tertiary:#504384']) {
    assert.ok(skin.includes('--app-color-' + role + ';'), role)
  }
  assert.ok(skin.includes('--sk-font-heading:"Poppins"'))
  assert.ok(skin.includes('--sk-font:"Montserrat"'))
})

test('the full-width guide keeps the switch beside the jump links under the banner', () => {
  const bar = page.match(/<div class="sk-sticky-nav">([\s\S]+?)<\/div>/)[1]
  assert.match(page, /<\/aside><\/section><div class="sk-sticky-nav">/)
  assert.ok(page.indexOf(bar) < page.indexOf('class="sk-kpis"'))
  const sections = Array.from(bar.matchAll(/href="#([^"]+)"/g), match => match[1])
  assert.deepEqual(sections, 'colour type icons metrics buttons forms checkboxes table cards alerts badges avatars progress loading skeletons charts tabs surfaces modal empty drawer'.split(' '))
  for (const id of sections) assert.equal(page.split(' id="' + id + '"').length, 2)
  assert.equal((bar.match(/<button\b/g) || []).length, 2)
  assert.match(bar, /<\/nav><div class="sk-theme-picker" role="group" aria-label="Color mode">/)
  assert.match(bar, /data-theme-set="light" aria-label="Light mode" title="Light mode" aria-pressed="true"><svg[^]+?<circle[^]+?<\/svg><\/button>/)
  assert.match(bar, /data-theme-set="dark" aria-label="Dark mode" title="Dark mode" aria-pressed="false"><svg[^]+?<\/svg><\/button>/)
  assert.doesNotMatch(bar, />(Light|Dark)<|sk-theme-toggle/)
  assert.ok(script.includes('setTheme(button.dataset.themeSet)'))
  assert.ok(script.includes("button.setAttribute('aria-pressed', String(button.dataset.themeSet === mode))"))
  assert.match(pkg.sharedStylesheetCss, /\.sk-theme-picker > button\[aria-pressed="true"\]/)
  assert.match(pkg.sharedStylesheetCss, /\.sk-sticky-nav\s*\{[^}]*position:\s*sticky/)
  assert.doesNotMatch(pkg.sharedStylesheetCss, /\.sk__inner\s*\{[^}]*max-width:\s*\d/)
})

test('the Rewst skin and interaction scripts survive packaging', () => {
  for (const value of ['#00bbb4', '#f9a100', '#504384', 'Poppins', 'Montserrat', 'IBM Plex Mono']) {
    assert.ok(pkg.sharedStylesheetCss.includes(value), value)
  }
  assert.ok(script.includes(source.split('<script>')[1].split('</script>')[0]))
  for (const hook of ['__ngPaintTokens','ng-drawer','kpi-icons','change-brand','data-guide-theme']) assert.ok(html.includes(hook), hook)
  const icons = page.split('id="icons"')[1].split('</section>')[0]
  const kpis = page.split('id="icons"')[0]
  const symbols = markup => Array.from(markup.matchAll(/class="kpi (k-\w+)"><div class="ic">(<svg.*?<\/svg>)/g), m => m.slice(1))
  assert.equal(symbols(icons).length, 4)
  assert.deepEqual(symbols(icons), symbols(kpis))
  assert.match(icons, /href="https:\/\/lucide\.dev\/icons\/"/)
  assert.doesNotMatch(html, /zi-catalog|zi-query|DecompressionStream|Browse all Lucide/)
  assert.ok(pkg.sharedStylesheetCss.includes('Lucide Contributors'))
  assert.doesNotMatch(script, /\blucide\.(icons|createElement)/)
  assert.doesNotMatch(script, /save-css/)
  assert.doesNotThrow(() => new Function(script.split('</script>')[0]))
})

test('Change brand uses the same supported dialog pattern in preview and App Builder', () => {
  assert.doesNotMatch(page, /<dialog\b/)
  assert.ok(page.includes('id="brand-layer" role="dialog" aria-modal="true" aria-hidden="true"'))
  assert.ok(pkg.sharedStylesheetCss.includes('.app-dialog-layer[aria-hidden="true"]'))
  assert.ok(pkg.sharedStylesheetCss.includes('#change-brand label{display:block;color:var(--ink)'))
  assert.ok(script.includes('panel.open(brandButton)'))
  assert.ok(script.includes("event.key === 'Escape'"))
  assert.doesNotMatch(script, /\.showModal\(/)
})

test('Charts uses two editable App Builder options with working data and no preview renderer', () => {
  const charts = page.split('id="charts">')[1].split('</section>')[0]
  const options = Array.from(charts.matchAll(/data-echarts-option='([^']+)'/g), m => JSON.parse(m[1]))
  assert.equal(options.length, 2)
  const [combo, donut] = options
  assert.deepEqual(combo.series.map(s => s.type), ['bar', 'line'])
  assert.ok(combo.series.every(s => s.data.length === combo.xAxis.data.length))
  assert.equal(combo.tooltip.trigger, 'axis')
  assert.equal(donut.series[0].type, 'pie')
  assert.ok(donut.series[0].radius.length === 2)
  assert.equal(donut.tooltip.trigger, 'item')
  assert.equal(donut.series[0].data.reduce((sum, item) => sum + item.value, 0).toLocaleString('en-US'), donut.title.text)
  assert.ok(options.every(o => o.legend && o.aria.enabled))
  assert.doesNotMatch(charts, /<svg|<canvas|sk-donut|Plain SVG/)
  assert.doesNotMatch(html, /echarts\.init\(|echarts\.min\.js|preview-charts/)
  assert.match(script, /legendselectchanged/)
  assert.match(script, /chart.on\('finished'/)
  assert.deepEqual(donut.color, combo.color)
  assert.equal(combo.color[1], '#f9a100')
  assert.ok(pkg.sharedStylesheetCss.includes('--sk-chart-line:var(--app-color-secondary)'))
  assert.match(source, /echarts\.min\.js/)
})
