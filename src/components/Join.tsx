import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { useI18n } from '../i18n/I18n'
import { SplitLines } from './Reveal'
import { Arrow } from './Icons'

export default function Join() {
  const { t } = useI18n()
  const [done, setDone] = useState(false)
  return (
    <section className="wrap section" style={{ paddingTop: 0 }}>
      <div className="join">
        <img className="crest-bg" src="./crest.png" alt="" />
        <SplitLines className="display" lines={[t('joinTitle')]} />
        <p>{t('joinSub')}</p>
        <AnimatePresence mode="wait">
          {done ? (
            <motion.p key="ok" className="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{t('subscribed')}</motion.p>
          ) : (
            <motion.form key="f" exit={{ opacity: 0, y: -10 }} onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
              <label htmlFor="email" className="sr-only" style={{ position: 'absolute', left: -9999 }}>{t('emailPh')}</label>
              <input id="email" type="email" required placeholder={t('emailPh')} />
              <button className="btn" type="submit">{t('subscribe')} <Arrow /></button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
