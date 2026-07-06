import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoomVideo from './RoomVideo.jsx'
import useStickyFade from '../hooks/useStickyFade.js'

gsap.registerPlugin(ScrollTrigger)

// המלצות placeholder — להחליף ב-3 המלצות אמיתיות של לקוחות
const testimonials = [
  {
    quote:
      'כרמית חסכה לנו אלפי שקלים בשנה על המחזור. ליווי מקצועי, סבלני וזמין בכל שעה. ממליצים בחום!',
    name: 'משפחת כהן',
    role: 'מחזור משכנתא · ראשון לציון',
  },
  {
    quote:
      'קנינו דירה ראשונה ולא הבנו כלום במשכנתאות. כרמית הסבירה הכל בגובה העיניים והשיגה לנו ריבית שהבנק לא הסכים לתת לנו לבד.',
    name: 'דנה ויואב',
    role: 'משכנתא ראשונה · חולון',
  },
  {
    quote:
      'איחדנו הלוואות דרך כרמית וההחזר החודשי ירד משמעותית. סוף סוף נושמים. תודה על הכל!',
    name: 'משפחת לוי',
    role: 'איחוד הלוואות · נס ציונה',
  },
  {
    quote:
      'ליוותה אותנו ברכישת דירה להשקעה, בנתה תמהיל חכם והכל התנהל חלק ובשקיפות מלאה. שווה כל שקל.',
    name: 'אבי ומיכל',
    role: 'דירה להשקעה · רחובות',
  },
  {
    quote:
      'חששנו שלא נקבל אישור בכלל — כרמית נלחמה עלינו מול הבנקים והשיגה לנו משכנתא בתנאים מעולים.',
    name: 'משפחת פרץ',
    role: 'רכישת דירה · לוד',
  },
]

const GAP = 24
const AUTO_MS = 3000
const len = testimonials.length
// שלושה עותקים — לגלילה אינסופית
const items = [...testimonials, ...testimonials, ...testimonials]

function QuoteIcon() {
  return (
    <svg viewBox="0 0 32 24" className="h-7 w-9 fill-brand" aria-hidden="true">
      <path d="M0 24V14.4C0 6.4 4.8 1.2 12.4 0l1.4 3.6c-4.2 1.2-6.6 3.8-6.9 7.4H13V24H0zm19 0V14.4C19 6.4 23.8 1.2 31.4 0l1.4 3.6c-4.2 1.2-6.6 3.8-6.9 7.4H32V24H19z" transform="scale(0.9)" />
    </svg>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  useStickyFade(ref, innerRef)
  const trackRef = useRef(null)
  const cardRef = useRef(null)
  const [idx, setIdx] = useState(len)
  const [anim, setAnim] = useState(true)
  const hover = useRef(false)

  // קידום אוטומטי כל 3 שניות, עצירה בריחוף
  useEffect(() => {
    const t = setInterval(() => {
      if (!hover.current) setIdx((i) => i + 1)
    }, AUTO_MS)
    return () => clearInterval(t)
  }, [])

  // גלילה אינסופית — קפיצה שקטה חזרה לעותק האמצעי בקצוות
  const onTransitionEnd = () => {
    if (idx >= 2 * len) {
      setAnim(false)
      setIdx(idx - len)
    } else if (idx < len) {
      setAnim(false)
      setIdx(idx + len)
    }
  }
  useEffect(() => {
    if (!anim) requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true)))
  }, [anim])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.tst-fade',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  const step = () => (cardRef.current ? cardRef.current.offsetWidth + GAP : 450)

  return (
    <section id="testimonials" ref={ref} className="relative min-h-[276vh] scroll-mt-28 md:min-h-[220vh]">
      {/* פרק 4 במסע: מהסלון אל סוויטת ההורים */}
      {/* שים לב: בלי overflow-hidden על הסקשן — זה הורג sticky של הצאצאים */}
      <RoomVideo src="/videos/jD_bedroom.mp4" veil="rgba(26,26,28,0.5)" />
      <div ref={innerRef} className="relative z-10 flex min-h-screen w-full flex-col justify-center py-24 md:sticky md:top-0 md:py-0">
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* שורת כותרת: כותרת מימין, כוכבים משמאל */}
        <div className="tst-fade flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
              לקוחות ממליצים
            </span>
            <h2 className="mt-3 text-3xl font-black leading-tight text-white md:text-5xl">
              משפחות שכבר <span className="text-brand">בדרך הביתה.</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 pb-1">
            <div className="flex gap-0.5" aria-label="דירוג חמישה כוכבים">
              {[...Array(5)].map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" className="h-5 w-5 fill-white" aria-hidden="true">
                  <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
                </svg>
              ))}
            </div>
            <span className="font-bold text-white">5/5</span>
          </div>
        </div>
      </div>

      {/* קרוסלה — רוחב מלא */}
      <div
        className="tst-fade relative z-10 mt-12"
        onMouseEnter={() => (hover.current = true)}
        onMouseLeave={() => (hover.current = false)}
      >
        <div className="overflow-hidden">
          <div
            ref={trackRef}
            className="flex pr-6 md:pr-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
            style={{
              gap: GAP,
              transform: `translateX(${idx * step()}px)`,
              transition: anim ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
            }}
            onTransitionEnd={onTransitionEnd}
          >
            {items.map((t, i) => {
              const active = i >= idx && i < idx + 3
              return (
                <figure
                  key={i}
                  ref={i === 0 ? cardRef : null}
                  className="w-[calc(100vw-48px)] shrink-0 rounded-[28px] border border-white/20 bg-white/[0.08] px-6 py-6 backdrop-blur-sm md:w-[427px] md:rounded-[40px] md:bg-white/10 md:py-8 md:pl-16 md:pr-10 md:backdrop-blur-xl"
                  style={{
                    boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
                    opacity: active ? 1 : 0.35,
                    transform: active ? 'scale(1)' : 'scale(0.96)',
                    transition: 'opacity 0.8s, transform 0.8s',
                  }}
                >
                  <QuoteIcon />
                  <blockquote className="mt-4 min-h-[96px] text-base leading-relaxed text-white">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-6 flex items-center gap-3">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/90 text-lg font-black text-white">
                      {t.name.replace('משפחת ', '').charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-semibold text-white">{t.name}</span>
                      <span className="block text-sm text-white/70">← {t.role}</span>
                    </span>
                  </figcaption>
                </figure>
              )
            })}
          </div>
        </div>

        {/* כפתורי ניווט */}
        <div className="mx-auto mt-8 flex max-w-6xl justify-end gap-3 px-6">
          <button
            onClick={() => setIdx((i) => i - 1)}
            aria-label="ההמלצה הקודמת"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:border-brand hover:text-brand-light"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <button
            onClick={() => setIdx((i) => i + 1)}
            aria-label="ההמלצה הבאה"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-300 hover:border-brand hover:text-brand-light"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
        </div>
      </div>
      </div>
    </section>
  )
}
