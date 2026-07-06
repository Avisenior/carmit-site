import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// מנוע הגלילה של המדריך (BERRY CRUNCH / pitfalls.md):
// Lenis מחליק את גלגלת העכבר (מגע נשאר native — smoothTouch כבוי כברירת מחדל),
// מונע דרך ה-ticker של GSAP כדי שהסקראב וה-ScrollTrigger מסונכרנים לפריים.
const lenis = new Lenis({ lerp: 0.075, smoothWheel: true })
lenis.on('scroll', ScrollTrigger.update)
gsap.ticker.add((time) => {
  lenis.raf(time * 1000)
})
gsap.ticker.lagSmoothing(0)

if (typeof window !== 'undefined') window.__lenis = lenis

// עוגנים (#about וכו') דרך Lenis — ה-CSS smooth הוסר כי הוא מתנגש איתו.
// האצלה גלובלית אחת מכסה את התפריט, הפוטר, האינדיקטור וכל כפתור עוגן.
// חשוב: במערכת הכרטיסיות התוכן מלא רק בתוך אזור ההחזקה של הסקשן —
// לכן נוחתים ב-18% מהתקדמות הסקשן (הכרטיסיה נעולה במרכז), לא בראשו.
if (typeof document !== 'undefined') {
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const hash = a.getAttribute('href')
    if (!hash || hash === '#') return
    const el = document.querySelector(hash)
    if (!el) return
    e.preventDefault()
    if (hash === '#main' || hash === '#top' || hash === '#hero') {
      lenis.scrollTo(0, { duration: 1.2 })
      return
    }
    const top = el.getBoundingClientRect().top + window.scrollY
    const travel = Math.max(0, el.offsetHeight - window.innerHeight)
    lenis.scrollTo(top + travel * 0.25, { duration: 1.3 })
  })
}

// מנוי גלילה כפול — window וגם Lenis (pitfall 4: אחד לבד מפספס עדכונים).
// מחזיר פונקציית ניקוי.
export function onAnyScroll(cb) {
  window.addEventListener('scroll', cb, { passive: true })
  lenis.on('scroll', cb)
  return () => {
    window.removeEventListener('scroll', cb)
    lenis.off('scroll', cb)
  }
}

// גלילה יזומה (עוגנים / חזרה-למעלה) — דרך Lenis כשהוא פעיל
export function scrollToTarget(target, opts = {}) {
  lenis.scrollTo(target, { duration: 1.2, ...opts })
}

export { lenis }
