import { Reveal } from './Reveal.jsx'
import { IconSwap } from './IconSwap.jsx'
import { IMAGES } from '../content.js'

export function Toppings({ t, off, toggle }) {
  const tp = t.toppings
  const onCount = tp.items.length - off.size
  return (
    <section className="band-gold">
      <div className="section toppings">
        <Reveal className="toppings__text">
          <p className="label label--dark">{tp.label}</p>
          <h2 className="display">{tp.title}</h2>
          <p className="lead lead--dark">{tp.body}</p>
          <div className="chip-buttons">
            {tp.items.map((name, i) => {
              const on = !off.has(i)
              return (
                <button key={i} type="button" aria-pressed={on} className={on ? 'is-on' : ''} onClick={() => toggle(i)}>
                  <IconSwap on={on} />
                  {name}
                </button>
              )
            })}
          </div>
          <p className="mono-strong" aria-live="polite">{tp.count(onCount)}</p>
        </Reveal>
        <Reveal className="toppings__media" delay={0.1}>
          <img src={IMAGES.toppings} alt={tp.alt} loading="lazy" />
        </Reveal>
      </div>
    </section>
  )
}
