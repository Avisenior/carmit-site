import { useEffect, useState } from 'react'
import RoofLogo from './RoofLogo.jsx'
import { onAnyScroll } from '../lib/smoothScroll.js'

const links = [
  { href: '#about', label: 'מי אני' },
  { href: '#banks', label: 'שיתופי פעולה' },
  { href: '#services', label: 'שירותים' },
  { href: '#testimonials', label: 'המלצות' },
  { href: '#links', label: 'קישורים' },
  { href: '#contact', label: 'צור קשר' },
]

const WA = 'https://wa.me/972523770476?text=%D7%94%D7%99%D7%99%20%D7%9B%D7%A8%D7%9E%D7%99%D7%AA%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A9%D7%99%D7%97%D7%AA%20%D7%99%D7%99%D7%A2%D7%95%D7%A5'

// דסקטופ: בראש הדף בר מלא, בגלילה גלולה כהה קומפקטית (סגנון Wolverine).
// מובייל: בראש הדף בר מלא; בגלילה — רק כפתור המבורגר עגול בפינה.
// התפריט במובייל נפתח כחלון צף בתבנית של טופס צור-הקשר.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setPct(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    onScroll()
    const off = onAnyScroll(onScroll)
    return off
  }, [])

  // טבעת התקדמות — כמה מהמסע בבית כבר עברתם
  const R = 15
  const C = 2 * Math.PI * R
  const compact = scrolled

  return (
    <header className="pointer-events-none fixed top-0 z-50 w-full">
      {/* ===== הבר / הגלולה — בדסקטופ תמיד; במובייל רק בראש הדף ===== */}
      <div className={`flex w-full justify-center ${compact ? 'hidden md:flex' : ''}`}>
        <div
          className={`pointer-events-auto transition-all duration-700 [transition-timing-function:cubic-bezier(0.32,0.72,0,1)] ${
            compact
              ? 'mt-3 w-auto max-w-[94vw] rounded-full bg-ink/90 px-3 py-1.5 shadow-pop backdrop-blur-xl'
              : 'mt-0 w-full rounded-none bg-transparent px-6 py-5 md:px-12'
          }`}
        >
          <nav className="flex items-center justify-between gap-3" aria-label="ניווט ראשי">
            {/* לוגו — צד ימין; בראש הדף קו הגג יושב מעל השם, בגלולה נשאר רק הסמל */}
            <a href="#main" className={`flex ${compact ? 'items-center gap-2.5' : 'flex-col items-start gap-0'}`}>
              <RoofLogo className={`transition-all duration-700 ${compact ? 'h-7 w-11' : 'h-7 w-11 mr-2 -mb-1.5'}`} />
              <span
                className={`overflow-hidden whitespace-nowrap text-lg font-extrabold text-white transition-all duration-500 ${
                  compact ? 'hidden w-0 lg:hidden' : 'w-auto'
                }`}
              >
                כרמית סקג'יו
                <span className="mr-2 hidden text-sm font-medium text-white/60 sm:inline">
                  יועצת משכנתאות
                </span>
              </span>
            </a>

            {/* צד שמאל: תפריט + טבעת התקדמות + המבורגר */}
            <div className="flex items-center gap-1.5">
              <ul className={`hidden items-center lg:flex ${compact ? 'gap-0' : 'gap-1'}`}>
                {links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      className={`rounded-full font-medium text-white/85 transition-all duration-200 hover:-translate-y-[1px] hover:text-brand-light ${
                        compact ? 'px-2.5 py-1.5 text-sm' : 'px-4 py-2'
                      }`}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={WA}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`rounded-full bg-brand font-bold text-white shadow-lg transition-all duration-300 hover:scale-[1.03] ${
                      compact ? 'mr-1.5 px-4 py-1.5 text-sm' : 'mr-2 px-5 py-2.5'
                    }`}
                  >
                    שיחת ייעוץ חינם
                  </a>
                </li>
              </ul>

              {/* אחוז התקדמות במסע */}
              <div
                className="relative mr-1 hidden h-10 w-10 shrink-0 items-center justify-center sm:flex"
                aria-label={`התקדמות בדף: ${pct}%`}
                title={`${pct}% מהמסע`}
              >
                <svg viewBox="0 0 38 38" className="absolute inset-0 h-full w-full -rotate-90">
                  <circle cx="19" cy="19" r={R} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
                  <circle
                    cx="19" cy="19" r={R} fill="none" stroke="#E8813C" strokeWidth="3" strokeLinecap="round"
                    strokeDasharray={C} strokeDashoffset={C - (C * pct) / 100}
                    style={{ transition: 'stroke-dashoffset 0.2s linear' }}
                  />
                </svg>
                <span className="relative text-[10px] font-bold text-white">{pct}%</span>
              </div>

              <button
                className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
                onClick={() => setOpen(true)}
                aria-label="תפריט"
                aria-expanded={open}
              >
                <span className="h-0.5 w-6 bg-white" />
                <span className="h-0.5 w-6 bg-white" />
                <span className="h-0.5 w-6 bg-white" />
              </button>
            </div>
          </nav>
        </div>
      </div>

      {/* ===== מובייל בגלילה: המבורגר עגול בפינה + בועת אחוזי התקדמות מתחתיו ===== */}
      {compact && !open && (
        <>
          <button
            onClick={() => setOpen(true)}
            aria-label="תפריט"
            className="pointer-events-auto fixed left-4 top-3 z-50 flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full bg-ink/85 shadow-pop backdrop-blur-xl md:hidden"
          >
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
            <span className="h-0.5 w-5 bg-white" />
          </button>
          <div
            className="fixed left-[22px] top-[62px] z-50 flex h-8 w-8 items-center justify-center rounded-full bg-ink/70 text-[9px] font-bold text-brand-light backdrop-blur-md md:hidden"
            aria-label={`התקדמות בדף: ${pct}%`}
          >
            {pct}%
          </div>
        </>
      )}

      {/* ===== התפריט — חלון צף בתבנית טופס צור-הקשר ===== */}
      {open && (
        <div
          className="pointer-events-auto fixed inset-0 z-[140] flex items-center justify-center bg-ink/60 px-6 backdrop-blur-sm lg:hidden"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false) }}
        >
          <div className="w-full max-w-sm rounded-[2rem] border border-white/15 bg-ink/70 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RoofLogo className="h-8 w-14" stroke="#F5B98C" />
                <span className="text-xl font-black leading-snug text-white">
                  כרמית <span className="text-brand">סקג'יו</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="סגירת התפריט"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white"
              >
                ✕
              </button>
            </div>

            <ul className="mt-5">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl border-b border-white/10 px-2 py-3 text-[15px] font-medium text-white/90 active:bg-white/10 active:text-brand-light"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href={WA}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn-primary mt-5 block w-full !py-3 text-center !text-base"
            >
              שיחת ייעוץ חינם 💬
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
