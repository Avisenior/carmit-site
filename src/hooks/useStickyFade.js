import { useEffect } from 'react'
import { onAnyScroll } from '../lib/smoothScroll.js'

// אפקט הכרטיסיות של המסע - הכול מונע גלילה בלבד (שום דבר לא זז לבד):
// mode="zoom" (ברירת מחדל): הכרטיסיה נכנסת מבפנים כלפי חוץ עם הגלילה
//   (סקייל + עלייה קלה אל מרכז המסך), ננעלת במרכז, ואז מתפוגגת כמו ב-HERO.
// mode="fade": כניסה/יציאה בדהייה בלבד (שיתופי פעולה - נשאר כמו שאושר).
// אם התוכן גבוה מהמסך - זרימה רגילה כדי שלא ייחתך.
export default function useStickyFade(sectionRef, innerRef, { start = 0.55, span = 0.25, mode = 'zoom', enterStart = 0.5, mobileEnterProgress = null, staticMobile = false } = {}) {
  useEffect(() => {
    const el = innerRef.current
    const sec = sectionRef.current
    if (!el || !sec) return

    // staticMobile: במובייל משאירים את התוכן בזרימה רגילה (בלי fixed/fade/zoom).
    // מנגנון ה-fixed שביר ב-iOS (סרגל הכתובת משנה את חלון הראות והתוכן נעלם) -
    // לסקשנים קריטיים עדיף רינדור רגיל שנראה תמיד.
    if (staticMobile && window.matchMedia('(max-width: 767px)').matches) {
      el.style.position = ''
      el.style.opacity = ''
      el.style.visibility = ''
      el.style.transform = ''
      el.style.height = ''
      return
    }

    // האם התוכן גולש מקופסת המסך של עצמו? (השוואה ל-innerHeight נשברת ב-iOS -
    // סרגל הכתובות מקטין אותו מתחת ל-100vh והאפקט היה מכבה את עצמו במכשיר אמיתי)
    const fits = el.scrollHeight <= el.clientHeight + 8
    if (!fits) {
      el.style.opacity = ''
      el.style.visibility = ''
      return
    }

    el.style.position = 'fixed'
    el.style.top = '0'
    el.style.left = '0'
    el.style.right = '0'
    el.style.height = '100vh'
    el.style.height = '100dvh'
    el.style.willChange = 'transform, opacity'

    const isMobileEnv = window.matchMedia('(max-width: 767px)').matches
    const clamp = (v) => Math.max(0, Math.min(1, v))
    const onScroll = () => {
      const r = sec.getBoundingClientRect()
      const vh = window.innerHeight
      const total = r.height - vh
      const p = total > 0 ? -r.top / total : 0
      // כניסה בזמן שהכרטיסיה מגיעה: מתחילה כש-enterStart מהסקשן על המסך (אחרי
      // שהקודמת כבר נמוגה - בלי חפיפת כיתובים), מסתיימת כשהוא ממלא אותו.
      // mobileEnterProgress=[start,span]: במובייל הכניסה לפי התקדמות הסקשן עצמו
      // (למשל "מי אני" - הכיתוב נכנס רק כשהזום אל הבית כבר רץ).
      const arrival = 1 - r.top / vh
      const mep = isMobileEnv && mobileEnterProgress
      const enter = mep
        ? clamp((p - mobileEnterProgress[0]) / mobileEnterProgress[1])
        : clamp((arrival - enterStart) / (1 - enterStart))
      const exit = p < start ? 0 : clamp((p - start) / span)
      const o = Math.min(enter, 1 - exit)
      el.style.opacity = o
      el.style.visibility = o <= 0.01 ? 'hidden' : 'visible'
      el.style.pointerEvents = o < 0.5 ? 'none' : ''
      if (mode === 'zoom') {
        // מבפנים כלפי חוץ: צומח מ-88% ועולה 70px אל המרכז, צמוד לגלילה
        const ty = (1 - enter) * 70
        const sc = 0.88 + enter * 0.12 + exit * 0.05
        el.style.transform = `translateY(${ty}px) scale(${sc.toFixed(4)})`
      }
    }
    onScroll()
    const off = onAnyScroll(onScroll)
    return off
  }, [sectionRef, innerRef, start, span, mode, enterStart, mobileEnterProgress, staticMobile])
}
