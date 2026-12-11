import { useEffect, useState } from 'react'
import { COPY, BUSINESS } from './content.js'
import { Nav } from './components/Nav.jsx'
import { Hero } from './components/Hero.jsx'
import { Meats } from './components/Meats.jsx'
import { Story } from './components/Story.jsx'
import { Toppings } from './components/Toppings.jsx'
import { Planner } from './components/Planner.jsx'
import { Gallery } from './components/Gallery.jsx'
import { Visit } from './components/Visit.jsx'
import { Faq } from './components/Faq.jsx'
import { Booking } from './components/Booking.jsx'

const toggleIn = (set, i) => {
  const next = new Set(set)
  next.has(i) ? next.delete(i) : next.add(i)
  return next
}

function initialLang() {
  const saved = typeof localStorage !== 'undefined' && localStorage.getItem('lang')
  if (saved === 'en' || saved === 'es') return saved
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en'
}

export default function App() {
  const [lang, setLang] = useState(initialLang)
  const [offTops, setOffTops] = useState(() => new Set())
  const [pkg, setPkg] = useState('trompo')
  const [guests, setGuests] = useState(100)
  const [addons, setAddons] = useState(() => new Set())
  const t = COPY[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    try { localStorage.setItem('lang', lang) } catch { /* private mode */ }
  }, [lang])

  const fiesta = pkg === 'fiesta'
  const pkgName = t.plan.packages.find((x) => x.id === pkg)?.name ?? ''
  const addonText = t.plan.addonItems.filter((_, i) => addons.has(i)).join(', ')
  const topCount = t.toppings.items.length - offTops.size
  const tops = t.toppings.items.filter((_, i) => !offTops.has(i)).join(', ')

  const summary = {
    guests,
    pkgName,
    fields: {
      package: pkgName,
      guests: String(guests),
      toppings: tops,
      addons: fiesta ? t.plan.ticket.included : (addonText || t.plan.ticket.none),
    },
  }

  return (
    <div className="page">
      <Nav t={t} lang={lang} setLang={setLang} />
      <main>
        <Hero t={t} />
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track"><span>{t.ticker}</span><span>{t.ticker}</span></div>
        </div>
        <Meats t={t} />
        <Story t={t} />
        <Toppings t={t} off={offTops} toggle={(i) => setOffTops((s) => toggleIn(s, i))} />
        <Planner
          t={t}
          plan={{ pkg, setPkg, guests, setGuests, addons, toggleAddon: (i) => setAddons((s) => toggleIn(s, i)), topCount, addonText }}
        />
        <Gallery t={t} />
        <Visit t={t} />
        <Faq t={t} />
        <Booking t={t} lang={lang} summary={summary} />
      </main>
      <footer className="footer">
        <span className="brand__name">TACOS <span className="gold">LEÓN</span></span>
        <span>{t.footer}</span>
        <span>{BUSINESS.instagram.handle} · {BUSINESS.tiktok.handle}</span>
      </footer>
    </div>
  )
}
