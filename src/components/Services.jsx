import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoomVideo from './RoomVideo.jsx'
import Tilt from './Tilt.jsx'
import useStickyFade from '../hooks/useStickyFade.js'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    title: 'משכנתא לרכישת דירה',
    short: 'ליווי מלא מהחלום ועד המפתח',
    text: 'תכנון וליווי מלא של משכנתא חדשה — מהרגע שמצאתם דירה ועד קבלת הכסף. בונים תמהיל חכם, משיגים את הריבית הטובה ביותר ומלווים אתכם בכל שלב: יד ראשונה מקבלן, יד שנייה, מחיר למשתכן ובנייה עצמית.',
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10',
  },
  {
    title: 'מחזור משכנתא',
    short: 'משלמים יותר מדי? בודקים חינם',
    text: 'משלמים משכנתא כבר כמה שנים? ייתכן שאתם משלמים יותר מדי. בדיקה חינמית של כדאיות מחזור — ולעיתים חיסכון של עשרות עד מאות אלפי שקלים לאורך חיי המשכנתא.',
    icon: 'M4 4v5h5M20 20v-5h-5M4 9a8 8 0 0114-3M20 15a8 8 0 01-14 3',
  },
  {
    title: 'איחוד הלוואות ותכנון פיננסי',
    short: 'מחזירים שליטה בתזרים',
    text: 'מרגישים שההחזרים החודשיים חונקים? נאחד הלוואות יקרות לתוך מסגרת אחת נוחה ונחזיר לכם שקט ושליטה בתזרים — כולל הלוואה לכל מטרה והלוואות גישור.',
    icon: 'M12 3v18M5.5 7.5h9a3 3 0 010 6h-5a3 3 0 000 6h9',
  },
  {
    title: 'ליווי משקיעים ורוכשי דירה שנייה',
    short: 'משכנתא ככלי השקעה',
    text: 'משכנתא היא כלי השקעה. נבנה מבנה מימון שמתאים לאסטרטגיית ההשקעה שלכם וממקסם את התשואה — כולל רכישה להשקעה בחו"ל, רכישת מגרש ונחלות.',
    icon: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  },
]

export default function Services() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  useStickyFade(ref, innerRef)
  // כל התיבות סגורות כברירת מחדל — נפתחות רק בלחיצה
  const [openIdx, setOpenIdx] = useState(-1)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.svc-fade',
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

  return (
    <section id="services" ref={ref} className="relative min-h-[276vh] scroll-mt-28 md:min-h-[220vh]">
      {/* פרק 3 במסע: מהמטבח אל הסלון השקוע */}
      <RoomVideo src="/videos/jC_living.mp4" veil="rgba(26,26,28,0.55)" />
      {/* התוכן נצמד למרכז המסך ונמוג אחרי אמצע הסקשן (בדסקטופ) */}
      <div ref={innerRef} className="relative z-10 flex min-h-screen w-full items-center px-6 py-14 md:sticky md:top-0 md:py-0">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <span className="svc-fade text-sm font-bold uppercase tracking-widest text-brand-light">שירותים</span>
          <h2 className="svc-fade mt-3 text-2xl font-black leading-tight text-white md:mt-4 md:text-5xl">
            בכל צומת של המשכנתא —<br className="hidden md:block" /> יש לכם מישהי בצד שלכם.
          </h2>
          <p className="svc-fade mx-auto mt-5 hidden max-w-2xl text-lg text-white/80 md:block">
            לחצו על כל שירות כדי לקרוא עוד. שיחת הבדיקה הראשונה — תמיד ללא עלות
            וללא התחייבות.
          </p>
        </div>

        {/* במובייל: מדף אופקי נגלל (כמו בקישורים) עם הטקסט גלוי; בדסקטופ: אקורדיון */}
        <div className="-mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 md:mx-0 md:mt-14 md:grid md:snap-none md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-2">
          {services.map((s, i) => {
            const open = openIdx === i
            return (
              <Tilt
                as="article"
                key={s.title}
                className={`svc-fade w-72 shrink-0 cursor-pointer snap-center rounded-[1.5rem] border p-5 backdrop-blur-sm md:w-auto md:shrink md:rounded-[2rem] md:p-8 md:backdrop-blur-xl ${
                  open
                    ? 'border-white/30 bg-ink/70 shadow-pop'
                    : 'border-white/15 bg-white/[0.07] shadow-card md:border-white/20 md:bg-white/10'
                }`}
                onClick={() => setOpenIdx(open ? -1 : i)}
              >
                <button
                  className="flex w-full items-center justify-between gap-4 text-right"
                  aria-expanded={open}
                >
                  <span className="flex items-center gap-4">
                    <span
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                        open ? 'bg-brand' : 'bg-white/15'
                      }`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-7 w-7"
                        fill="none"
                        stroke={open ? '#fff' : '#F5B98C'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d={s.icon} />
                      </svg>
                    </span>
                    <span>
                      <span className="block text-base font-extrabold text-white md:text-xl">{s.title}</span>
                      <span className="block text-[13px] font-medium text-brand-light md:text-sm">{s.short}</span>
                    </span>
                  </span>
                  <span
                    className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl font-bold transition-all duration-300 md:flex ${
                      open ? 'rotate-45 bg-brand text-white' : 'bg-white/15 text-white'
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {/* במובייל הטקסט תמיד גלוי; בדסקטופ נפתח בלחיצה */}
                <div
                  className={`grid transition-all duration-500 ${
                    open
                      ? 'mt-5 grid-rows-[1fr] opacity-100'
                      : 'mt-3 grid-rows-[1fr] opacity-100 md:mt-0 md:grid-rows-[0fr] md:opacity-0'
                  }`}
                >
                  <p className="overflow-hidden text-[13px] leading-relaxed text-white/80 md:text-base">{s.text}</p>
                </div>
              </Tilt>
            )
          })}
        </div>
      </div>
      </div>
    </section>
  )
}
