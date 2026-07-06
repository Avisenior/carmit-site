import { useEffect, useState } from 'react'

// כפתור חזרה לראש הדף — מופיע אחרי גלילה של מסך, מעל כפתור הוואטסאפ
export default function TopButton() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="חזרה לראש הדף"
      className={`fixed bottom-24 right-6 z-[95] flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-ink/85 text-brand-light shadow-pop backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-brand ${
        show ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M12 19V5M5 12l7-7 7 7" />
      </svg>
    </button>
  )
}
