// אימות מלא: Hero 180vh (טקסט נעצר באמצע ונמוג לפני הסקשן הבא),
// ספירת סטטיסטיקות אחרי הלואדר, sticky-fade בכל הסקשנים, כפתור-טופ
import p from 'puppeteer-core'
const b = await p.launch({ executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', headless: 'new' })
const pg = await b.newPage()
await pg.setViewport({ width: 1440, height: 900 })
const errs = []
pg.on('pageerror', (e) => errs.push(e.message))
await pg.goto('http://localhost:5173', { waitUntil: 'domcontentloaded', timeout: 60000 })
await new Promise((r) => setTimeout(r, 2500))
await pg.evaluate(() => window.dispatchEvent(new Event('load')))
await new Promise((r) => setTimeout(r, 3000))

// הספירה אמורה להתחיל אחרי הלואדר (delay 3.6s) — בודקים באמצע ובסוף
const numsEarly = await pg.evaluate(() => [...document.querySelectorAll('.hero-stat-num')].map((e) => e.textContent))
await new Promise((r) => setTimeout(r, 3500))
const numsDone = await pg.evaluate(() => [...document.querySelectorAll('.hero-stat-num')].map((e) => e.textContent))

const heroCheck = async () => pg.evaluate(() => {
  const hc = document.querySelector('#hero .fixed')
  return { y: Math.round(scrollY), op: hc ? +(hc.style.opacity || 1) : null, vis: hc ? (hc.style.visibility || 'visible') : null }
})

const h0 = await heroCheck()
await pg.evaluate(() => scrollTo(0, innerHeight * 0.5)); await new Promise((r) => setTimeout(r, 400))
const hMid = await heroCheck() // באמצע — עדיין נראה (הנסיעה נעצרה, הדהייה רק מתחילה)
await pg.evaluate(() => scrollTo(0, innerHeight * 0.8)); await new Promise((r) => setTimeout(r, 400))
const hLate = await heroCheck() // לפני כניסת הסקשן הבא — כבר נעלם
const aboutTopAt08 = await pg.evaluate(() => Math.round(document.querySelector('#about').getBoundingClientRect().top))

// sticky-fade בסקשנים: בודקים את Links — התוכן צמוד למרכז באמצע הסקשן ונמוג בסופו
const secCheck = async (id, frac) => pg.evaluate(({ id, frac }) => {
  const sec = document.querySelector(id)
  const r0 = sec.getBoundingClientRect()
  scrollTo({ top: scrollY + r0.top + (r0.height - innerHeight) * frac, behavior: 'instant' })
  return null
}, { id, frac })
const readSec = async (id) => pg.evaluate((id) => {
  const sec = document.querySelector(id)
  const inner = sec.querySelector(':scope > div[class*="sticky"]')
  const r = inner.getBoundingClientRect()
  return { innerTop: Math.round(r.top), op: inner.style.opacity || '1', vis: inner.style.visibility || 'visible' }
}, id)

await secCheck('#links', 0.3); await new Promise((r) => setTimeout(r, 500))
const linksMid = await readSec('#links')
await secCheck('#links', 0.95); await new Promise((r) => setTimeout(r, 500))
const linksEnd = await readSec('#links')

const topBtn = await pg.evaluate(() => +getComputedStyle(document.querySelector('button[aria-label="חזרה לראש הדף"]')).opacity)

console.log('stat count early->done:', JSON.stringify(numsEarly), '->', JSON.stringify(numsDone))
console.log('HERO top:', JSON.stringify(h0), '| mid(0.5vh):', JSON.stringify(hMid), '| late(0.8vh):', JSON.stringify(hLate), '| #about top at 0.8vh:', aboutTopAt08)
console.log('LINKS mid:', JSON.stringify(linksMid), '| end:', JSON.stringify(linksEnd))
console.log('topBtn deep:', topBtn, '| JS errors:', errs.length ? errs.join(';') : 'none')

const counting = numsEarly.some((n, i) => n !== numsDone[i]) || numsEarly.every((n) => n === '0')
const pass = errs.length === 0 && counting && numsDone.join() === '250,40,7,100' &&
  h0.op === 1 && hMid.op > 0.7 && hLate.op < 0.05 &&
  linksMid.innerTop === 0 && +linksMid.op > 0.9 && +linksEnd.op < 0.4 && topBtn === 1
console.log(pass ? '=== PASS ===' : '=== FAIL ===')
await b.close()
