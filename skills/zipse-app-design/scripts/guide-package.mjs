// Convert the same interactive reference used for previews into App Builder input.
// No credentials, network calls, app IDs, or writes.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const template = new URL('../assets/preview.html', import.meta.url)
export function guidePackage(org, source = readFileSync(template, 'utf8')) {
  if (!org?.trim()) throw Error('Provide the confirmed organization name')
  function between(start, end) {
    const parts = source.split(start)
    if (parts.length !== 2 || !parts[1].includes(end)) throw Error('Invalid guide at ' + start)
    return parts[1].split(end)[0]
  }
  const css = ['original','skin','frame'].map(id => between('<style id="' + id + '">', '</style>')).join('\n')
  const fonts = '@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap");'
  const html = between('<body>', '<script type="text/plain" id="font-licenses">').trim()
  const scripts = Array.from(source.matchAll(/<script>([\s\S]*?)<\/script>/g), m => m[1])
  if (scripts.length !== 3 || !scripts[1].includes('@license lucide')) throw Error('Check the guide scripts')
  // The runtime owns styles and loads Lucide from External Libraries.
  const actions = scripts[2].replace(/document\.getElementById\('save-css'\)\.onclick=[\s\S]*?\n\};/, '')
    .replace('const library=lucide.icons;', "if (!window.lucide?.icons) { byID('count').textContent='Icon library unavailable. Check the app’s external libraries.'; return; } const library=window.lucide.icons;")
  const markup = html.replace(/<button id="save-css"[^>]*>[^<]*<\/button>/, '')
  if (markup.includes('id="save-css"') || actions.includes("'save-css'")) throw Error('Check offline export')
  const bodyHtml = markup + '\n<script>\n' + scripts[0] + '\n;\n' + actions + '\n</script>'
  return {
    appName: org.trim() + ' Style Guide',
    appDescription: 'Organization style guide and component library. Shared design reference for all apps.',
    sharedStylesheetCss: fonts + '\n' + css,
    pages: [{ title: 'Style Guide', path: '/', bodyHtml }]
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(guidePackage(process.argv[2])))
}
