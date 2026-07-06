import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// "חלון" למסע בבית — תבנית sticky (fixed+clip-path שבור ב-iOS/מובייל!):
// העטיפה עצמה sticky בזרימה רגילה (margin-bottom שלילי מאפס את הגובה),
// והווידאו absolute בתוכה. אסור overflow:hidden על הסקשן.
// mode="scrub": הגלילה מזיזה את הזמן (top 15% → bottom 85%, seam-hold בתפרים).
// mode="play": הקליפ מתנגן בלופ כשהוא על המסך.
const IS_MOBILE = typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches
// תומך בפריסה תחת תת-נתיב (למשל /CARMIT) — הנתיבים נבנים לפי ה-base של Vite
const BASE = import.meta.env.BASE_URL.replace(/\/$/, '')

// iOS לא טוען דאטה של וידאו בלי מחוות משתמש (מתעלם מ-preload) —
// במגע הראשון על הדף: play+pause שקט לכל סרטוני הסקראב משחרר את הטעינה
const unlockQueue = new Set()
let unlockBound = false
function bindUnlock() {
  if (unlockBound || typeof window === 'undefined') return
  unlockBound = true
  const unlock = () => {
    unlockQueue.forEach((v) => {
      if (v.readyState >= 2) return
      const pr = v.play()
      if (pr) pr.then(() => v.pause()).catch(() => {})
    })
    unlockQueue.clear()
  }
  window.addEventListener('touchstart', unlock, { once: true, passive: true })
  window.addEventListener('pointerdown', unlock, { once: true, passive: true })
}

export default function RoomVideo({ src, veil = 'rgba(26, 26, 28, 0.45)', mode = 'scrub' }) {
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const fullSrc = BASE + src
  // במובייל — גרסה אנכית 9:16 קלה, לסקראב חלק ופריים מלא
  const mobileSrc = fullSrc.replace('.mp4', '_m.mp4')

  useEffect(() => {
    const v = videoRef.current
    const section = wrapRef.current.closest('section') || wrapRef.current.parentElement
    const noAnim = () => document.documentElement.classList.contains('a11y-noanim')

    // נגישות: במצב "עצירת אנימציות" הווידאו קופא על פריים סטטי
    const onA11y = (e) => {
      if (e.detail?.noanim) v.pause()
      else if (mode === 'play') v.play().catch(() => {})
    }
    window.addEventListener('a11y:change', onA11y)

    if (mode === 'play') {
      v.loop = true
      const io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !noAnim()) v.play().catch(() => {})
          else v.pause()
        },
        { rootMargin: '150px' },
      )
      io.observe(wrapRef.current)
      return () => {
        io.disconnect()
        window.removeEventListener('a11y:change', onA11y)
      }
    }

    // סקראב: בעיטת הפתיחה של iOS
    unlockQueue.add(v)
    bindUnlock()

    let target = 0
    let current = 0
    let raf
    let st

    const onMeta = () => {
      st = ScrollTrigger.create({
        trigger: section,
        start: 'top 15%',
        end: 'bottom 85%',
        onUpdate: (self) => {
          target = self.progress * Math.max(0, v.duration - 0.05)
        },
      })
      const tick = () => {
        if (noAnim()) {
          raf = requestAnimationFrame(tick)
          return
        }
        current += (target - current) * 0.16
        // בדיקת מוכנות ישירה בכל טיק (pitfall 3 — לא סומכים על אירועים בלבד).
        // iOS נחנק מהצפת seeks: לא שולחים seek חדש לפני שהקודם נגמר,
        // ומעדיפים fastSeek (מהיר; מדויק אצלנו כשכל פריים keyframe)
        if (v.readyState >= 2 && v.duration > 0 && !v.seeking && Math.abs(current - v.currentTime) > 0.005) {
          try {
            if (v.fastSeek) v.fastSeek(current)
            else v.currentTime = current
          } catch {
            /* עדיין נטען */
          }
        }
        raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }

    if (v.readyState >= 1) onMeta()
    else v.addEventListener('loadedmetadata', onMeta, { once: true })

    return () => {
      cancelAnimationFrame(raf)
      if (st) st.kill()
      unlockQueue.delete(v)
      v.removeEventListener('loadedmetadata', onMeta)
      window.removeEventListener('a11y:change', onA11y)
    }
  }, [mode])

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none sticky top-0 z-0 -mb-[100vh] h-screen w-full"
      aria-hidden="true"
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        muted
        playsInline
        preload={IS_MOBILE ? 'metadata' : 'auto'}
      >
        {IS_MOBILE && <source src={mobileSrc} type="video/mp4" />}
        <source src={fullSrc} type="video/mp4" />
      </video>
      <div className="absolute inset-0" style={{ background: veil }} />
    </div>
  )
}
