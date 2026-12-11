import { Reveal } from './Reveal.jsx'
import { BUSINESS } from '../content.js'

const Icon = ({ children }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F5B82E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)

export function Social() {
  return (
    <div className="social">
      <a href={BUSINESS.instagram.url} className="pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></svg>
        {BUSINESS.instagram.handle}
      </a>
      <a href={BUSINESS.tiktok.url} className="pill">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.5 2.6 2.4 4.4 5 4.6" /></svg>
        {BUSINESS.tiktok.handle}
      </a>
    </div>
  )
}

export function Visit({ t }) {
  const v = t.visit
  return (
    <section className="section">
      <Reveal className="visit">
        <div className="visit__text">
          <p className="label">{v.label}</p>
          <h2 className="display display--md">{v.title}</h2>
          <p className="lead">{v.body}</p>
          <a href={BUSINESS.mapsUrl} className="btn btn--gold">{v.directions} →</a>
        </div>
        <ul className="visit__facts">
          <li><Icon><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></Icon><a href={BUSINESS.mapsUrl}>{BUSINESS.address}</a></li>
          <li><Icon><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></Icon>{v.open}</li>
          <li><Icon><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></Icon>{v.pay}</li>
          <li><Social /></li>
        </ul>
      </Reveal>
    </section>
  )
}
