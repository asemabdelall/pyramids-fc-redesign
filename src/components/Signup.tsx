import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useI18n } from '../i18n/I18n'
import Peak from './Peak'
import Reveal from './Reveal'

export default function Signup() {
  const { t } = useI18n()
  const [done, setDone] = useState(false)
  return (
    <Reveal className="signup">
      <Peak className="signup-peak" />
      <div className="signup-copy">
        <span className="eyebrow">{t('signupKicker')}</span>
        <h2 className="display">{t('signupTitle')}</h2>
        <p>{t('signupSub')}</p>
      </div>
      {done ? (
        <p className="ok" role="status">{t('subscribed')}</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <label htmlFor="email" className="sr">{t('emailPh')}</label>
          <input id="email" type="email" required placeholder={t('emailPh')} autoComplete="email" />
          <button className="btn btn-navy" type="submit">{t('subscribe')} <ArrowRight className="flip" /></button>
        </form>
      )}
    </Reveal>
  )
}
