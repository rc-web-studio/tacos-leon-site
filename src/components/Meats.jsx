import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { SPRING } from './motion-presets.js'

function TiltCard({ item, index }) {
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, SPRING)
  const sy = useSpring(py, SPRING)
  const rotateX = useTransform(sy, [0, 1], [7, -7])
  const rotateY = useTransform(sx, [0, 1], [-8, 8])
  const gx = useTransform(sx, (v) => `${Math.round(v * 100)}%`)
  const gy = useTransform(sy, (v) => `${Math.round(v * 100)}%`)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,224,138,0.28), transparent 55%)`

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => { px.set(0.5); py.set(0.5) }

  return (
    <Reveal className="tilt-wrap" delay={(index % 4) * 0.1}>
      <motion.article
        className="tilt"
        style={{ rotateX, rotateY }}
        whileHover={{ scale: 1.03 }}
        transition={{ type: 'spring', ...SPRING }}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
      >
        <img src={item.img} alt={item.alt} loading="lazy" />
        <motion.div className="tilt__glare" style={{ background: glare }} aria-hidden="true" />
        <div className="tilt__body">
          <span className="tag">{item.tag}</span>
          <h3>{item.name}</h3>
          <p>{item.desc}</p>
        </div>
      </motion.article>
    </Reveal>
  )
}

function SteamIcon() {
  return (
    <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="#F5B82E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 3c-1 1.5 1 2.5 0 4" /><path d="M12 3c-1 1.5 1 2.5 0 4" /><path d="M16 3c-1 1.5 1 2.5 0 4" />
      <path d="M3 11h18a9 9 0 0 1-18 0z" />
    </svg>
  )
}

export function Meats({ t }) {
  const m = t.meats
  return (
    <section id="menu" className="section">
      <Reveal className="section__head center">
        <p className="label">{m.label}</p>
        <h2 className="display">{m.title}</h2>
        <p className="muted">{m.hint}</p>
      </Reveal>
      <div className="grid-cards">
        {m.items.map((item, i) => <TiltCard key={item.id} item={item} index={i} />)}
      </div>
      <div className="grid-extras">
        {m.extras.map((x, i) => (
          <Reveal key={x.title} className="extra" delay={i * 0.1}>
            {x.img ? <img src={x.img} alt={x.alt} loading="lazy" /> : <div className="extra__icon"><SteamIcon /></div>}
            <div>
              <h3>{x.title}</h3>
              <p>{x.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
