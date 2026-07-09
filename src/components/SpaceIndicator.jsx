import { useEffect, useState } from 'react'

// אינדיקטור חללים בסגנון Meridian - גלולת זכוכית קבועה בקצה השמאלי,
// נקודה לכל חלל בבית, ושם החלל הנוכחי מתחלף כשהגלילה עוברת חדר.
const spaces = [
  { id: 'hero', label: 'הבית' },
  { id: 'about', label: 'הכניסה' },
  { id: 'banks', label: 'השותפים' },
  { id: 'services', label: 'המטבח' },
  { id: 'testimonials', label: 'הסלון' },
  { id: 'links', label: 'חדר השינה' },
  { id: 'contact', label: 'הגינה' },
]

export default function SpaceIndicator() {
  const [active, setActive] = useState(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = spaces.findIndex((s) => s.id === e.target.id)
            if (idx >= 0) setActive(idx)
          }
        })
      },
      // רצועת אמצע המסך - הסקשן שחוצה אותה הוא הפעיל
      { rootMargin: '-45% 0px -45% 0px' },
    )
    spaces.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <nav
      className="fixed left-3 top-1/2 z-[80] hidden -translate-y-1/2 flex-col items-center gap-2.5 rounded-full border border-white/15 bg-ink/45 px-2 py-4 backdrop-blur-md md:left-5 md:flex"
      aria-label="ניווט בין חללי הבית"
    >
      {/* שם החלל הנוכחי - אנכי, דסקטופ בלבד */}
      <span
        className="mb-1.5 hidden text-[11px] font-bold tracking-[0.25em] text-white/85 md:block"
        style={{ writingMode: 'vertical-rl' }}
        key={active}
      >
        {spaces[active].label}
      </span>

      {spaces.map((s, i) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          title={s.label}
          className="group relative flex items-center"
        >
          <span
            className={`block rounded-full transition-all duration-500 ${
              i === active
                ? 'h-6 w-2 bg-brand shadow-[0_0_10px_rgba(232,129,60,0.7)]'
                : 'h-2 w-2 bg-white/40 group-hover:bg-brand-light'
            }`}
          />
        </a>
      ))}
    </nav>
  )
}
