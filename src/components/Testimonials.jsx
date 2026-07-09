import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoomVideo from './RoomVideo.jsx'
import useStickyFade from '../hooks/useStickyFade.js'

gsap.registerPlugin(ScrollTrigger)

// המלצות אמיתיות של לקוחות - תמצות ממכתבי התודה המקוריים
const testimonials = [
  {
    quote:
      'ליווי מסור, סבלני ובשקיפות מלאה - מהיום הראשון ועד לסיום המוצלח. גם ברגעים המורכבים ידענו שיש על מי לסמוך. הפכת תהליך שלם לנעים, ברור ומדויק. ממליצות בחום רב!',
    name: 'רועי ובת אל רוזנצוויג',
    role: 'ליווי משכנתא מלא · קרית מוצקין',
  },
  {
    quote:
      'לקחת על עצמך את כל המורכבות, בדקת לעומק מול מספר בנקים והובלת אותנו לבחירה הנכונה. החשיבה החדה והדייקנות שלך חסכו לנו כסף משמעותי - ולא פחות חשוב, קיבלנו שקט וביטחון.',
    name: 'עואר, אבנר וזוהר',
    role: 'בחירת מסלול משכנתא · כרמיאל',
  },
  {
    quote:
      'התמיכה והידע שהענקת היו בלתי נדלים - הפכת תהליך מורכב למובן וברור. הסבלנות, ההתחשבות והדאגה לכל אורך הדרך נתנו לנו ביטחון בכל החלטה. תודה רבה על הכל!',
    name: 'משפחת סיפדו',
    role: 'תהליך קבלת משכנתא · קריית ביאליק',
  },
  {
    quote:
      'ליווית אותנו בבנייה העצמית מהמגרש ועד המפתח, עם סבלנות אין קץ לכל שאלה. השגת לנו תנאים שלא חלמנו עליהם וחסכת לנו זמן, כסף והמון כאב ראש. פשוט תודה!',
    name: 'משפחת אזולאי',
    role: 'משכנתא לבנייה עצמית · טבריה',
  },
  {
    quote:
      'הגענו אלייך אחרי שכבר התייאשנו, ותוך שבועות ספורים מיחזרת לנו את המשכנתא והורדת את ההחזר החודשי בצורה משמעותית. מקצועית, זמינה ואנושית - ממליצים בחום!',
    name: 'ליאור ושירן דהן',
    role: 'מיחזור משכנתא · קרית מוצקין',
  },
  {
    quote:
      'כזוג צעיר לפני דירה ראשונה היינו אבודים לגמרי. לקחת אותנו ביד, הסברת כל שלב בגובה העיניים ודאגת שנקבל את העסקה הכי טובה. תודה שנתת לנו בית וביטחון!',
    name: 'משפחת חדד',
    role: 'דירה ראשונה · מעלות-תרשיחא',
  },
]

// שני עותקים זהים = רצף אינסופי חלק ב-CSS (marquee). האנימציה מזיזה 50% מרוחב
// המסילה - בדיוק עותק אחד - ואז חוזרת ל-0 בלי קפיצה (העותק השני זהה לראשון).
// אין איפוס JS, אין transitionend, אין פריים ביניים - מתמטית בלתי אפשרי לקפוץ.
const loop = [...testimonials, ...testimonials]

// שלושה עותקים למדף המובייל - buffer ללופ אינסופי עם גלילה native (החלקה ביד)
const mobileLoop = [...testimonials, ...testimonials, ...testimonials]

