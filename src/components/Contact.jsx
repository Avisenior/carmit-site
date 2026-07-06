import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoofLogo from './RoofLogo.jsx'
import RoomVideo from './RoomVideo.jsx'

gsap.registerPlugin(ScrollTrigger)

const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', topic: 'רכישת דירה', other: '' })
  const [file, setFile] = useState(null)
  // במובייל הטופס נפתח כחלון בלחיצה — לא מכסה את הגינה
  const [openForm, setOpenForm] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.cta-fade',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: ref.current, start: 'top 70%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  // בלי שרת — הטופס פותח וואטסאפ עם הפרטים.
  // קובץ מצורף: בטלפון — חלון השיתוף של המכשיר הוא הדרך היחידה שדפדפן יכול
  // להעביר קובץ אמיתי לוואטסאפ (ההודעה + הקובץ נשלחים יחד). במחשב אין מנגנון
  // כזה בכלל — נפתח וואטסאפ עם ההודעה ושורת "מצרף קובץ", והצירוף נעשה בצ'אט.
  const submit = async (e) => {
    e.preventDefault()
    const topic = form.topic === 'אחר' && form.other.trim() ? `אחר — ${form.other.trim()}` : form.topic
    let plain = `היי כרמית! אשמח לשיחת ייעוץ.\nשם: ${form.name}\nטלפון: ${form.phone}\nנושא: ${topic}`
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], text: plain, title: 'פנייה לכרמית' })
        return
      } catch {
        /* בוטל — ממשיכים לוואטסאפ טקסט */
      }
    }
    if (file) plain += `\n📎 מצרף/ת קובץ: ${file.name} (נשלח מיד כאן בצ'אט)`
    window.open(`https://wa.me/972523770476?text=${encodeURIComponent(plain)}`, '_blank', 'noopener')
  }

  const formCard = (
    <div className="w-full max-w-[330px] rounded-[1.6rem] border border-white/15 bg-ink/70 p-5 backdrop-blur-xl md:max-w-sm md:rounded-[2rem] md:bg-ink/60 md:p-7">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <RoofLogo className="h-7 w-12 md:h-8 md:w-14" stroke="#F5B98C" />
          <h2 className="text-base font-black leading-snug text-white md:text-xl">
            הכל מתחיל <span className="text-brand">בשיחה אחת.</span>
          </h2>
        </div>
        {IS_MOBILE && (
          <button
            type="button"
            onClick={() => setOpenForm(false)}
            aria-label="סגירת הטופס"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
          >
            ✕
          </button>
        )}
      </div>
      <p className="mt-1.5 text-[12px] leading-relaxed text-white/70 md:mt-2 md:text-sm">
        השאירו פרטים ואחזור אליכם — ללא עלות וללא התחייבות.
      </p>

      <form onSubmit={submit} className="mt-3 md:mt-4">
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full rounded-xl border border-white/25 bg-white/15 px-4 py-2 text-[16px] md:py-2.5 md:text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-brand"
          placeholder="שם מלא"
          aria-label="שם מלא"
        />
        <input
          type="tel"
          required
          dir="ltr"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className="mt-2.5 w-full rounded-xl border border-white/25 bg-white/15 px-4 py-2 text-right text-[16px] md:text-sm text-white outline-none transition-colors placeholder:text-white/40 focus:border-brand md:py-2.5"
          placeholder="טלפון"
          aria-label="טלפון"
        />
        <select
          value={form.topic}
          onChange={(e) => setForm({ ...form, topic: e.target.value })}
          className="mt-2.5 w-full rounded-xl border border-white/25 bg-white/15 px-4 py-2 text-[16px] md:py-2.5 md:text-sm text-white outline-none transition-colors focus:border-brand [&>option]:text-ink"
          aria-label="במה אוכל לעזור?"
        >
          <option>רכישת דירה</option>
          <option>מחזור משכנתא</option>
          <option>איחוד הלוואות</option>
          <option>ליווי משקיעים</option>
          <option>אחר</option>
        </select>
        {/* "אחר" מפעיל תיבת הקלדה חופשית — המקום שמור מראש, הכרטיס לא משנה גודל */}
        <input
          type="text"
          required={form.topic === 'אחר'}
          disabled={form.topic !== 'אחר'}
          value={form.other}
          onChange={(e) => setForm({ ...form, other: e.target.value })}
          className={`mt-2.5 w-full rounded-xl border bg-white/15 px-4 py-2 text-[16px] text-white outline-none transition-all placeholder:text-white/40 focus:border-brand md:py-2.5 md:text-sm ${
            form.topic === 'אחר' ? 'border-brand/50 opacity-100' : 'pointer-events-none border-white/10 opacity-30'
          }`}
          placeholder={form.topic === 'אחר' ? 'ספרו לי בקצרה במה מדובר...' : 'לבחירת "אחר" — פירוט חופשי'}
          aria-label="פירוט הנושא"
        />
        {/* צירוף קובץ (אופציונלי) — בטלפון נשלח יחד עם ההודעה דרך חלון השיתוף */}
        <label className="mt-2.5 flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-white/25 bg-white/5 px-4 py-2 text-[13px] text-white/70 transition-colors active:border-brand md:py-2.5">
          <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
          </svg>
          <span className="truncate">{file ? `${file.name} — לצירוף בצ'אט שייפתח` : 'צירוף קובץ (לא חובה)'}</span>
          <input
            type="file"
            className="hidden"
            accept="image/*,.pdf"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            aria-label="צירוף קובץ"
          />
        </label>
        <button type="submit" className="btn-primary mt-3 w-full !py-2.5 !text-sm md:mt-4 md:!py-3 md:!text-base">
          דברו איתי 💬
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/70">
        <a href="tel:0523770476" className="transition-colors hover:text-brand-light">052-3770476</a>
        <a href="mailto:carmit4u2@gmail.com" className="transition-colors hover:text-brand-light">carmit4u2@gmail.com</a>
      </div>
    </div>
  )

  return (
    <section id="contact" ref={ref} className="relative min-h-screen scroll-mt-28">
      {/* פרק אחרון: הגינה בלילה — מתנגנת חיה בלופ */}
      <RoomVideo src="/videos/jF_garden_loop.mp4" veil="rgba(26,26,28,0.25)" mode="play" />

      {/* דסקטופ: הכרטיס צמוד לפינה התחתונה. מובייל: הזמנה + כפתור — הגינה נשארת הכוכבת */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-end px-6 pb-14 pt-24 md:justify-end md:pb-12">
        {IS_MOBILE ? (
          <div className="cta-fade w-full text-center" style={{ textShadow: '0 2px 14px rgba(0,0,0,0.75)' }}>
            <h2 className="text-[1.8rem] font-black leading-tight text-white">
              הכל מתחיל <span className="text-brand">בשיחה אחת.</span>
            </h2>
            <p className="mt-2 text-[15px] font-medium text-white/95">שיחת ייעוץ ראשונה — ללא עלות וללא התחייבות.</p>
            <button
              type="button"
              onClick={() => setOpenForm(true)}
              className="btn-primary mx-auto mt-4 block !px-16 !py-3 !text-[15px]"
            >
              צור קשר
            </button>
            <div className="mt-3.5 flex items-center justify-center gap-6 text-[13px] font-medium text-white/90">
              <a href="tel:0523770476">052-3770476</a>
              <a href="mailto:carmit4u2@gmail.com">carmit4u2@gmail.com</a>
            </div>
          </div>
        ) : (
          // scale מהתחתית — הכרטיס יושב למטה ולא מטפס עד סרגל הניווט
          <div className="cta-fade w-full max-w-sm origin-bottom md:scale-[0.8]">{formCard}</div>
        )}
      </div>

      {/* מובייל: הטופס כחלון צף מעל הדף — נסגר רק ב-X (לא במגע בחוץ,
          כדי שסגירת המקלדת לא תעיף את הטופס באמצע מילוי) */}
      {IS_MOBILE && openForm && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center bg-ink/60 px-5 backdrop-blur-sm">
          {formCard}
        </div>
      )}
    </section>
  )
}
