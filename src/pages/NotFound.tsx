import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <header className="page-head container enter" style={{ minHeight: '50vh' }}>
      <h1>404</h1>
      <p>{t('notFound')}</p>
      <div style={{ marginTop: 24 }}><Link to="/" className="btn btn-primary">{t('backHome')}</Link></div>
    </header>
  )
}
