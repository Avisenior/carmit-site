import { useEffect, useMemo, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoomVideo from './RoomVideo.jsx'
import useStickyFade from '../hooks/useStickyFade.js'
import { onAnyScroll } from '../lib/smoothScroll.js'

gsap.registerPlugin(ScrollTrigger)

// תומך בפריסה תחת תת-נתיב (למשל /CARMIT)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')
const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

// כל שיתופי הפעולה של כרמית — בנקים, ביטוח וגופי מימון (כל לוגו מופיע פעם אחת בלבד)
const banks = [
  { name: 'בנק הפועלים', logo: '/logos/hapoalim.png' },
  { name: 'בנק לאומי', logo: '/logos/leumi.png' },
  { name: 'מזרחי טפחות', logo: '/logos/mizrahi.png' },
  { name: 'בנק דיסקונט', logo: '/logos/discount.png' },
  { name: 'הבנק הבינלאומי', logo: '/logos/fibi.png' },
  { name: 'בנק ירושלים', logo: '/logos/jerusalem.png' },
  { name: 'מרכנתיל דיסקונט', logo: '/logos/mercantile.png' },
  { name: 'מימון ישיר', logo: '/logos/mimun_yashir.png' },
  { name: 'כלל ביטוח ופיננסים', logo: '/logos/clal.png' },
  { name: 'הראל ביטוח ופיננסים', logo: '/logos/harel.png' },
  { name: 'הפניקס משכנתאות', logo: '/logos/phoenix.png' },
  { name: 'איילון משכנתאות', logo: '/logos/ayalon.png' },
  { name: 'קוואליטי IBI', logo: '/logos/ibi.png' },
  { name: 'טריא', logo: '/logos/tarya.jpg' },
  { name: 'WeCheck', logo: '/logos/wecheck.svg' },
  { name: 'קרדיטו', logo: '/logos/credito.png' },
  { name: 'קרדיט 360', logo: '/logos/credit360.png' },
  { name: 'פמה משכנתאות', logo: '/logos/pama.png' },
  { name: 'אלבר משכנתאות', logo: '/logos/albar.svg' },
  { name: 'פריסבי מימון', logo: '/logos/freesbe.svg' },
]

// פריסת נתיבים: עמודות קבועות × שורות במרווח אחיד — אפס חפיפות מובטח
// (כל הלוגואים נסחפים באותו קצב, אז המרווחים נשמרים לנצח).
// אילו לוגואים באילו משבצות — מוגרל מחדש בכל טעינת דף.
const LANES_DESKTOP = [2, 16, 30, 44, 58, 72, 86]
const LANES_MOBILE = [4, 37, 70]
function buildScatter() {
  const lanes = IS_MOBILE ? LANES_MOBILE : LANES_DESKTOP
  const rows = IS_MOBILE ? 7 : 4
  // ערבוב פישר-ייטס של סדר הלוגואים
  const order = banks.map((_, i) => i)
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[order[i], order[j]] = [order[j], order[i]]
  }
  const slots = []
  let k = 0
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < lanes.length; c++) {
      slots.push({
        b: order[k % banks.length],
        left: lanes[c] + (Math.random() * 5 - 2.5),
        start: (r + (c % 2 ? 0.5 : 0)) * (100 / rows) + (Math.random() * 6 - 3),
        w: 132 + Math.round(Math.random() * 38),
        rot: +(Math.random() * 8 - 4).toFixed(1),
      })
      k++
    }
  }
  return slots
}

