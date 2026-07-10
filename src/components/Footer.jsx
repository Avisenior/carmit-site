import RoofLogo from './RoofLogo.jsx'

const nav = [
  { href: '#about', label: 'מי אני' },
  { href: '#banks', label: 'שיתופי פעולה' },
  { href: '#services', label: 'שירותים' },
  { href: '#testimonials', label: 'המלצות' },
  { href: '#links', label: 'קישורים' },
  { href: '#contact', label: 'צור קשר' },
]

// פוטר קומפקטי - שורה אחת של מותג + ניווט + קשר, בלי גוש אפור גבוה
export default function Footer() {
  return (
    <footer className="rounded-t-[2.5rem] bg-ink px-6 py-8 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <div className="flex items-center gap-3">
          <RoofLogo className="h-8 w-12" />
          <div>
            <span className="block text-lg font-extrabold leading-tight">כרמית סקג'יו</span>
            <span className="block text-xs text-white/60">משנה מסלול, בונה עתיד</span>
          </div>
          {/* נקודת סטטוס מהבהבת - דסקטופ בלבד. במובייל היא "דלפה" מעל הגינה
              בגלל ה--mb-[100vh] של וידאו צור-קשר שמושך את הפוטר כלפי מעלה. */}
          <span className="relative mr-2 hidden h-2 w-2 md:flex">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
          </span>
        </div>

        <nav aria-label="ניווט תחתון">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/70">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-brand-light">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5 text-sm text-white/70">
          <a href="tel:0523770476" className="transition-colors hover:text-brand-light">052-3770476</a>
          <a
            href="https://wa.me/972523770476"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-brand-light"
          >
            וואטסאפ 💬
          </a>
        </div>
      </div>

      <div className="mx-auto mt-5 max-w-6xl border-t border-white/10 pt-4 text-center text-xs text-white/40">
        © {new Date().getFullYear()} כרמית סקג'יו - ייעוץ משכנתאות · אין באמור ייעוץ פיננסי מחייב
        <span className="mx-2">·</span>
        <a href="/accessibility.html" className="underline transition-colors hover:text-brand-light">הצהרת נגישות</a>
        <span className="mx-2">·</span>
        <a href="/privacy.html" className="underline transition-colors hover:text-brand-light">מדיניות פרטיות</a>
      </div>
    </footer>
  )
}
