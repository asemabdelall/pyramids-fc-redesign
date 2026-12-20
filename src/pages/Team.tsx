import { AnimatePresence, motion } from 'framer-motion'
import { squad, type Position } from '../data/club'
import { useI18n } from '../i18n/I18n'
import PageHero from '../components/PageHero'
import PlayerCard from '../components/PlayerCard'
import SectionHead from '../components/SectionHead'

const groups: Position[] = ['GK', 'DF', 'MF', 'FW']

export default function Team() {
  const { t } = useI18n()
  return (
    <>
      <PageHero idx="TEAM" title={t('squadTitle')} sub={t('pageTeamSub')} />
      {groups.map((g, gi) => (
        <section key={g} className="wrap" style={{ paddingBlock: 64 }}>
          <SectionHead idx={String(gi + 1).padStart(2, '0')} title={t(g)} />
          <motion.div className="squad-grid" layout>
            <AnimatePresence>
              {squad.filter((p) => p.pos === g).map((p, i) => <PlayerCard key={p.name.en} p={p} i={i} />)}
            </AnimatePresence>
          </motion.div>
        </section>
      ))}
    </>
  )
}
