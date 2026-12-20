import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/I18n'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <header className="page-head nf">
      <div className="container">
        <h1 className="display mask"><span>404</span></h1>
        <p>{t('notFound')}</p>
        <Link to="/" className="btn btn-sky" style={{ marginTop: 32 }}>{t('backHome')}</Link>
      </div>
    </header>
  )
}
