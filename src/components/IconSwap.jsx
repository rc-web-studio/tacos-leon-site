import { motion } from 'motion/react'
import { EASE } from './motion-presets.js'

const hidden = { opacity: 0, scale: 0.25, filter: 'blur(4px)' }
const shown = { opacity: 1, scale: 1, filter: 'blur(0px)' }
const t = { duration: 0.3, ease: EASE }

// Check ↔ plus cross-fade. Both icons stay mounted, so it never animates on first paint.
export function IconSwap({ on }) {
  return (
    <span className="icon-swap" aria-hidden="true">
      <motion.svg viewBox="0 0 24 24" initial={false} animate={on ? shown : hidden} transition={t}>
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </motion.svg>
      <motion.svg viewBox="0 0 24 24" initial={false} animate={on ? hidden : shown} transition={t}>
        <path d="M12 5v14M5 12h14" />
      </motion.svg>
    </span>
  )
}
