// אימות מובייל: sticky וידאו + סקראב, אפקט הצמדת-תוכן (כשהתוכן נכנס במסך),
// תפריט נסגר בגלילה, טופס-קשר כחלון, צילומים
import p from 'puppeteer-core'
const b = await p.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new' })
const pg = await b.newPage()
await pg.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true })
const errs = []
pg.on('pageerror', (e) => errs.push(e.message))
await pg.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 60000 })
await new Promise((r) => setTimeout(r, 2500))
await pg.evaluate(() => window.dispatchEvent(new Event('load')))
await new Promise((r) => setTimeout(r, 4000))
await pg.touchscreen.tap(195, 500)
await new Promise((r) => setTimeout(r, 1200))

// לכל סקשן: וידאו צמוד + סקראב + האם התוכן קיבל sticky (אפקט הסיפור)
for (const id of ['#about', '#banks', '#services', '#testimonials', '#links']) {
  await pg.evaluate((sel) => {
    const sec = document.querySelector(sel)
    const r = sec.getBoundingClientRect()
    scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * 0.5, behavior: 'instant' })
  }, id)
  await new Promise((r) => setTimeout(r, 800))
  const info = await pg.evaluate((sel) => {
    const sec = document.querySelector(sel)
    const v = sec.querySelector('video')
    const vr = v.getBoundingClientRect()
    const inner = [...sec.children].find((c) => c.tagName === 'DIV' && !c.hasAttribute('aria-hidden'))
    return {
      id: sel,
      vidStuck: Math.abs(Math.round(vr.top)) <= 1 && vr.bottom > 0,
      t: +v.currentTime.toFixed(2),
      contentSticky: inner ? (getComputedStyle(inner).position === 'fixed') : null,
      innerH: inner ? Math.round(inner.scrollHeight) : null,
    }
  }, id)
  console.log(JSON.stringify(info))
}

// טופס צור קשר — כפתור פותח חלון
await pg.evaluate(() => document.querySelector('#contact').scrollIntoView({ behavior: 'instant', block: 'center' }))
await new Promise((r) => setTimeout(r, 800))
const btn = await pg.$('#contact button')
const hasBtn = !!btn
if (btn) { await btn.tap(); await new Promise((r) => setTimeout(r, 700)) }
const modalOpen = await pg.evaluate(() => !!document.querySelector('.fixed.z-\\[140\\] form, [class*="z-[140]"] form'))
await pg.screenshot({ path: 'mob_contact.png' })
console.log('contact button:', hasBtn, '| modal opens:', modalOpen)

// תפריט — נפתח ונסגר בגלילה
await pg.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
await new Promise((r) => setTimeout(r, 400))
await pg.tap('button[aria-label="תפריט"]')
await new Promise((r) => setTimeout(r, 500))
const menuOpen1 = await pg.evaluate(() => !!document.querySelector('header .grid'))
await pg.evaluate(() => scrollTo({ top: 200, behavior: 'instant' }))
await new Promise((r) => setTimeout(r, 600))
const menuOpen2 = await pg.evaluate(() => !!document.querySelector('header .grid'))
console.log('menu opens:', menuOpen1, '| closes on scroll:', !menuOpen2)
console.log('JS errors:', errs.length ? errs.join(';') : 'none')
await pg.screenshot({ path: 'mob_hero2.png' })
await b.close()
