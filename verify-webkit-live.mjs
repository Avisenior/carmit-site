// WebKit (מנוע Safari) מול האתר החי: האם הכרטיסיות fixed + זום-כניסה פעילים
import { webkit, devices } from 'playwright'

const browser = await webkit.launch()
const ctx = await browser.newContext({ ...devices['iPhone 13'] })
const pg = await ctx.newPage()
await pg.goto('https://avisx-director.com/CARMIT/', { waitUntil: 'networkidle', timeout: 90000 })
await new Promise((r) => setTimeout(r, 5000))
await pg.touchscreen.tap(195, 400)
await new Promise((r) => setTimeout(r, 1200))

const scrollToP = async (id, frac) => {
  await pg.evaluate(({ id, f }) => {
    const sec = document.querySelector(id)
    const r = sec.getBoundingClientRect()
    scrollTo(0, scrollY + r.top + (r.height - innerHeight) * f)
  }, { id, f: frac })
  await new Promise((r) => setTimeout(r, 500))
}
const read = (id) => pg.evaluate((id) => {
  const sec = document.querySelector(id)
  const inner = [...sec.children].find((c) => c.tagName === 'DIV' && !c.hasAttribute('aria-hidden'))
  return {
    pos: inner.style.position || getComputedStyle(inner).position,
    o: inner.style.opacity,
    t: (inner.style.transform || '').slice(0, 44),
    scrollH: inner.scrollHeight,
    clientH: inner.clientHeight,
    vh: innerHeight,
  }
}, id)

for (const [label, id, f] of [['about enter', '#about', 0.1], ['about hold', '#about', 0.4], ['services enter', '#services', 0.1], ['links hold', '#links', 0.4]]) {
  await scrollToP(id, f)
  console.log(label + ':', JSON.stringify(await read(id)))
}
await browser.close()
