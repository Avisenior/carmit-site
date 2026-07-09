import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoofLogo from './RoofLogo.jsx'
import RoomVideo from './RoomVideo.jsx'
import Tilt from './Tilt.jsx'
import useStickyFade from '../hooks/useStickyFade.js'

gsap.registerPlugin(ScrollTrigger)

// תומך בפריסה תחת תת-נתיב (למשל /CARMIT)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

const points = [
  {
    title: 'נאמנה רק לכם, לא לבנק',
    text: 'פקיד הבנק מוכר לכם את מוצרי הבנק שלו. אני עובדת בשבילכם — ומשיגה את התנאים הטובים ביותר מכל הבנקים.',
  },
  {
    title: 'כוח מיקוח אמיתי',
    text: 'מול הבנקים אני מביאה ניסיון, נתונים והיכרות עם "האותיות הקטנות" — מה שמתורגם לריבית נמוכה יותר עבורכם.',
  },
  {
    title: 'יחס אישי, זמינות מלאה',
    text: 'אתם לא מספר. אני מלווה אתכם צמוד מהשיחה הראשונה ועד שהכסף בחשבון.',
  },
  {
    title: 'חוסכת לכם זמן וכאב ראש',
    text: 'אני רצה מול הבנקים, מול הפקידים ומול הניירת — אתם מתפנים לחלום על הבית.',
  },
]

export default function About() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  // דסקטופ: כניסה מוקדמת אחרי ה-hero. מובייל: הכיתוב נכנס רק כשהזום אל הבית רץ
  useStickyFade(ref, innerRef, { enterStart: 0.28, mobileEnterProgress: [0.04, 0.18] })

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-fade',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={ref} className="relative -mt-[55vh] min-h-[276vh] scroll-mt-28 md:mt-0 md:min-h-[220vh]">
      {/* פרק 1 במסע: ההגעה והכניסה — מהחזית אל הלובי הכפול */}
      <RoomVideo src="/videos/jA_entry.mp4" veil="rgba(26,26,28,0.5)" />
      {/* התוכן נצמד למרכז המסך ונמוג אחרי אמצע הסקשן (בדסקטופ) */}
      <div ref={innerRef} className="relative z-10 flex min-h-screen w-full items-center px-6 py-24 md:sticky md:top-0 md:py-0">
      <div className="mx-auto grid w-full max-w-6xl -translate-y-[4vh] items-center gap-6 md:translate-y-0 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="about-fade flex items-center gap-4">
            {/* פורטרט ממוסגר — נוכחות אישית מבלי לפגוע ביוקרה */}
            <div className="relative shrink-0">
              <img
                src={`${BASE}/carmit.jpg`}
                alt="כרמית סקג'יו — יועצת משכנתאות"
                loading="lazy"
                className="h-24 w-24 rounded-[1.4rem] border border-white/15 object-cover object-top shadow-[0_14px_36px_rgba(0,0,0,0.45)] ring-1 ring-brand/30 md:h-28 md:w-28"
              />
              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 h-8 w-8 rounded-full border-2 border-ink bg-brand/90 shadow-lg" aria-hidden="true">
                <RoofLogo className="h-full w-full p-1.5" stroke="#fff" />
              </span>
            </div>
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-brand-light">מי אני</span>
              <span className="mt-0.5 block text-xs font-medium text-white/55">יועצת משכנתאות מוסמכת</span>
            </div>
          </div>
          <h2 className="about-fade mt-5 text-3xl font-black leading-tight text-white md:text-5xl">
            נעים להכיר,
            <br />
            אני כרמית סקג'יו.
          </h2>
          <p className="about-fade mt-4 text-sm leading-relaxed text-white/85 md:mt-6 md:text-lg">
            יועצת משכנתאות עצמאית ובלתי תלויה. אחרי שנים שבהן ראיתי משפחות
            חותמות על המשכנתא שהבנק הציע — ולא על המשכנתא שבאמת מגיעה להן —
            החלטתי לעמוד בצד שלכם של השולחן.
          </p>
          <p className="about-fade mt-3 hidden text-lg leading-relaxed text-white/85 md:mt-4 md:block">
            אני מלווה כל משפחה באופן אישי: בונה תמהיל מדויק, מנהלת משא ומתן מול
            כל הבנקים, ולא עוזבת עד שהכסף בחשבון והתנאים הם הטובים ביותר שאפשר
            להשיג. בשבילי משכנתא היא לא מוצר פיננסי — היא הדרך שלכם הביתה.
          </p>
          <a href="#contact" className="about-fade btn-primary mt-5 md:mt-8">
            בואו נדבר
          </a>
        </div>

        {/* במובייל: מדף אופקי נגלל (לא מסתיר את הבית); בדסקטופ: רשת */}
        <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0">
          {points.map((p) => (
            <Tilt
              as="article"
              key={p.title}
              className="about-fade w-72 shrink-0 snap-center rounded-[1.5rem] border border-white/15 bg-white/[0.07] p-5 backdrop-blur-sm sm:w-auto sm:shrink sm:rounded-[2rem] sm:bg-white/10 sm:p-7 sm:backdrop-blur-md"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand/90">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <h3 className="text-lg font-extrabold text-white">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-white/75">{p.text}</p>
            </Tilt>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
