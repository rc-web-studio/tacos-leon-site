import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { EASE } from './motion-presets.js'

export function Faq({ t }) {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" className="section section--narrow">
      <Reveal as="h2" className="display center">{t.faq.title}</Reveal>
      <div className="faq">
        {t.faq.items.map((f, i) => {
          const isOpen = open === i
          const id = `faq-${i}`
          return (
            <div key={i} className="faq__item">
              <button type="button" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span>{f.q}</span>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F5B82E" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <motion.path d="M12 5v14" initial={false} animate={{ scaleY: isOpen ? 0 : 1 }} transition={{ duration: 0.3, ease: EASE }} style={{ originX: '50%', originY: '50%' }} />
                </svg>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={id}
                    key="a"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1, transition: { duration: 0.3, ease: EASE } }}
                    exit={{ height: 0, opacity: 0, transition: { duration: 0.15, ease: EASE } }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="faq__a">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>
    </section>
  )
}