export default function Banks() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  // שיתופי פעולה — בלי אפקט הזום; נשאר בדהייה כפי שאושר
  useStickyFade(ref, innerRef, { mode: 'fade' })

  // בכל טעינת דף — שיבוץ אקראי של הלוגואים במשבצות (בלי חפיפות)
  const layout = useMemo(buildScatter, [])

  // תנועה בסגנון Wolverine: הלוגואים נסחפים למעלה תמידית,
  // גלילה למטה מאיצה אותם — גלילה למעלה הופכת את הכיוון
  useEffect(() => {
    const section = ref.current
    const cards = Array.from(section.querySelectorAll('.bank-float'))
    const pad = 220 // מרווח מעבר לקצוות לפני שהלוגו "מתגלגל" לצד השני
    const state = cards.map((el) => ({
      el,
      y: (parseFloat(el.dataset.start) / 100) * section.offsetHeight,
      rot: el.dataset.rot,
    }))

    let lastY = window.scrollY
    let target = 0
    let vel = 0
    let raf

    const onScroll = () => {
      target += window.scrollY - lastY
      target = Math.max(-600, Math.min(600, target))
      lastY = window.scrollY
    }

    const tick = () => {
      vel += (target - vel) * 0.1
      target *= 0.85
      const h = section.offsetHeight
      const range = h + pad * 2
      // במובייל הסחיפה מהירה יותר — שיעברו יותר לוגואים בזמן שהסקשן על המסך
      const drift = IS_MOBILE ? 2.6 : 1.2
      state.forEach((s) => {
        s.y -= drift + vel * 0.09
        if (s.y < -pad) s.y += range
        if (s.y > h + pad) s.y -= range
        s.el.style.transform = `translateY(${s.y}px) rotate(${s.rot}deg)`
      })
      raf = requestAnimationFrame(tick)
    }

    const off = onAnyScroll(onScroll)
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      off()
    }
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.banks-title',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="banks"
      ref={ref}
      className="relative min-h-[254vh] scroll-mt-28 md:min-h-[190vh]"
    >
      {/* פרק 2 במסע: מהלובי אל המטבח — מאחורי צעיף בהיר, הלוגואים צפים מעליו */}
      {/* בלי overflow-hidden על הסקשן (הורג sticky) — החיתוך עבר לשכבת הלוגואים */}
      <RoomVideo src="/videos/jB_kitchen.mp4" veil="rgba(247,245,242,0.82)" />
      {/* לוגואים דהויים שקועים בצבע הדף — צפים למעלה, מגיבים לגלילה (במובייל: פחות וקטן יותר) */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {layout.map((s, i) => (
          <div
            key={i}
            className="bank-float absolute top-0 will-change-transform"
            data-start={s.start}
            data-rot={s.rot}
            style={{ left: `${s.left}%`, width: IS_MOBILE ? Math.round(s.w * 0.68) : s.w, transform: `translateY(${(s.start / 100) * 800}px)` }}
          >
            <img
              src={BASE + banks[s.b].logo}
              alt=""
              loading="lazy"
              className="w-full object-contain opacity-60 grayscale-[0.25] transition-opacity duration-500 hover:opacity-95 hover:grayscale-0 md:opacity-40"
            />
          </div>
        ))}
      </div>

      {/* התוכן נצמד למרכז המסך ונמוג אחרי אמצע הסקשן (בדסקטופ) */}
      <div ref={innerRef} className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-6 py-24 text-center md:sticky md:top-0 md:py-0">
        <span className="banks-title text-sm font-bold uppercase tracking-widest text-brand">
          כוח הבחירה שלכם
        </span>
        <h2 className="banks-title mt-4 max-w-3xl text-3xl font-black leading-tight text-ink md:text-6xl">
          <span className="block translate-x-[10%]">
            עובדת עם <span className="text-brand">כולם.</span>
          </span>
          <span className="block -translate-x-[10%]">מחויבת רק לכם.</span>
        </h2>
        <p className="banks-title mt-6 max-w-xl text-lg leading-relaxed text-charcoal/70">
          גישה למגוון בנקים, חברות ביטוח וגופי מימון מאפשרת לי להתאים עבורכם
          את הפתרון הנכון ביותר — ללא מחויבות לגוף פיננסי אחד.
        </p>

        {/* במובייל אין רשת סטטית — רק הלוגואים הצפים מספרים את הסיפור */}
      </div>
    </section>
  )
}
