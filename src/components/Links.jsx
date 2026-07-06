import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import RoomVideo from './RoomVideo.jsx'
import Tilt from './Tilt.jsx'
import useStickyFade from '../hooks/useStickyFade.js'

gsap.registerPlugin(ScrollTrigger)

const links = [
  {
    title: 'מחשבון זכאות מדינה',
    desc: 'בדקו את זכאותכם לסיוע ממשלתי — המחשבון האישי שלי',
    url: 'https://app.wisecard.co.il/zakaut/carmitskajo',
  },
  {
    title: 'מחשבון משכנתא',
    desc: 'חשבו החזר חודשי ותמהיל — המחשבון האישי שלי',
    url: 'https://app.wisecard.co.il/calc/carmitskajo',
  },
  {
    title: 'השוואת ריביות משכנתא — בנק ישראל',
    desc: 'הנתונים הרשמיים של הריביות הממוצעות בכל הבנקים',
    url: 'https://www.boi.org.il/information/bank-paymnts/financial-education/campaigns/boi-equator/mortgage/',
  },
  {
    title: 'מחשבון מס רכישה — רשות המיסים',
    desc: 'בדקו כמה מס רכישה תשלמו על הדירה',
    url: 'https://www.gov.il/he/service/purchase-tax-calculator',
  },
  {
    title: 'נסח טאבו — רשות מקרקעי ישראל',
    desc: 'הזמנת נסח רישום מקרקעין אונליין',
    url: 'https://www.gov.il/he/service/land_registration_extract',
  },
  {
    title: 'בדיקת זכאות לסיוע בדיור',
    desc: 'משרד הבינוי והשיכון — תוכניות סיוע וזכאות',
    url: 'https://www.gov.il/he/departments/ministry_of_construction_and_housing',
  },
  {
    title: 'מדד המחירים לצרכן — הלמ"ס',
    desc: 'המדד שמשפיע על המסלולים הצמודים שלכם',
    url: 'https://www.cbs.gov.il/he/subjects/Pages/%D7%9E%D7%93%D7%93-%D7%94%D7%9E%D7%97%D7%99%D7%A8%D7%99%D7%9D-%D7%9C%D7%A6%D7%A8%D7%9B%D7%9F.aspx',
  },
  {
    title: 'המפקח על הבנקים — פניות הציבור',
    desc: 'זכויות הלווים מול המערכת הבנקאית',
    url: 'https://www.boi.org.il/information/public-enquiries-unit/',
  },
]

export default function Links() {
  const ref = useRef(null)
  const innerRef = useRef(null)
  useStickyFade(ref, innerRef)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.lnk-fade',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: ref.current, start: 'top 75%' },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section id="links" ref={ref} className="relative min-h-[276vh] scroll-mt-28 md:min-h-[220vh]">
      {/* פרק 5 במסע: מחדר השינה אל דלתות הגינה */}
      <RoomVideo src="/videos/jE_garden.mp4" veil="rgba(26,26,28,0.55)" />
      {/* התוכן נצמד למרכז המסך ונמוג אחרי אמצע הסקשן (בדסקטופ) */}
      <div ref={innerRef} className="relative z-10 flex min-h-screen w-full items-center px-6 py-24 md:sticky md:top-0 md:py-0">
      <div className="mx-auto w-full max-w-6xl">
        <div className="text-center">
          <span className="lnk-fade text-sm font-bold uppercase tracking-widest text-brand-light">
            כלים וקישורים שימושיים
          </span>
          <h2 className="lnk-fade mt-4 text-3xl font-black leading-tight text-white md:text-5xl">
            כל מה שצריך, במקום אחד.
          </h2>
        </div>

        {/* במובייל: מדף אופקי נגלל; בדסקטופ: רשת */}
        <div className="-mx-6 mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-6 pb-2 sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
          {links.map((l) => (
            <Tilt
              as="a"
              key={l.title}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lnk-fade group flex w-72 shrink-0 snap-center items-start justify-between gap-4 rounded-[1.5rem] border border-white/15 bg-white/[0.07] p-5 shadow-card backdrop-blur-sm sm:w-auto sm:shrink sm:rounded-[2rem] sm:bg-white/10 sm:p-7 sm:backdrop-blur-xl"
            >
              <span>
                <span className="block font-extrabold leading-snug text-white group-hover:text-brand-light">
                  {l.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-white/70">{l.desc}</span>
              </span>
              <span
                className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15 text-brand-light transition-all duration-300 group-hover:-translate-x-1 group-hover:bg-brand group-hover:text-white"
                aria-hidden="true"
              >
                ←
              </span>
            </Tilt>
          ))}
        </div>
      </div>
      </div>
    </section>
  )
}
