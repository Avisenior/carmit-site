// אימות מנוע הגלילה החדש: Lenis פעיל, seekable מלא, סקראב מתקדם, עוגנים דרך Lenis
import p from 'puppeteer-core'
const b = await p.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new' })

// --- דסקטופ ---
const pg = await b.newPage()
await pg.setViewport({ width: 1440, height: 900 })
const errs = []
pg.on('pageerror', (e) => errs.push(e.message))
await pg.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 60000 })
await new Promise((r) => setTimeout(r, 2500))
await pg.evaluate(() => window.dispatchEvent(new Event('load')))
await new Promise((r) => setTimeout(r, 4500))

const engine = await pg.evaluate(() => ({
  lenis: !!window.__lenis,
  lenisClass: document.documentElement.classList.contains('lenis'),
  cssSmooth: getComputedStyle(document.documentElement).scrollBehavior,
}))
console.log('ENGINE:', JSON.stringify(engine))

// seekable מלא לכל סרטוני הסקראב (pitfall 1)
const seek = await pg.evaluate(() => [...document.querySelectorAll('section video')].map((v) => ({
  src: (v.currentSrc || '').split('/').pop(),
  dur: +(v.duration || 0).toFixed(1),
  seekEnd: v.seekable && v.seekable.length ? +v.seekable.end(0).toFixed(1) : -1,
})))
console.log('SEEKABLE:', JSON.stringify(seek))

// גלגלת → Lenis מזיז את הדף בהדרגה (מוחלק)
await pg.mouse.move(720, 450)
for (let i = 0; i < 6; i++) { await pg.mouse.wheel({ deltaY: 600 }); await new Promise((r) => setTimeout(r, 80)) }
await new Promise((r) => setTimeout(r, 700))
const afterWheel = await pg.evaluate(() => Math.round(scrollY))
console.log('wheel scroll ->', afterWheel, afterWheel > 300 ? '(Lenis מגלגל ✓)' : '(בעיה!)')

// עוגן דרך Lenis — קליק על קישור בתפריט
await pg.evaluate(() => scrollTo(0, 0))
await new Promise((r) => setTimeout(r, 400))
await pg.evaluate(() => document.querySelector('a[href="#services"]').click())
await new Promise((r) => setTimeout(r, 1800))
const anchorY = await pg.evaluate(() => Math.round(scrollY))
const servicesTop = await pg.evaluate(() => Math.round(document.querySelector('#services').getBoundingClientRect().top + scrollY))
console.log('anchor #services -> y=' + anchorY, '| services offset=' + servicesTop, Math.abs(anchorY + 80 - servicesTop) < 200 ? '(עוגן ✓)' : '(בדוק עוגן)')

// סקראב מתקדם בדסקטופ
await pg.evaluate(() => { const r = document.querySelector('#about').getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * 0.5, behavior: 'instant' }) })
await new Promise((r) => setTimeout(r, 900))
const scrub = await pg.evaluate(() => +document.querySelector('#about video').currentTime.toFixed(2))
console.log('about scrub t=', scrub, scrub > 1 ? '✓' : 'בעיה')
console.log('JS errors:', errs.length ? errs.join(';') : 'none')
await pg.close()
await b.close()
