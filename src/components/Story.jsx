import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { IMAGES } from '../content.js'

export function Story({ t }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  // Photo drifts slower than the page for a parallax feel
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40])
  const s = t.story

  return (
    <section ref={ref} className="section story">
      <Reveal className="story__media">
        <div className="story__frame">
          <motion.img src={IMAGES.trompo} alt={s.alt} style={{ y, scale: 1.12 }} loading="lazy" />
        </div>
        <div className="sticker">EST.<br />2015</div>
      </Reveal>
      <Reveal className="story__text" delay={0.1}>
        <p className="label">{s.label}</p>
        <h2 className="display display--xl">
          {s.title1}<br /><span className="gold-text">{s.title2}</span>
        </h2>
        <p className="lead">{s.body}</p>
        <ul className="chips">
          {s.chips.map((c) => <li key={c}>{c}</li>)}
        </ul>
      </Reveal>
    </section>
  )
}
