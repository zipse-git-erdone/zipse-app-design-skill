// Convert the same interactive reference used for previews into App Builder input.
// No credentials, network calls, app IDs, or writes.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const template = new URL('../assets/preview.html', import.meta.url)
const guideName = 'App Style Guide'

export function guidePackage({ source = readFileSync(template, 'utf8') } = {}) {
  function between(start, end) {
    const parts = source.split(start)
    if (parts.length !== 2 || !parts[1].includes(end)) throw Error('Invalid guide at ' + start)
    return parts[1].split(end)[0]
  }
  const css = ['original','skin','frame'].map(id => between('<style id="' + id + '">', '</style>')).join('\n')
  const iconLicense = readFileSync(new URL('../assets/LUCIDE-LICENSE.txt', import.meta.url), 'utf8')
  const fonts = '@import url("https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Montserrat:wght@400;500;600;700;800&family=Poppins:wght@600;700;800&display=swap");'
  const html = between('<body>', '<script type="text/plain" id="font-licenses">').trim()
  const scripts = Array.from(source.matchAll(/<script>([\s\S]*?)<\/script>/g), m => m[1])
  if (scripts.length !== 2 || !html.includes('id="kpi-icons"')) throw Error('Check the guide scripts and KPI icon examples')
  // The offline CSS download depends on style elements absent from the hosted guide.
  const actions = scripts[1].replace(/document\.getElementById\('save-css'\)\.onclick=[\s\S]*?\n\};/, '')
  const markup = html.replace(/<button id="save-css"[^>]*>[^<]*<\/button>/, '')
  if (markup.includes('id="save-css"') || actions.includes("'save-css'")) throw Error('Check offline export')
  // The editor can start the page script before it mounts the final controls.
  const bodyHtml = markup + `
<script>
;(function startGuide(){
  const ready = () => document.getElementById('copy-request') && document.getElementById('ng-drawer-open');
  if (ready()) return initialize();
  const observer = new MutationObserver(() => {
    if (!ready()) return;
    observer.disconnect();
    initialize();
  });
  observer.observe(document.body, { childList:true, subtree:true });
  function initialize(){
${scripts[0]}
;
${actions}
  }
})();
</script>`
  return {
    appName: guideName,
    appDescription: 'Organization style guide and component library. Shared design reference for all apps.',
    sharedStylesheetCss: fonts + '\n' + css + '\n/* Lucide 0.562.0\n' + iconLicense + '*/',
    pages: [{ title: guideName, path: '/', bodyHtml }]
  }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.stdout.write(JSON.stringify(guidePackage()))
}
