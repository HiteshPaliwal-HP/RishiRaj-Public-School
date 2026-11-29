import { motion, useReducedMotion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/layout/PageHero'
import { site } from '../config/site'
import { facultyData } from '../data/faculty'
import { Card } from '../components/ui/Card'
import './Faculty.css'

const facultyItem = {
  hidden: (reduce: boolean) => ({
    opacity: reduce ? 1 : 0,
    y: reduce ? 0 : 6,
  }),
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export function Faculty() {
  const { t } = useTranslation()
  const reduceMotion = useReducedMotion() ?? false

  const gridList = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduceMotion ? 0 : 0.06 },
    },
  }

  return (
    <>
      <PageHero
        variant="text"
        eyebrow={t('nav.faculty')}
        title={t('facultyPage.title')}
        subtitle={t('facultyPage.subtitle')}
        crumbs={[
          { label: t('breadcrumb.home'), to: '/' },
          { label: t('nav.faculty') },
        ]}
      />
      <section className="faculty-stats em-section section--navy">
        <div className="rr-container faculty-stats__inner">
          {t('facultyPage.stats', { n: 45, y: 15 })}
        </div>
      </section>
      <section className="faculty em-section">
        <div className="rr-container">
          <motion.div
            className="faculty__grid"
            variants={gridList}
            initial="hidden"
            animate="show"
          >
            {facultyData.map((f) => (
              <motion.div key={f.id} variants={facultyItem} custom={reduceMotion}>
                <Card>
                  <img
                    src={f.photo}
                    alt={f.name}
                    className="faculty__photo"
                    width={400}
                    height={400}
                    loading="lazy"
                    decoding="async"
                  />
                  <h3>{f.name}</h3>
                  <p className="muted">{f.subject}</p>
                  <p className="faculty__meta">{f.qualification}</p>
                  {f.bio ? <p className="faculty__bio">{f.bio}</p> : null}
                </Card>
              </motion.div>
            ))}
          </motion.div>
          <div className="faculty__join">
            <h3>{t('facultyPage.joinTitle')}</h3>
            <p>{t('facultyPage.joinText')}</p>
            {site.emails[0] ? (
              <a className="faculty__join-link" href={`mailto:${site.emails[0]}`}>
                {site.emails[0]}
              </a>
            ) : null}
          </div>
        </div>
      </section>
    </>
  )
}
