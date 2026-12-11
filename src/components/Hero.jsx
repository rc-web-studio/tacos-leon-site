import { motion, useMotionValue, useSpring, useTransform } from 'motion/react'
import { Ingredient } from './Ingredients.jsx'
import { EASE, SPRING, enter, stagger } from './motion-presets.js'
import { IMAGES } from '../content.js'

// x/y are % of the hero box, depth is how far each piece drifts with the pointer (px)
const FLOATERS = [
  { kind: 'lime', x: '9%', y: '330px', size: 130, depth: 46, float: [0, -22, 0], spin: [0, 12, 0], dur: 6 },
  { kind: 'jalapeno', x: '79%', y: '300px', size: 150, depth: 60, float: [0, 18, 0], spin: [0, -14, 0], dur: 7 },
  { kind: 'leaf', x: '22%', y: '620px', size: 70, depth: 30, float: [0, 18, 0], spin: [0, -14, 0], dur: 5 },
  { kind: 'onion', x: '72%', y: '610px', size: 90, depth: 38, float: [0, -22, 0], spin: [0, 12, 0], dur: 6.5 },
  { kind: 'pineapple', x: '85%', y: '120px', size: 96, depth: 24, float: [0, -22, 0], spin: [0, 12, 0], dur: 8 },
  { kind: 'chile', x: '4%', y: '120px', size: 110, depth: 26, float: [0, 18, 0], spin: [0, -14, 0], dur: 7.5 },
  { kind: 'leaf', x: '64%', y: '210px', size: 54, depth: 18, float: [0, -22, 0], spin: [0, 12, 0], dur: 5.5 },
]

function Floater({ f, i, mx, my }) {
  const x = useTransform(mx, (v) => v * f.depth)
  const y = useTransform(my, (v) => v * f.depth)
  return (
    <motion.div
      className="floater"
      aria-hidden="true"
      style={{ left: f.x, top: f.y, width: f.size, x, y }}
      initial={{ opacity: 0, filter: 'blur(4px)' }}
      animate={{ opacity: 1, filter: 'blur(0px)' }}
      transition={{ duration: 0.6, ease: EASE, delay: 0.42 + i * 0.06 }}
    >
      <motion.div
        animate={{ y: f.float, rotate: f.spin }}
        transition={{ duration: f.dur, ease: 'easeInOut', repeat: Infinity }}
      >
        <Ingredient kind={f.kind} />
      </motion.div>
    </motion.div>
  )
}

export function Hero({ t }) {
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, SPRING)
  const my = useSpring(rawY, SPRING)
  const titleX = useTransform(mx, (v) => v * -14)
  const titleY = useTransform(my, (v) => v * -10)
  const plateX = useTransform(mx, (v) => v * 10)
  const plateY = useTransform(my, (v) => v * 8)

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    rawX.set((e.clientX - r.left) / r.width - 0.5)
    rawY.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { rawX.set(0); rawY.set(0) }

  return (
    <motion.header
      id="top"
      className="hero"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial="hidden"
      animate="show"
      variants={stagger(0.1)}
    >
      <motion.p className="hero__eyebrow" variants={enter}>— {t.hero.eyebrow} —</motion.p>

      <motion.h1 className="hero__title" aria-label="Tacos León" style={{ x: titleX, y: titleY }} variants={stagger(0.08)}>
        <motion.span variants={enter}>TACOS</motion.span>
        <motion.span variants={enter}>LEÓN</motion.span>
      </motion.h1>

      <motion.div
        className="plate"
        variants={{
          hidden: { opacity: 0, scale: 0.92, filter: 'blur(4px)' },
          show: { opacity: 1, scale: 1, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
        }}
      >
        <svg className="plate__ring" viewBox="0 0 600 600" aria-hidden="true">
          <defs>
            <path id="ring-path" d="M300,300 m-270,0 a270,270 0 1,1 540,0 a270,270 0 1,1 -540,0" />
          </defs>
          <text><textPath href="#ring-path">{t.hero.ring}</textPath></text>
        </svg>
        <motion.div className="plate__img" style={{ x: plateX, y: plateY }}>
          <img src={IMAGES.tacos} alt={t.hero.alt} />
        </motion.div>
      </motion.div>

      {FLOATERS.map((f, i) => <Floater key={i} f={f} i={i} mx={mx} my={my} />)}

      <div className="hero__bottom">
        <motion.p variants={enter}>{t.hero.sub}</motion.p>
        <motion.div className="btn-row" variants={enter}>
          <a href="#book" className="btn btn--gold">{t.hero.ctaBook}</a>
          <a href="#menu" className="btn btn--ghost">{t.hero.ctaMenu}</a>
        </motion.div>
      </div>
    </motion.header>
  )
}
