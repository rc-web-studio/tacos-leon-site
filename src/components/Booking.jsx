import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Reveal } from './Reveal.jsx'
import { EASE, enter, stagger } from './motion-presets.js'
import { BUSINESS } from '../content.js'

// Sends the form to Netlify Forms (see the hidden "booking" form in index.html).
async function sendToNetlify(data) {
  const res = await fetch('/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ 'form-name': 'booking', ...data }).toString(),
  })
  if (!res.ok) throw new Error(`Form post failed: ${res.status}`)
}

export function Booking({ t, lang, summary }) {
  const b = t.book
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    setStatus('sending')
    try {
      await sendToNetlify({ ...Object.fromEntries(form), ...summary.fields, language: lang })
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="book" className="band-red">
      <div className="section booking">
        <Reveal className="booking__intro">
          <h2 className="display display--xl gold">{b.title}</h2>
          <p className="lead lead--light">{b.body}</p>
          <p className="mono contact-lines">
            {BUSINESS.phone}<br />{BUSINESS.email}<br />
            {BUSINESS.instagram.handle} · TikTok {BUSINESS.tiktok.handle}<br />{BUSINESS.address}
          </p>
        </Reveal>

        <div className="booking__card">
          <AnimatePresence mode="wait" initial={false}>
            {status === 'sent' ? (
              <motion.div key="sent" className="sent" initial="hidden" animate="show" exit={{ opacity: 0, y: -12, transition: { duration: 0.15 } }} variants={stagger(0.1)}>
                <motion.h3 variants={enter}>{b.gotIt}</motion.h3>
                <motion.p variants={enter}>{b.gotItBody(summary.guests, summary.pkgName)}</motion.p>
                <motion.button variants={enter} type="button" className="btn btn--ghost" onClick={() => setStatus('idle')}>{b.sendAnother}</motion.button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                name="booking"
                className="form"
                onSubmit={onSubmit}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.15, ease: EASE } }}
              >
                <p hidden><label>Don’t fill this out: <input name="bot-field" /></label></p>
                <label>{b.fields.name}<input required name="name" autoComplete="name" /></label>
                <label>{b.fields.contact}<input required name="contact" autoComplete="email" /></label>
                <label>{b.fields.date}<input required type="date" name="date" /></label>
                <label>{b.fields.type}
                  <select name="type">{b.types.map((x) => <option key={x}>{x}</option>)}</select>
                </label>
                <label className="span-2">{b.fields.notes}<textarea name="notes" rows="4" /></label>
                {status === 'error' && <p className="form__error span-2" role="alert">{b.error}</p>}
                <div className="form__foot span-2">
                  <span className="mono muted small">{b.details(summary.pkgName, summary.guests)}</span>
                  <button type="submit" className="btn btn--gold" disabled={status === 'sending'}>
                    {status === 'sending' ? b.sending : b.submit}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
