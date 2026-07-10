import { useEffect, useRef, useState } from 'react'

// מוזיקת רקע עדינה + כפתור קול קטן. כבוי כברירת מחדל (דפדפנים חוסמים autoplay עם
// קול). הדלקה ידנית עם fade רך, שמירת בחירה, עצירה בטאב מוסתר, וכיבוד "עצירת
// אנימציות" בנגישות. ממוקם משמאל לכפתור הוואטסאפ - קטן ולא מפריע.
const BASE = import.meta.env.BASE_URL
const VOL = 0.32
const KEY = 'carmit-sound'
// iOS לא מאפשר שינוי volume מקוד (נעול על 1) - ה-fade לא מתכנס וה-pause לא מגיע.
// במגע: בלי fade, הפעלה/עצירה מיידית.
const IS_TOUCH = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export default function SoundToggle() {
  const audioRef = useRef(null)
  const fadeRaf = useRef(0)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    let alive = true

    const fadeTo = (target, done) => {
      // במגע (iOS): volume נעול - בלי fade, ישר ליעד
      if (IS_TOUCH) {
        try { audio.volume = target } catch {}
        done && done()
        return
      }
      cancelAnimationFrame(fadeRaf.current)
      const step = () => {
        const d = target - audio.volume
        if (Math.abs(d) < 0.02) {
          audio.volume = Math.max(0, Math.min(1, target))
          done && done()
          return
        }
        audio.volume = Math.max(0, Math.min(1, audio.volume + d * 0.08))
        fadeRaf.current = requestAnimationFrame(step)
      }
      step()
    }

    const play = () => {
      audio.volume = 0
      audio
        .play()
        .then(() => {
          if (!alive) return
          setOn(true)
          fadeTo(VOL)
          try { localStorage.setItem(KEY, '1') } catch {}
        })
        .catch(() => setOn(false))
    }
    const stop = (remember = true) => {
      setOn(false)
      fadeTo(0, () => audio.pause())
      if (remember) { try { localStorage.setItem(KEY, '0') } catch {} }
    }

    // חשיפה דרך ה-DOM כדי שהכפתור (למטה) יוכל לקרוא, בלי לנהל state מורכב
    audio._play = play
    audio._stop = stop

    const onVisChange = () => {
      const isOn = audio.dataset.on === '1'
      if (document.hidden && isOn) audio.pause()
      else if (!document.hidden && isOn) audio.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', onVisChange)

    const onA11y = (e) => {
      if (e.detail?.noanim && audio.dataset.on === '1') stop(false)
    }
    window.addEventListener('a11y:change', onA11y)

    // מי שהדליק בעבר - מנסים לחדש אחרי המגע/קליק הראשון (בגלל חסימת autoplay)
    let cleanupResume = () => {}
    try {
      if (localStorage.getItem(KEY) === '1') {
        const resume = () => {
          play()
          cleanupResume()
        }
        const opts = { once: true }
        window.addEventListener('pointerdown', resume, opts)
        window.addEventListener('keydown', resume, opts)
        cleanupResume = () => {
          window.removeEventListener('pointerdown', resume)
          window.removeEventListener('keydown', resume)
        }
      }
    } catch {}

    return () => {
      alive = false
      cancelAnimationFrame(fadeRaf.current)
      document.removeEventListener('visibilitychange', onVisChange)
      window.removeEventListener('a11y:change', onA11y)
      cleanupResume()
    }
  }, [])

  // מסנכרן דגל על ה-audio (לשימוש מאזין ה-visibility) בכל שינוי מצב
  useEffect(() => {
    if (audioRef.current) audioRef.current.dataset.on = on ? '1' : '0'
  }, [on])

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return
    if (on) audio._stop()
    else audio._play()
  }

  return (
    <>
      <audio ref={audioRef} src={`${BASE}audio/carmit-theme.mp3`} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={on}
        aria-label={on ? 'כיבוי מוזיקת רקע' : 'הפעלת מוזיקת רקע'}
        title={on ? 'כיבוי מוזיקה' : 'מוזיקת רקע'}
        className={`fixed bottom-6 right-24 z-[95] flex h-11 w-11 items-center justify-center rounded-full shadow-pop transition-all duration-300 hover:scale-110 ${
          on
            ? 'border border-brand/40 bg-brand text-white'
            : 'border border-white/20 bg-ink/70 text-white/75 backdrop-blur-md hover:text-white'
        }`}
      >
        {on ? (
          // מנגן: רמקול + גלים
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" />
            <path d="M16 9a3 3 0 010 6" />
            <path d="M18.5 7a6 6 0 010 10" />
          </svg>
        ) : (
          // כבוי: רמקול מושתק
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" />
            <path d="M17 9l4 6M21 9l-4 6" />
          </svg>
        )}
      </button>
    </>
  )
}
