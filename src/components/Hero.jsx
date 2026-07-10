import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { onAnyScroll } from '../lib/smoothScroll.js'

// תומך בפריסה תחת תת-נתיב (למשל /CARMIT)
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

// פריסה בסגנון הרפרנס: כותרת בצד, כתוביות על המסך (בלי כרטיס),
// 4 סטטיסטיקות שנטענות בספירה חיה. בגלילה הכיתוב עולה עד אמצע המסך ואז נמוג.
// word: המונה רץ על מספרים ובסוף מתחלף במילה (בלי מספר)
const miniStats = [
  { value: 250, prefix: '', suffix: '+', word: 'אלפי', label: 'משפחות שכבר ליוויתי' },
  { value: 40, prefix: '₪', suffix: ' מיליון+', word: 'מיליוני ₪', label: 'סך החיסכון שהושג ללקוחות' },
  { value: 7, prefix: '', suffix: '', word: 'עשרות', label: 'בנקים, חברות ביטוח וחברות חוץ בנקאיות' },
  { value: 100, prefix: '', suffix: '%', label: 'עצמאית ובלתי תלויה' },
]

export default function Hero() {
  const ref = useRef(null)
  const contentRef = useRef(null)
  const videoRef = useRef(null)
  const videoWrapRef = useRef(null)

  // iOS לפעמים חוסם autoplay (חיסכון בסוללה) - מגע ראשון מפעיל את הווידאו
  useEffect(() => {
    const kick = () => {
      const v = videoRef.current
      if (v && v.paused) v.play().catch(() => {})
    }
    window.addEventListener('touchstart', kick, { once: true, passive: true })
    return () => window.removeEventListener('touchstart', kick)
  }, [])

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 40, autoAlpha: 0, filter: 'blur(8px)' },
        {
          y: 0,
          autoAlpha: 1,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.12,
          delay: 0.3,
        },
      )
      // המספרים "נטענים" - ספירה חיה מ-0 לערך; אם מוגדרת מילה - בסוף הספירה
      // המספר מתחלף בה (והקידומת/סיומת נעלמות)
      gsap.utils.toArray('.hero-stat-num').forEach((el) => {
        const target = Number(el.dataset.value)
        const word = el.dataset.word
        const obj = { n: 0 }
        gsap.to(obj, {
          n: target,
          duration: 1.8,
          ease: 'power2.out',
          delay: 3.6, // אחרי שהלואדר יורד - כך רואים את הטעינה החיה בכל כניסה לאתר
          onUpdate: () => {
            el.textContent = Math.round(obj.n).toLocaleString('he-IL')
          },
          onComplete: () => {
            if (!word) return
            el.parentElement.querySelectorAll('.hero-stat-fix').forEach((f) => (f.textContent = ''))
            gsap.fromTo(el, { opacity: 0.2 }, { opacity: 1, duration: 0.5 })
            el.textContent = word
          },
        })
      })
    }, ref)

    // בגלילה: הכיתוב לא זז בכלל - פשוט נמוג במקומו לאט ככל שמסך ה-Hero נעלם,
    // ונעלם לגמרי לפני שהסקשן הבא נכנס (הסקשן גבוה 180vh - מסלול מלא לאפקט)
    if (contentRef.current) contentRef.current.style.transform = ''
    // במובייל הדהייה קצרה יותר - הסקשן קוצר ל-130vh והכרטיסיה הבאה נכנסת מיד אחריה
    const mobile = window.matchMedia('(max-width: 767px)').matches
    const fadeStart = mobile ? 0.08 : 0.12
    const fadeSpan = mobile ? 0.3 : 0.48
    const onScroll = () => {
      const el = contentRef.current
      if (!el) return
      const y = window.scrollY
      const vh = window.innerHeight
      const fade = Math.max(0, Math.min(1, 1 - (y - vh * fadeStart) / (vh * fadeSpan)))
      el.style.opacity = fade
      el.style.visibility = fade <= 0.01 ? 'hidden' : 'visible'
      // מובייל: ברגע שוידאו המסע של "מי אני" מכסה את המסך מאחור - חיתוך מהיר
      // אליו (בלי וילון), והזום אל הבית ממשיך את הסיפור
      if (mobile && videoWrapRef.current) {
        const about = document.getElementById('about')
        const covered = about && about.getBoundingClientRect().top <= 2
        const w = videoWrapRef.current
        w.style.opacity = covered ? '0' : '1'
        w.style.pointerEvents = 'none'
      }
    }
    onScroll()
    const off = onAnyScroll(onScroll)

    return () => {
      ctx.revert()
      off()
    }
  }, [])

  return (
    <section id="hero" ref={ref} className="relative h-[100vh] md:h-[180vh]">
      {/* מובייל: וידאו ה-hero קבוע (fixed) ומעל (z-1). כשוידאו המסע של הסקשן הבא
          כבר מכסה את המסך מאחוריו - חיתוך מהיר אליו, והזום אל הבית הוא המעבר. */}
      <div ref={videoWrapRef} className="fixed inset-0 z-[1] h-screen overflow-hidden transition-opacity duration-700 ease-in-out md:sticky md:inset-auto md:top-0 md:w-full md:transition-none">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
        >
          {typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches && (
            <source src={`${BASE}/videos/j0_hero_m.mp4`} type="video/mp4" />
          )}
          <source src={`${BASE}/videos/j0_hero.mp4`} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/30" />
      </div>

      {/* התוכן קבוע למסך - עולה עד אמצע ונמוג בהמשך הגלילה */}
      <div
        ref={contentRef}
        className="fixed inset-0 z-10 flex flex-col justify-between px-6 pb-44 pt-24 md:px-14 md:pb-24 md:pt-36"
      >
        {/* בלוק הכותרת - מיושר לימין, לא באמצע */}
        <div className="max-w-3xl">
          <p className="hero-stagger mb-5 inline-block rounded-full bg-brand/90 px-5 py-1.5 text-sm font-bold tracking-wide text-white">
            משנה מסלול · בונה עתיד
          </p>
          <h1 className="hero-stagger text-5xl font-black leading-[1.08] text-white md:text-7xl">
            הבית שלך
            <br />
            <span className="relative inline-block">
              <span className="absolute bottom-1.5 right-0 h-3 w-full rounded-sm bg-brand md:bottom-2.5" aria-hidden="true" />
              <span className="relative">מתחיל כאן.</span>
            </span>
          </h1>
          <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">
            במקום לרוץ בין בנקים ומסמכים -
            <br />
            תנו למי שניהלה את המערכת מבפנים להשיג לכם את המשכנתא המשתלמת ביותר.
          </p>
          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://wa.me/972523770476?text=%D7%94%D7%99%D7%99%20%D7%9B%D7%A8%D7%9E%D7%99%D7%AA%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%95%D7%A2%20%D7%A9%D7%99%D7%97%D7%AA%20%D7%99%D7%99%D7%A2%D7%95%D7%A5"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              קביעת שיחת ייעוץ ללא עלות
            </a>
            <a href="#services" className="btn-ghost !border-white/40 !text-white hover:!border-brand hover:!text-brand-light">
              מה אני יכולה לעשות בשבילכם ←
            </a>
          </div>
        </div>

        {/* שורה תחתונה: משפט תומך בימין, 4 סטטיסטיקות נטענות בשמאל - כתוביות על המסך */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="hero-stagger max-w-sm text-sm leading-relaxed text-white/70">
            מלווה אתכם צעד-צעד - מהחלום, דרך המשא ומתן מול הבנקים, ועד המפתח ביד.
          </p>
          <div className="hero-stagger grid grid-cols-2 gap-4 md:flex md:flex-wrap md:items-start md:gap-10">
            {miniStats.map((s) => (
              <div key={s.label} className="text-right">
                <div className="text-2xl font-black text-white md:text-4xl">
                  <span className="hero-stat-fix">{s.prefix}</span>
                  <span className="hero-stat-num" data-value={s.value} data-word={s.word || ''}>0</span>
                  <span className="hero-stat-fix">{s.suffix}</span>
                </div>
                <div className="mt-1 max-w-[160px] text-[11px] font-medium leading-snug text-white/65 md:text-sm">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
