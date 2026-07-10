import { useEffect, useRef } from 'react'

// סמן מותאם בשפה של כרמית: נקודה כתומה + טבעת שרודפת אחריה ברכות.
// הטבעת גדלה מעל קישורים וכפתורים. פעיל רק בעכבר אמיתי (לא מגע).
// במכשירי מגע הרכיב לא מרונדר בכלל - שלא תופיע נקודה תקועה בשום תרחיש.
const IS_TOUCH =
  typeof window !== 'undefined' &&
  ('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.matchMedia('(pointer: coarse)').matches)

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // רק עכבר אמיתי: גם pointer:fine וגם hover, ובלי שום יכולת מגע -
    // אחרת iOS (למשל עם AssistiveTouch) מצייר נקודה כתומה תקועה במקום המגע האחרון
    if (IS_TOUCH || !window.matchMedia('(pointer: fine) and (hover: hover)').matches) return

    document.documentElement.classList.add('custom-cursor')
    const dot = dotRef.current
    const ring = ringRef.current
    let mx = -100
    let my = -100
    let rx = -100
    let ry = -100
    let raf

    const onMove = (e) => {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate(${mx}px, ${my}px)`
      // חשיפה רק אחרי תנועה אמיתית - בלי נקודה תקועה במכשירי מגע
      dot.parentElement.classList.add('cursor-live')
    }
    const onOver = (e) => {
      const interactive = e.target.closest('a, button, [role="button"], input, select, textarea, label')
      ring.classList.toggle('cursor-ring-active', !!interactive)
    }
    const tick = () => {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(tick)

    return () => {
      document.documentElement.classList.remove('custom-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (IS_TOUCH) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[200] hidden [@media(pointer:fine)_and_(hover:hover)]:block" aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
