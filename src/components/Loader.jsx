import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

// מסך טעינה ממותג: קו הגג של כרמית משרטט את עצמו בכתום,
// השם עולה אות-אות, מונה אחוזים עדין - ואז המסך נפתח כווילון כלפי מעלה.
export default function Loader() {
  // כניסה עם עוגן בכתובת (למשל חזרה מהמדריך ל-#links) - מדלגים על הלואדר לגמרי
  // וקופצים ישר לסקשן, בלי לעבור את כל המסע מחדש.
  const [gone, setGone] = useState(
    () => typeof window !== 'undefined' && window.location.hash.length > 1,
  )
  const ref = useRef(null)

  useEffect(() => {
    if (gone) return
    document.documentElement.style.overflow = 'hidden'

    const ctx = gsap.context(() => {
      // שרטוט קו הגג
      gsap.utils.toArray('.loader-path').forEach((p, i) => {
        const len = p.getTotalLength()
        gsap.fromTo(
          p,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', delay: 0.25 + i * 0.3 },
        )
      })
      // השם - אות אחר אות
      gsap.fromTo(
        '.loader-letter',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', stagger: 0.05, delay: 1.1 },
      )
      gsap.fromTo(
        '.loader-tag',
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: 'power2.out', delay: 1.7 },
      )
      // מונה אחוזים
      const counter = { n: 0 }
      gsap.to(counter, {
        n: 100,
        duration: 2.1,
        ease: 'power2.inOut',
        delay: 0.2,
        onUpdate: () => {
          const el = ref.current?.querySelector('.loader-pct')
          if (el) el.textContent = `${Math.round(counter.n)}%`
        },
      })
    }, ref)

    // יציאה: אחרי שהדף נטען + מינימום 2.4 שניות לאנימציה
    const t0 = Date.now()
    const exit = () => {
      const wait = Math.max(0, 2400 - (Date.now() - t0))
      setTimeout(() => {
        gsap.to(ref.current, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          onComplete: () => {
            document.documentElement.style.overflow = ''
            setGone(true)
          },
        })
      }, wait)
    }
    if (document.readyState === 'complete') exit()
    else window.addEventListener('load', exit, { once: true })

    return () => {
      ctx.revert()
      window.removeEventListener('load', exit)
      document.documentElement.style.overflow = ''
    }
  }, [gone])

  if (gone) return null

  const name = 'כרמית סקג׳יו'

  return (
    <div
      ref={ref}
      className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink"
      aria-label="האתר נטען"
      role="status"
    >
      {/* קו הגג - משורטט חי */}
      <svg viewBox="0 0 120 60" fill="none" className="h-20 w-32 md:h-24 md:w-40" aria-hidden="true">
        <path className="loader-path" d="M8 52 L58 14 L86 34" stroke="#E8813C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="loader-path" d="M64 26 L88 10 L114 28" stroke="#E8813C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path className="loader-path" d="M22 42 L22 30 L32 30 L32 35" stroke="#F5B98C" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>

      <div className="mt-5 flex gap-[2px] overflow-hidden text-3xl font-black text-white md:text-4xl" aria-hidden="true">
        {name.split('').map((ch, i) => (
          <span key={i} className="loader-letter inline-block whitespace-pre">
            {ch}
          </span>
        ))}
      </div>

      <p className="loader-tag mt-3 text-sm font-medium tracking-[0.3em] text-brand-light opacity-0">
        משנה מסלול · בונה עתיד
      </p>

      <span className="loader-pct absolute bottom-10 text-sm font-bold text-white/40">0%</span>
    </div>
  )
}
