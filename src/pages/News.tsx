import { useI18n } from '../i18n/I18n'
import PageHero from '../components/PageHero'
import NewsBento from '../components/NewsBento'

export default function News() {
  const { t } = useI18n()
  return (
    <>
      <PageHero idx="NEWS" title={t('navNews')} sub={t('pageNewsSub')} />
      <section className="wrap"><NewsBento /></section>
    </>
  )
}
