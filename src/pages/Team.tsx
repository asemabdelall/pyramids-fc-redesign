import { useI18n } from '../i18n/I18n'
import PageHead from '../components/PageHead'
import Squad from '../components/Squad'

export default function Team() {
  const { t } = useI18n()
  return (
    <>
      <PageHead idx="02" title={t('squadTitle')} sub={t('pageTeamSub')} />
      <section className="container page-body"><Squad /></section>
    </>
  )
}
