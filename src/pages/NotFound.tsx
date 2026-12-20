import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'
import { Arrow } from '../components/Icons'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="phero wrap" style={{ minHeight: '80vh' }}>
      <h1 className="display outline">404</h1>
      <p>{t('notFound')}</p>
      <div style={{ marginTop: 32 }}><Link to="/" className="btn">{t('backHome')} <Arrow /></Link></div>
    </section>
  )
}
