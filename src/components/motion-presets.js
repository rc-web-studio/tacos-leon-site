// Shared motion values. No overshoot anywhere: springs are critically damped, eases are cubic-bezier(.2, 0, 0, 1).
export const EASE = [0.2, 0, 0, 1]

// Enter: small rise + blur, ~100ms stagger between chunks
export const enter = {
  hidden: { opacity: 0, y: 12, filter: 'blur(4px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: EASE } },
}

export const stagger = (gap = 0.1, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
})

// Critically damped spring (no bounce) for pointer-driven motion
export const SPRING = { stiffness: 260, damping: 34, mass: 1 }
