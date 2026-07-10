import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoofLogo from './RoofLogo.jsx'
import RoomVideo from './RoomVideo.jsx'

gsap.registerPlugin(ScrollTrigger)

const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches

// נושאי הפנייה - תואמים לששת השירותים באתר
const TOPICS = [
  'משכנתא לרכישת דירה',
  'בנייה עצמית / מושבים / קיבוצים',
  'מחזור משכנתא',
  'איחוד הלוואות ותכנון פיננסי',
  'הלוואות גישור (בלון)',
  'משכנתא לגיל השלישי',
  'אחר',
]

export default function Contact() {
  const ref = useRef(null)
  const [form, setForm] = useState({ name: '', phone: '', topic: TOPICS[0], other: '' })
  const [topicOpen, setTopicOpen] = useState(false)
  // במובייל הטופס נפתח כחלון בלחיצה - לא מכסה את הגינה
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

  // בלי שרת - הטופס פותח וואטסאפ ישירות עם הפרטים
  const submit = (e) => {
    e.preventDefault()
    const topic = form.topic === 'אחר' && form.other.trim() ? `אחר - ${form.other.trim()}` : form.topic
    const plain = `היי כרמית! אשמח לשיחת ייעוץ.\nשם: ${form.name}\nטלפון: ${form.phone}\nנושא: ${topic}`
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
        השאירו פרטים ואחזור אליכם - ללא עלות וללא התחייבות.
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
        {/* תפריט נושאים מותאם (כהה) - לא ה-select הלבן של המכשיר */}
        <div className="relative mt-2.5">
          <button
            type="button"
            onClick={() => setTopicOpen((o) => !o)}
            className="flex w-full items-center justify-between rounded-xl border border-white/25 bg-white/15 px-4 py-2 text-[16px] text-white outline-none transition-colors focus:border-brand md:py-2.5 md:text-sm"
            aria-haspopup="listbox"
            aria-expanded={topicOpen}
          >
            <span>{form.topic}</span>
            <svg viewBox="0 0 24 24" className={`h-4 w-4 shrink-0 transition-transform ${topicOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
          </button>
          {topicOpen && (
            <ul
              className="absolute z-10 mt-1.5 max-h-60 w-full overflow-auto rounded-xl border border-white/15 bg-ink/95 p-1 shadow-pop backdrop-blur-xl"
              role="listbox"
            >
              {TOPICS.map((t) => (
                <li key={t} role="option" aria-selected={form.topic === t}>
                  <button
                    type="button"
                    onClick={() => { setForm({ ...form, topic: t }); setTopicOpen(false) }}
                    className={`block w-full rounded-lg px-3 py-2 text-right text-[15px] transition-colors ${
                      form.topic === t ? 'bg-brand font-bold text-white' : 'text-white/85 hover:bg-white/10'
                    }`}
                  >
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {/* "אחר" מפעיל תיבת הקלדה חופשית - המקום שמור מראש, הכרטיס לא משנה גודל */}
        <input
          type="text"
          required={form.topic === 'אחר'}
          disabled={form.topic !== 'אחר'}
          value={form.other}
          onChange={(e) => setForm({ ...form, other: e.target.value })}
          className={`mt-2.5 w-full rounded-xl border bg-white/15 px-4 py-2 text-[16px] text-white outline-none transition-all placeholder:text-white/40 focus:border-brand md:py-2.5 md:text-sm ${
            form.topic === 'אחר' ? 'border-brand/50 opacity-100' : 'pointer-events-none border-white/10 opacity-30'
          }`}
          placeholder={form.topic === 'אחר' ? 'ספרו לי בקצרה במה מדובר...' : 'לבחירת "אחר" - פירוט חופשי'}
          aria-label="פירוט הנושא"
        />
        <button type="submit" className="btn-primary mt-3 w-full !py-2.5 !text-sm md:mt-4 md:!py-3 md:!text-base">
          דברו איתי 💬
        </button>
      </form>

      <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs text-white/70">
        <a href="tel:0523770476" className="transition-colors hover:text-brand-light">052-3770476</a>
        <a href="mailto:carmit4u2@gmail.com" className="transition-colors hover:text-brand-light">carmit4u2@gmail.com</a>
      </div>
      <a
        href="https://avisx-director.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 block text-center text-[10px] text-white/35 transition-colors hover:text-white/60"
      >
        האתר נבנה על ידי AvisX Director
      </a>
    </div>
  )

  return (
    <section id="contact" ref={ref} className="relative min-h-screen scroll-mt-28">
      {/* פרק אחרון: הגינה בלילה - מתנגנת חיה בלופ */}
      <RoomVideo src="/videos/jF_garden_loop.mp4" veil="rgba(26,26,28,0.25)" mode="play" />

      {/* דסקטופ: הכרטיס צמוד לפינה התחתונה. מובייל: הזמנה + כפתור - הגינה נשארת הכוכבת */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-end px-6 pb-14 pt-24 md:justify-end md:pb-12">
        {IS_MOBILE ? (
          <div className="cta-fade w-full text-center" style={{ textShadow: '0 2px 14px rgba(0,0,0,0.75)' }}>
            <h2 className="text-[1.8rem] font-black leading-tight text-white">
              הכל מתחיל <span className="text-brand">בשיחה אחת.</span>
            </h2>
            <p className="mt-2 text-[15px] font-medium text-white/95">שיחת ייעוץ ראשונה - ללא עלות וללא התחייבות.</p>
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
          // scale מהתחתית - הכרטיס יושב למטה ולא מטפס עד סרגל הניווט
          <div className="cta-fade w-full max-w-sm origin-bottom md:scale-[0.8]">{formCard}</div>
        )}
      </div>

      {/* מובייל: הטופס כחלון צף מעל הדף - נסגר רק ב-X (לא במגע בחוץ,
          כדי שסגירת המקלדת לא תעיף את הטופס באמצע מילוי) */}
      {IS_MOBILE && openForm && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center bg-ink/60 px-5 backdrop-blur-sm">
          {formCard}
        </div>
      )}
    </section>
  )
}
