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
    short: 'מהחלום ועד המפתח: מגיעים לדירה בראש שקט',
    text: 'בין אם זו דירה ראשונה, שדרוג הנכס, דירה מקבלן או מחיר למשתכן - עסקת נדל"ן היא צעד מרגש, אבל מלווה בלחץ ובבירוקרטיה. אני אלווה אתכם צעד אחר צעד: החל מבניית תמהיל מותאם אישית לתקציב שלכם, דרך משא ומתן תקיף מול הבנקים לקבלת התנאים הטובים ביותר, ועד לחתימות. אתם ממשיכים בשגרה - אני דואגת לכל השאר.',
    // מפתח
    icon: 'M15 7a4 4 0 11-4 4h-1l-2 2-2-2H3v-2l6-6a4 4 0 016 0z M14.5 8.5h.01',
  },
  {
    title: 'בנייה עצמית, מושבים וקיבוצים',
    short: 'בונים את הבית? מלווים אתכם מהמגרש ועד הבית המוכן',
    text: 'בנייה עצמית היא תהליך מורכב, המורכב למעשה מ-2 תיקים נפרדים (רכישת הקרקע ולאחר מכן מימון הבנייה). כחברת קיבוץ שעברה את התהליך בעצמה, וכמי שמכירה לעומק את המורכבות במושבים, נחלות ומרחבים כפריים - אני מבצעת עבורכם בדיקת היתכנות פיננסית מקיפה לפני שנכנסים לפרויקט, ומתכננת אסטרטגית את שלבי משיכת הכספים כדי שתחסכו מקסימום ריביות ותיהנו משקט נפשי.',
    // בית
    icon: 'M3 12l9-9 9 9M5 10v10a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1V10',
  },
  {
    title: 'מחזור משכנתא',
    short: 'משלמים יותר מדי? בודקים - ללא עלות וללא התחייבות',
    text: 'תנאי השוק והצרכים המשפחתיים משתנים, והמשכנתא שלכם צריכה להשתנות איתם. שולחים אליי את דוח יתרות המשכנתא, ואני מבצעת עבורכם ניתוח מעמיק וחוזרת אליכם עם תובנות ברורות אם ואיפה ניתן לחסוך. (צריכים עזרה בהפקת הדוח? בלשונית הקישורים באתר תמצאו מדריך פשוט להנפקת הדוח מכל הבנקים).',
    cta: { label: 'בדיקת כדאיות למחזור – ללא עלות', url: 'https://app.wisecard.co.il/c/SimulatorPDF/59d47b9ce555' },
    // גרף/רענון
    icon: 'M4 4v5h5M20 20v-5h-5M4 9a8 8 0 0114-3M20 15a8 8 0 01-14 3',
  },
  {
    title: 'איחוד הלוואות ותכנון פיננסי',
    short: 'מחזירים את השליטה בתזרים ומורידים את הלחץ החודשי',
    text: 'ההחזרים החודשיים חונקים? יש פתרון. נעשה סדר בכל ההתחייבויות ונדון באיחוד ההלוואות אל תוך המשכנתא. בעזרת שיתופי פעולה עם גופים חוץ בנקאים ניתן לפרוס לשנים רבות ולדון באחוז מימון גבוה כדי לפנות לכם אויר לנשימה ולהחזיר יציבות כלכלית.',
    // כרטיס אשראי
    icon: 'M2 7h20v10a1 1 0 01-1 1H3a1 1 0 01-1-1V7z M2 10h20 M6 15h4',
  },
  {
    title: 'הלוואות גישור (בלון)',
    short: 'מגשרים על הפער: קונים או מוכרים בראש שקט',
    text: 'מצאתם את דירת החלומות אבל הנכס הקיים עוד לא נמכר? הלוואת גישור מותאמת מאפשרת לכם לסגור את הפער התזרימי, להתקדם ברכישה ולא להפסיד הזדמנויות בשוק, מבלי להיכנס ללחץ של מכירה מהירה במחיר הפסד. נבנה עבורכם פתרון זמני חכם ומדויק עד להשלמת המכירה.',
    // גשר
    icon: 'M3 15a4 4 0 004-4 4 4 0 018 0 4 4 0 004 4 M3 15v3 M21 15v3 M12 11v7 M3 15h18',
  },
  {
    title: 'משכנתא לגיל השלישי (משכנתא הפוכה)',
    short: 'הופכים את הבית למנוף כלכלי למשפחה ולפנסיה',
    text: 'הגעתם לגיל 60+ והנכס שלכם שווה הרבה?\nזה הזמן להשתמש בהון שצברתם.\nמשכנתא לגיל השלישי מאפשרת מימון מבוסס נכס - לטובת עזרה לילדים, שדרוג איכות החיים והפנסיה הכולל קצבה חודשית קבועה מבלי למכור את הבית.',
    // לב/דורות
    icon: 'M20.8 6.6a5 5 0 00-8.8-1.5A5 5 0 003.2 6.6C1.4 9.5 3 13 6 15.5l6 5 6-5c3-2.5 4.6-6 2.8-8.9z',
  },
]

export default function Services() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  useStickyFade(ref, innerRef)
  // כל התיבות סגורות כברירת מחדל - נפתחות רק בלחיצה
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
            בכל צומת של המשכנתא -<br className="hidden md:block" /> יש לכם מישהי בצד שלכם.
          </h2>
          <p className="svc-fade mx-auto mt-5 hidden max-w-2xl text-lg text-white/80 md:block">
            לחצו על כל שירות כדי לקרוא עוד. שיחת הבדיקה הראשונה - תמיד ללא עלות
            וללא התחייבות.
          </p>
        </div>

        {/* במובייל: מדף אופקי נגלל עם הטקסט גלוי; בדסקטופ: 3 בשורה × 2 שורות, אקורדיון */}
        <div className="-mx-6 mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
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
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xl font-bold transition-all duration-300 ${
                      open ? 'rotate-45 bg-brand text-white' : 'bg-white/15 text-white'
                    }`}
                    aria-hidden="true"
                  >
                    +
                  </span>
                </button>
                {/* סגור כברירת מחדל בכל המסכים - נפתח בלחיצה */}
                <div
                  className={`grid transition-all duration-500 ${
                    open ? 'mt-4 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="whitespace-pre-line text-[13px] leading-relaxed text-white/80 md:text-[13.5px] md:leading-[1.6]">{s.text}</p>
                    {s.cta && (
                      <a
                        href={s.cta.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="mt-3 flex w-full items-center justify-center rounded-full bg-brand px-4 py-2.5 text-center text-[13px] font-bold text-white transition-colors hover:bg-[#d96f28] md:text-sm"
                      >
                        {s.cta.label}
                      </a>
                    )}
                    <a
                      href={`https://wa.me/972523770476?text=${encodeURIComponent('היי כרמית, רוצה לבדוק התאמה ל' + s.title)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-brand-light transition-colors hover:text-brand"
                    >
                      רוצים לבדוק התאמה? דברו איתי
                      <span aria-hidden="true">←</span>
                    </a>
                  </div>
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
