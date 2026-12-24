// Authoring only. Use the installed desktop browser and fonts, without contacting the site.
const { chromium } = require(process.env.PW26 || 'playwright')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')

async function render() {
  const browser = await chromium.launch({ channel: 'chrome', headless: false })
  try {
    const page = await browser.newPage({deviceScaleFactor: 2})
    fs.mkdirSync('build/lecture-figures', {recursive:true})
    const pages = JSON.parse(fs.readFileSync('src/edition-2/lecture.json', 'utf8'))
    for (const row of pages.filter(r => r.length === 6)) {
      const file = 'src/edition-2/figures/' + row[5] + '.svg'
      const [, w, h] = fs.readFileSync(file, 'utf8').match(/viewBox="0 0 (\d+) (\d+)"/)
      await page.setViewportSize({width:+w,height:+h})
      await page.goto(pathToFileURL(file).href)
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({path:'build/lecture-figures/'+row[5]+'.png'})
    }
  } finally { await browser.close() }
}
render().catch(err => {console.error(err); process.exitCode = 1})
