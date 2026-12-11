import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { IconSwap } from './IconSwap.jsx'
import { EASE } from './motion-presets.js'
import { BUSINESS } from '../content.js'

const swap = {
  initial: { opacity: 0, y: 12, filter: 'blur(4px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, y: -12, filter: 'blur(4px)', transition: { duration: 0.15, ease: EASE } },
}

export function Planner({ t, plan }) {
  const p = t.plan
  const { pkg, setPkg, guests, setGuests, addons, toggleAddon, topCount, addonText } = plan
  const fiesta = pkg === 'fiesta'
  const pkgName = p.packages.find((x) => x.id === pkg)?.name

  return (
    <section id="plan" className="section">
      <Reveal className="section__head center">
        <p className="label">{p.label}</p>
        <h2 className="display">{p.title}</h2>
      </Reveal>

      <div className="planner">
        <div className="planner__main">
          <div className="pkg-grid" role="radiogroup" aria-label={p.ticket.pkg}>
            {p.packages.map((x) => {
              const on = x.id === pkg
              return (
                <motion.button
                  key={x.id}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  className={`pkg ${on ? 'is-on' : ''}`}
                  onClick={() => setPkg(x.id)}
                  animate={{ y: on ? -6 : 0 }}
                  whileHover={{ y: on ? -6 : -3 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  <span className="pkg__tag">{x.tag}</span>
                  <span className="pkg__name">{x.name}</span>
                  <span className="pkg__desc">{x.desc}</span>
                </motion.button>
              )
            })}
          </div>

          <div className="panel">
            <div className="panel__row">
              <label htmlFor="guests">{p.guests}</label>
              <motion.span key={guests} className="guests-num" initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease: EASE }}>
                {guests}
              </motion.span>
            </div>
            <input id="guests" type="range" min="25" max="400" step="5" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
            <div className="scale" aria-hidden="true"><span>25</span><span>100</span><span>200</span><span>300</span><span>400</span></div>
          </div>

          <div>
            <h3 className="small-title">{p.addons}</h3>
            <AnimatePresence mode="wait" initial={false}>
              {fiesta ? (
                <motion.p key="included" className="note-gold" {...swap}>{p.fiestaIncluded}</motion.p>
              ) : (
                <motion.div key="addons" className="addon-grid" {...swap}>
                  {p.addonItems.map((name, i) => (
                    <button key={name} type="button" aria-pressed={addons.has(i)} className={`addon ${addons.has(i) ? 'is-on' : ''}`} onClick={() => toggleAddon(i)}>
                      <IconSwap on={addons.has(i)} />
                      {name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <p className="muted small">{p.note}</p>
        </div>

        <aside className="ticket" aria-live="polite">
          <div className="ticket__brand">TACOS LEÓN</div>
          <div className="ticket__sub">{p.ticket.sub}</div>
          <dl className="ticket__rows">
            <div><dt>{p.ticket.pkg}</dt><dd>{pkgName}</dd></div>
            <div><dt>{p.ticket.guests}</dt><dd>{guests}</dd></div>
            <div><dt>{p.ticket.tops}</dt><dd>{topCount}/9</dd></div>
            <div><dt>{p.ticket.addons}</dt><dd>{fiesta ? p.ticket.included : (addonText || p.ticket.none)}</dd></div>
          </dl>
          <div className="ticket__contact">
            <strong>{p.ticket.pricing}</strong>
            <span>{BUSINESS.phone}</span>
            <span>{BUSINESS.email}</span>
            <a href={BUSINESS.instagram.url}>{BUSINESS.instagram.handle}</a>
          </div>
          <a href="#book" className="btn btn--dark btn--block">{p.ticket.cta}</a>
        </aside>
      </div>
    </section>
  )
}
