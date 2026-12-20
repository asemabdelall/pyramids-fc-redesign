import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import NewsList from '../components/NewsList'

export default function News() {
  const { t } = useI18n()
  return (
    <>
      <PageHead idx="04" title={t('navNews')} sub={t('pageNewsSub')} />
      <section className="container page-body"><NewsList /></section>
    </>
  )
}
