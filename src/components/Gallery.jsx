import { motion } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { EASE } from './motion-presets.js'

export function Gallery({ t }) {
  const g = t.gallery
  return (
    <section id="gallery" className="gallery">
      <Reveal className="section section--flush gallery__head">
        <div>
          <p className="label">{g.label}</p>
          <h2 className="display">{g.title}</h2>
        </div>
        <span className="mono muted">{g.hint} →</span>
      </Reveal>
      <ul className="strip" aria-label={g.title}>
        {g.items.map((item, i) => (
          <motion.li
            key={item.img + i}
            className="strip__item"
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '0px -40px 0px 0px' }}
            transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 4) * 0.08 }}
          >
            <figure>
              <img src={item.img} alt={item.alt} loading="lazy" />
              <figcaption>{item.cap}</figcaption>
            </figure>
          </motion.li>
        ))}
      </ul>
    </section>
  )
}
