import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { guidePackage } from '../skills/zipse-app-design/scripts/guide-package.mjs'

const source = readFileSync(new URL('../skills/zipse-app-design/assets/preview.html', import.meta.url), 'utf8')
const pkg = guidePackage('Example')
const html = pkg.pages[0].bodyHtml
const [page, script] = html.split('<script>')

test('one independent App Builder home page without customer dependencies', () => {
  assert.equal(pkg.appName, 'Example Style Guide')
  assert.equal(pkg.pages.length, 1)
  assert.equal(pkg.pages[0].path, '/')
  assert.equal(pkg.appId, undefined)
  assert.equal(pkg.pages[0].pageId, undefined)
  assert.doesNotMatch(JSON.stringify(pkg), /localhost|127\.0\.0\.1|\b[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}\b/i)
  assert.doesNotMatch(page, /href="(?!#)|<script|<style|id="save-css"/)
  assert.throws(() => guidePackage('  '))
  assert.throws(() => guidePackage('Example', source.replace('<style id="skin">', '')))
})

test('the full-width guide keeps the switch beside the jump links under the banner', () => {
  const bar = page.match(/<div class="sk-sticky-nav">([\s\S]+?)<\/div><\/div>/)[1]
  assert.match(page, /<\/aside><\/section><div class="sk-sticky-nav">/)
  assert.ok(page.indexOf(bar) < page.indexOf('class="sk-kpis"'))
  const sections = Array.from(bar.matchAll(/href="#([^"]+)"/g), match => match[1])
  assert.deepEqual(sections, 'colour type icons metrics buttons forms checkboxes table cards alerts badges avatars progress loading skeletons charts tabs surfaces modal empty drawer'.split(' '))
  for (const id of sections) assert.equal(page.split(' id="' + id + '"').length, 2)
  assert.match(bar, /<\/nav><div class="sk-seg"[^]+data-theme-set="light"[^]+data-theme-set="dark"/)
  assert.equal((page.match(/data-theme-set=/g) || []).length, 2)
  assert.match(pkg.sharedStylesheetCss, /\.sk-sticky-nav\s*\{[^}]*position:\s*sticky/)
  assert.doesNotMatch(pkg.sharedStylesheetCss, /\.sk__inner\s*\{[^}]*max-width:\s*\d/)
})

test('the Rewst skin and interaction scripts survive packaging', () => {
  for (const value of ['#00bbb4', '#f9a100', '#504384', 'Poppins', 'Montserrat', 'IBM Plex Mono']) {
    assert.ok(pkg.sharedStylesheetCss.includes(value), value)
  }
  assert.ok(script.includes(source.split('<script>')[1].split('</script>')[0]))
  for (const hook of ['__ngPaintTokens','ng-drawer','zi-query','change-brand','data-theme-set']) assert.ok(html.includes(hook), hook)
  assert.match(script, /window\.lucide\.icons/)
  assert.doesNotMatch(script, /save-css/)
  assert.doesNotThrow(() => new Function(script.split('</script>')[0]))
})
