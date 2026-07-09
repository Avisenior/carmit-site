import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// המספרים המסומנים ב-isPlaceholder ממתינים לנתונים האמיתיים של כרמית
const stats = [
  { value: 250, prefix: '', suffix: '+', label: 'משפחות שכבר ליוויתי', isPlaceholder: true },
  { value: 40, prefix: '₪', suffix: ' מיליון+', label: 'סך החיסכון שהושג ללקוחות', isPlaceholder: true },
  { value: 7, prefix: '', suffix: '', label: 'בנקים - מול כל המערכת הבנקאית', isPlaceholder: false },
  { value: 100, prefix: '', suffix: '%', label: 'עצמאית ובלתי תלויה - נאמנה רק לכם', isPlaceholder: false },
]

export default function TrustBar() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.stat-num').forEach((el) => {
        const target = Number(el.dataset.value)
        const obj = { n: 0 }
        gsap.to(obj, {
          n: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => {
            el.textContent = Math.round(obj.n).toLocaleString('he-IL')
          },
        })
      })
      gsap.fromTo(
        '.stat-card',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: ref.current, start: 'top 80%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="relative z-10 -mt-14 px-6">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-[2rem] border border-white/40 bg-white/70 p-6 shadow-pop backdrop-blur-xl md:grid-cols-4 md:p-10">
        {stats.map((s) => (
          <div key={s.label} className="stat-card text-center">
            <div className="text-3xl font-black text-brand md:text-4xl">
              {s.prefix}
              <span className="stat-num" data-value={s.value}>0</span>
              {s.suffix}
            </div>
            <p className="mt-2 text-sm font-medium leading-snug text-charcoal/70">{s.label}</p>
          </div>
        ))}
      </div>
      <p className="mx-auto mt-4 max-w-6xl text-center text-xs text-charcoal/50">
        יועצת משכנתאות מוסמכת
      </p>
    </section>
  )
}
