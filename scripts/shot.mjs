// Capturas de viewport en posiciones de scroll: node scripts/shot.mjs <url> <out-prefix> <width> <height> <y1,y2,...> [selectorParaHover]
import { chromium } from 'playwright-core'
const [url, out, w, h, ys, hover] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: +w < 768, isMobile: +w < 768 })
const errs = []; p.on('pageerror', e => errs.push(String(e))); p.on('console', m => m.type()==='error' && errs.push(m.text()))
await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(2600)
let i = 0
for (const y of ys.split(',')) {
  if (y.startsWith('#')) { await p.locator(y.slice(1)).first().scrollIntoViewIfNeeded(); await p.waitForTimeout(400); await p.evaluate(() => window.scrollBy(0, -80)) }
  else { for (let s = 0; s <= +y; s += 400) { await p.evaluate(s => window.scrollTo(0, s), Math.min(s, +y)); await p.waitForTimeout(60) } await p.evaluate(y => window.scrollTo(0, y), +y) }
  await p.waitForTimeout(1600)
  if (hover) { const el = p.locator(hover).first(); if (await el.count()) { await el.hover(); await p.waitForTimeout(1400) } }
  await p.screenshot({ path: `${out}_${i++}.jpg`, type: 'jpeg', quality: 70 })
}
console.log('errors', errs)
await b.close()
