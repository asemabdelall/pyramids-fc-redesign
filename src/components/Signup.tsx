import { useState } from 'react'
import { useI18n } from '../i18n/I18n'

export default function Signup() {
  const { t } = useI18n()
  const [done, setDone] = useState(false)
  return (
    <div className="signup">
      <div>
        <h2>{t('signupTitle')}</h2>
        <p>{t('signupSub')}</p>
      </div>
      {done ? (
        <p className="ok" role="status">{t('subscribed')}</p>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
          <label htmlFor="email" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{t('emailPh')}</label>
          <input id="email" type="email" required placeholder={t('emailPh')} autoComplete="email" />
          <button className="btn btn-primary" type="submit">{t('subscribe')}</button>
        </form>
      )}
    </div>
  )
}