export default function Testimonials() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  const mobileScrollRef = useRef(null)
  // נעילה על המסך בגלילה (כמו שאר הסקשנים). בטוח ב-iOS כי התוכן במובייל הוא
  // מדף גלילה native (בלי transform שנעלם), כמו הקוביות ב"מי אני" ובקישורים.
  useStickyFade(ref, innerRef)

  // מובייל: מדף native (overflow-x) => החלקה חופשית באצבע + גלילה אוטומטית עדינה.
  // dir=ltr => scrollLeft רגיל (0->חיובי, בלי בלגן RTL). 3 עותקים: מתחילים באמצעי
  // וכשמגיעים לקצה עותק קופצים עותק אחורה (שקוף - העותקים זהים) => לופ אינסופי.
  // מגע: לא נלחמים בגלילת המשתמש; מסנכרנים מחדש בסיום המגע וממשיכים אוטומטית.
  useEffect(() => {
    const el = mobileScrollRef.current
    if (!el) return
    const SPEED = 40 // px לשנייה
    const COOLDOWN = 2000 // אחרי שהמשתמש מפסיק לגעת - נותנים לאינרציה לזרום
    let raf,
      last = null,
      pos = 0,
      started = false,
      interacting = false,
      resumeTimer
    const copyW = () => el.scrollWidth / 3
    // בזמן מגע: עוצרים לגמרי את הגלילה האוטומטית => אפס התנגדות, זרימה חופשית.
    const pause = () => {
      interacting = true
      clearTimeout(resumeTimer)
    }
    const scheduleResume = () => {
      clearTimeout(resumeTimer)
      resumeTimer = setTimeout(() => {
        pos = el.scrollLeft
        const c = copyW()
        if (c > 0) {
          if (pos >= 2 * c) pos -= c
          else if (pos < c * 0.5) pos += c
          el.scrollLeft = pos
        }
        interacting = false
      }, COOLDOWN)
    }
    el.addEventListener('touchstart', pause, { passive: true })
    el.addEventListener('touchend', scheduleResume, { passive: true })
    el.addEventListener('touchcancel', scheduleResume, { passive: true })
    const tick = (t) => {
      if (last == null) last = t
      const dt = Math.min(0.05, (t - last) / 1000)
      last = t
      const c = copyW()
      if (c > 0) {
        if (!started) {
          pos = c // מתחילים בעותק האמצעי - buffer לשני הכיוונים
          el.scrollLeft = pos
          started = true
        }
        if (!interacting) {
          pos += SPEED * dt
          if (pos >= 2 * c) pos -= c
          el.scrollLeft = pos
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(resumeTimer)
      el.removeEventListener('touchstart', pause)
      el.removeEventListener('touchend', scheduleResume)
      el.removeEventListener('touchcancel', scheduleResume)
    }
  }, [])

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

  return (
    <section id="testimonials" ref={ref} className="relative min-h-[276vh] scroll-mt-28 md:min-h-[220vh]">
      {/* פרק 4 במסע: מהסלון אל סוויטת ההורים */}
      {/* שים לב: בלי overflow-hidden על הסקשן - זה הורג sticky של הצאצאים */}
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

        {/* מובייל: מדף native נגלל (overflow-x) - החלקה חופשית באצבע + גלילה
            אוטומטית בלופ. dir=ltr לגלילה תקינה; כל כרטיס dir=rtl ליישור הטקסט. */}
        <div
          ref={mobileScrollRef}
          dir="ltr"
          className="tst-fade mt-8 flex touch-pan-x gap-4 overflow-x-auto overscroll-x-contain px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:hidden"
        >
          {mobileLoop.map((t, i) => (
            <figure
              key={i}
              dir="rtl"
              className="w-[84vw] shrink-0 rounded-[28px] border border-white/20 bg-white/10 px-6 py-6"
              style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
              aria-hidden={i >= testimonials.length ? 'true' : undefined}
            >
              <blockquote className="text-base leading-relaxed text-white">{t.quote}</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand/90 text-lg font-black text-white">
                  {t.name.replace('משפחת ', '').charAt(0)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-white">{t.name}</span>
                  <span className="block text-sm text-white/70">← {t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* דסקטופ: marquee CSS שעובד - לא לגעת. dir=ltr => יוצא משמאל נכנס מימין. */}
        <div dir="ltr" className="tst-fade relative z-10 mt-12 hidden overflow-hidden md:block">
          <div className="tst-marquee flex w-max">
            {loop.map((t, i) => (
              <figure
                key={i}
                dir="rtl"
                className="mr-6 w-[427px] shrink-0 rounded-[40px] border border-white/20 bg-white/10 py-8 pl-16 pr-10"
                style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.25)' }}
                aria-hidden={i >= testimonials.length ? 'true' : undefined}
              >
                <blockquote className="min-h-[96px] text-base leading-relaxed text-white">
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
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
