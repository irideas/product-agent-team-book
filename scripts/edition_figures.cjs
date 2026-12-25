// Authoring only. Use the installed desktop browser and fonts, without contacting the site.
const { chromium } = require(process.env.PW26 || 'playwright')
const fs = require('node:fs')
const { pathToFileURL } = require('node:url')

async function render() {
  const name = process.argv[2]
  if (!/^[a-zA-Z0-9_-]+$/.test(name || '')) throw Error('Expected an illustration name')
  const file = 'src/edition-2/figures/' + name + '.svg'
  const [, w, h] = fs.readFileSync(file, 'utf8').match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/)
  const browser = await chromium.launch({ channel: 'chrome', headless: false })
  try {
    const page = await browser.newPage({deviceScaleFactor: 2})
    await page.setViewportSize({width:Math.ceil(+w),height:Math.ceil(+h)})
    await page.goto(pathToFileURL(file).href)
    await page.evaluate(() => document.fonts.ready)
    process.stdout.write(await page.screenshot({type:'png'}))
  } finally { await browser.close() }
}
render().catch(err => {console.error(err); process.exitCode = 1})
