export function Nav({ t, lang, setLang }) {
  return (
    <nav className="nav">
      <div className="nav__inner">
        <a href="#top" className="brand" aria-label="Tacos León, home">
          <span className="brand__badge" aria-hidden="true">TL</span>
          <span className="brand__name">TACOS <span className="gold">LEÓN</span></span>
        </a>
        <div className="nav__links">
          <a href="#menu">{t.nav.menu}</a>
          <a href="#plan">{t.nav.plan}</a>
          <a href="#gallery">{t.nav.events}</a>
          <a href="#faq">{t.nav.faq}</a>
          <div className="lang" role="group" aria-label={t.langLabel}>
            {['en', 'es'].map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                className={lang === code ? 'is-on' : ''}
                onClick={() => setLang(code)}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <a href="#book" className="btn btn--gold btn--sm">{t.nav.book}</a>
        </div>
      </div>
    </nav>
  )
}
