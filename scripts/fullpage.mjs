// Captura de página completa + altura del documento: node scripts/fullpage.mjs <url> <out.jpg> <width> <height>
import { chromium } from 'playwright-core'
const [url, out, w, h] = process.argv.slice(2)
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await b.newPage({ viewport: { width: +w, height: +h }, hasTouch: +w < 768, isMobile: +w < 768 })
const errs = []; p.on('pageerror', e => errs.push(String(e)))
await p.goto(url, { waitUntil: 'load' }); await p.waitForTimeout(2500)
// recorre la página para disparar revelados y lazy-load
let H = await p.evaluate(() => document.documentElement.scrollHeight)
for (let y = 0; y < H; y += Math.round(+h * 0.6)) { await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(160); H = await p.evaluate(() => document.documentElement.scrollHeight) }
await p.waitForTimeout(800); await p.evaluate(() => window.scrollTo(0, 0)); await p.waitForTimeout(600)
H = await p.evaluate(() => document.documentElement.scrollHeight)
await p.screenshot({ path: out, fullPage: true, type: 'jpeg', quality: 60 })
console.log(JSON.stringify({ url, width: +w, height: H, screens: +(H / +h).toFixed(1), errors: errs }))
await b.close()
