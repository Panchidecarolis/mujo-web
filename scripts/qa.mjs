// QA visual: capturas por ruta y ancho, errores de consola, desbordes e imágenes rotas.
// Uso: node scripts/qa.mjs <baseURL> <outDir> [rutas separadas por coma] [anchos]
import { chromium } from 'playwright-core'
const [base, out, routesArg, widthsArg] = process.argv.slice(2)
const routes = (routesArg || 'inicio,colecciones,ritual-de-descanso,ritual-de-cuidado,funda-de-seda,smud-borrador-de-vello,esencia,contacto,preguntas-frecuentes').split(',')
const widths = (widthsArg || '390,1440').split(',').map(Number)
const browser = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const report = []
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: 1, hasTouch: w < 768, isMobile: w < 768 })
  for (const r of routes) {
    const page = await ctx.newPage()
    const errors = []
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    page.on('pageerror', (e) => errors.push(String(e)))
    page.on('requestfailed', (q) => errors.push('REQFAIL ' + q.url()))
    await page.goto(`${base}/#${r}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(1800)
    // recorrer la página para disparar animaciones
    const h = await page.evaluate(() => document.documentElement.scrollHeight)
    for (let y = 0; y < h; y += 500) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120) }
    await page.waitForTimeout(1400)
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(900)
    const info = await page.evaluate(() => {
      const over = document.documentElement.scrollWidth - window.innerWidth
      const broken = [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && i.src).map((i) => i.src)
      const wide = [...document.querySelectorAll('body *')].filter((e) => { const b = e.getBoundingClientRect(); return b.right > window.innerWidth + 2 && getComputedStyle(e).position !== 'fixed' }).slice(0, 5).map((e) => e.className && e.className.toString().slice(0, 40))
      return { over, broken, wide }
    })
    await page.screenshot({ path: `${out}/${r}-${w}.jpg`, fullPage: true, type: 'jpeg', quality: 60 })
    report.push({ r, w, ...info, errors: errors.slice(0, 5) })
    await page.close()
  }
  await ctx.close()
}
await browser.close()
console.log(JSON.stringify(report, null, 1))
