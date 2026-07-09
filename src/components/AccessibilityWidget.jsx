import { useEffect, useState } from 'react'

// ווידג'ט נגישות לפי דרישות תקן ישראלי 5568 / WCAG AA:
// הגדלת טקסט, ניגודיות, עצירת אנימציות ווידאו, הדגשת קישורים.
// ההעדפות נשמרות ב-localStorage ומוחלות כ-class על <html>.
const OPTIONS = [
  { key: 'a11y-font1', label: 'טקסט מוגדל', exclusiveWith: 'a11y-font2' },
  { key: 'a11y-font2', label: 'טקסט מוגדל מאוד', exclusiveWith: 'a11y-font1' },
  { key: 'a11y-contrast', label: 'ניגודיות גבוהה' },
  { key: 'a11y-noanim', label: 'עצירת אנימציות ותנועה' },
  { key: 'a11y-links', label: 'הדגשת קישורים' },
]

const STORAGE = 'carmit-a11y'

export default function AccessibilityWidget() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState([])

  // טעינת העדפות שמורות + כיבוד prefers-reduced-motion של מערכת ההפעלה
  useEffect(() => {
    let saved = []
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE) || '[]')
    } catch {
      saved = []
    }
    if (
      !saved.includes('a11y-noanim') &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      saved.push('a11y-noanim')
    }
    apply(saved)
  }, [])

  const apply = (keys) => {
    OPTIONS.forEach((o) => document.documentElement.classList.toggle(o.key, keys.includes(o.key)))
    setActive(keys)
    try {
      localStorage.setItem(STORAGE, JSON.stringify(keys))
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new CustomEvent('a11y:change', { detail: { noanim: keys.includes('a11y-noanim') } }))
  }

  const toggle = (key) => {
    const opt = OPTIONS.find((o) => o.key === key)
    let next = active.includes(key) ? active.filter((k) => k !== key) : [...active, key]
    if (opt?.exclusiveWith) next = next.filter((k) => k !== opt.exclusiveWith || k === key)
    apply(next)
  }

  return (
    <>
      {/* כפתור נגישות צף - צד שמאל למטה */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="פתיחת תפריט נגישות"
        aria-expanded={open}
        className="fixed bottom-6 left-6 z-[110] flex h-12 w-12 items-center justify-center rounded-full bg-[#1E5AA8] text-white shadow-pop transition-transform duration-300 hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-current" aria-hidden="true">
          <circle cx="12" cy="4.5" r="2" />
          <path d="M12 8c-2.8 0-5.2-.6-6.5-1l-.5 1.9c1.3.4 3 .8 5 1v3l-1.8 6.6 1.9.5 1.7-6h.4l1.7 6 1.9-.5L14 12.9v-3c2-.2 3.7-.6 5-1l-.5-1.9C17.2 7.4 14.8 8 12 8z" />
        </svg>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="הגדרות נגישות"
          className="fixed bottom-20 left-6 z-[110] w-64 rounded-2xl border border-white/15 bg-ink/95 p-4 text-white shadow-pop backdrop-blur-xl"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-extrabold">התאמות נגישות</h2>
            <button
              onClick={() => setOpen(false)}
              aria-label="סגירת תפריט נגישות"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-lg leading-none hover:bg-white/20"
            >
              ×
            </button>
          </div>

          <ul className="space-y-1.5">
            {OPTIONS.map((o) => {
              const on = active.includes(o.key)
              return (
                <li key={o.key}>
                  <button
                    onClick={() => toggle(o.key)}
                    aria-pressed={on}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                      on ? 'bg-brand text-white' : 'bg-white/10 hover:bg-white/20'
                    }`}
                  >
                    <span>{o.label}</span>
                    <span aria-hidden="true">{on ? '✓' : ''}</span>
                  </button>
                </li>
              )
            })}
          </ul>

          <button
            onClick={() => apply([])}
            className="mt-3 w-full rounded-xl border border-white/25 px-3 py-2 text-sm font-medium hover:bg-white/10"
          >
            איפוס התאמות
          </button>

          <a
            href="/accessibility.html"
            className="mt-2 block text-center text-xs text-brand-light underline"
          >
            הצהרת נגישות מלאה
          </a>
        </div>
      )}
    </>
  )
}
