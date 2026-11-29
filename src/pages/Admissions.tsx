import type { FormEvent } from 'react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PageHero } from '../components/layout/PageHero'
import { site } from '../config/site'
import { submitAdmissionPayload } from '../services/formsAdapter'
import { Button } from '../components/ui/Button'
import { FormSubmitFeedback } from '../components/forms/FormSubmitFeedback'
import './Admissions.css'

const faqs = [
  {
    qKey: 'faq1q',
    aKey: 'faq1a',
    q: 'What is the medium of instruction?',
    a: 'We offer both English Medium (Class 1–10) and Hindi Medium (Nursery–12).',
  },
  {
    qKey: 'faq2q',
    aKey: 'faq2a',
    q: 'Is there a school bus facility?',
    a: 'Yes, school transport is available for nearby villages and areas.',
  },
  {
    qKey: 'faq3q',
    aKey: 'faq3a',
    q: 'What board is the school affiliated to?',
    a: 'Rajasthan Board of Secondary Education (RBSE).',
  },
  {
    qKey: 'faq4q',
    aKey: 'faq4a',
    q: 'Are there scholarships available?',
    a: 'Yes, merit-based scholarships and concessions for economically weaker sections.',
  },
  {
    qKey: 'faq5q',
    aKey: 'faq5a',
    q: 'Can we visit the school before applying?',
    a: 'Absolutely! School visits are welcome Mon–Sat, 9 AM–3 PM.',
  },
  {
    qKey: 'faq6q',
    aKey: 'faq6a',
    q: 'Is mid-session admission possible?',
    a: 'Subject to seat availability. Please contact the school office.',
  },
] as const

export function Admissions() {
  const { t } = useTranslation()
  const [medium, setMedium] = useState<'en' | 'hi'>('en')
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [form, setForm] = useState({
    parentName: '',
    phone: '',
    email: '',
    childName: '',
    classApplying: 'Class 1',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'err' | 'mailto'>('idle')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    const r = await submitAdmissionPayload(form)
    if (r.usedMailtoFallback) setStatus('mailto')
    else if (r.ok) setStatus('ok')
    else setStatus('err')
  }

  return (
    <>
      <PageHero
        variant="text"
        eyebrow={t('nav.admissions')}
        title={t('admissionsPage.title')}
        subtitle={t('admissionsPage.subtitle')}
        crumbs={[
          { label: t('breadcrumb.home'), to: '/' },
          { label: t('nav.admissions') },
        ]}
      />
      <div className="admissions-banner">{t('admissionsPage.banner')}</div>

      <section className="admissions em-section">
        <div className="rr-container">
          {/* Medium toggle */}
          <div className="academics__tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={medium === 'en'}
              className={`academics__tab ${medium === 'en' ? 'is-active' : ''}`.trim()}
              onClick={() => setMedium('en')}
            >
              {t('academicsPage.tabEnglish')}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={medium === 'hi'}
              className={`academics__tab ${medium === 'hi' ? 'is-active' : ''}`.trim()}
              onClick={() => setMedium('hi')}
            >
              {t('academicsPage.tabHindi')}
            </button>
          </div>

          {/* Age / overview cards */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`overview-${medium}`}
              className="admissions__overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              {medium === 'en' ? (
                <>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelPrePrimary', { defaultValue: 'Pre-Primary' })}</h3>
                    <p>{t('admissionsPage.agePrePrimary', { defaultValue: 'Nursery, KG — Age: 3 to 5 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelPrimary', { defaultValue: 'Primary' })}</h3>
                    <p>{t('admissionsPage.agePrimary', { defaultValue: 'Class 1–5 — Age: 6 to 10 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelMiddle', { defaultValue: 'Middle' })}</h3>
                    <p>{t('admissionsPage.ageMiddle', { defaultValue: 'Class 6–8 — Age: 11 to 13 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelSecondary', { defaultValue: 'Secondary' })}</h3>
                    <p>{t('admissionsPage.ageSecondary', { defaultValue: 'Class 9–10 — Age: 14 to 15 years' })}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelPrePrimary', { defaultValue: 'Pre-Primary' })}</h3>
                    <p>{t('admissionsPage.agePrePrimary', { defaultValue: 'Nursery, KG — Age: 3 to 5 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelPrimary', { defaultValue: 'Primary' })}</h3>
                    <p>{t('admissionsPage.agePrimary', { defaultValue: 'Class 1–5 — Age: 6 to 10 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelMiddle', { defaultValue: 'Middle' })}</h3>
                    <p>{t('admissionsPage.ageMiddle', { defaultValue: 'Class 6–8 — Age: 11 to 13 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelSecondary', { defaultValue: 'Secondary' })}</h3>
                    <p>{t('admissionsPage.ageSecondary', { defaultValue: 'Class 9–10 — Age: 14 to 15 years' })}</p>
                  </div>
                  <div className="admissions__card em-card em-card--interactive">
                    <h3>{t('academicsPage.levelSrSecondary', { defaultValue: 'Sr. Secondary' })}</h3>
                    <p>{t('admissionsPage.ageSrSecondary', { defaultValue: 'Class 11–12 — Age: 16 to 17 years' })}</p>
                  </div>
                </>
              )}
            </motion.div>
          </AnimatePresence>

          <h2>{t('admissionsPage.processTitle')}</h2>
          <ol className="admissions__steps">
            {[
              { key: 'step1', fallback: 'Visit school / contact us' },
              { key: 'step2', fallback: 'Collect application form' },
              { key: 'step3', fallback: 'Fill & submit with documents' },
              { key: 'step4', fallback: 'Entrance assessment' },
              { key: 'step5', fallback: 'Fee payment & enrollment' },
            ].map((s, i) => (
              <li key={s.key} className="admissions__step em-card em-card--interactive">
                <span className="admissions__step-num">{i + 1}</span>
                <div>
                  <strong>{t('admissionsPage.stepLabel', { n: i + 1, defaultValue: `Step ${i + 1}` })}</strong>
                  <p className="muted">{t(`admissionsPage.${s.key}`, { defaultValue: s.fallback })}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2>{t('admissionsPage.documentsTitle')}</h2>
          <div className="admissions__docs">
            <div>
              <h4>{t('admissionsPage.docGeneralTitle', { defaultValue: 'General' })}</h4>
              <ul>
                <li>{t('admissionsPage.docGeneral1', { defaultValue: 'Birth certificate' })}</li>
                <li>{t('admissionsPage.docGeneral2', { defaultValue: 'Aadhaar (child + parents)' })}</li>
                <li>{t('admissionsPage.docGeneral3', { defaultValue: 'Passport photos (4)' })}</li>
                <li>{t('admissionsPage.docGeneral4', { defaultValue: 'Transfer certificate (if applicable)' })}</li>
                <li>{t('admissionsPage.docGeneral5', { defaultValue: 'Previous report card' })}</li>
              </ul>
            </div>
            <div>
              <h4>{t('admissionsPage.docSeniorTitle', { defaultValue: 'Class 9–12' })}</h4>
              <ul>
                <li>{t('admissionsPage.docSenior1', { defaultValue: 'Class 8/10 mark sheet (original + copy)' })}</li>
                <li>{t('admissionsPage.docSenior2', { defaultValue: 'Transfer certificate' })}</li>
                <li>{t('admissionsPage.docSenior3', { defaultValue: 'Character certificate' })}</li>
                <li>{t('admissionsPage.docSenior4', { defaultValue: 'Caste certificate (if applicable)' })}</li>
              </ul>
            </div>
          </div>

          <div className="admissions__team">
            <h3>{t('admissionsPage.contactTeam')}</h3>
            <p>
              📞 {site.phones[0]} · {site.emails[0]}
            </p>
            <p className="muted">
              {t('admissionsPage.officeHours', { defaultValue: 'Office: Mon–Sat, 9:00 AM – 4:00 PM' })}
            </p>
          </div>

          <h2>{t('admissionsPage.faqTitle')}</h2>
          <div className="admissions__faq">
            {faqs.map((item, i) => (
              <div key={item.qKey} className="admissions__faq-item">
                <button
                  type="button"
                  className="admissions__faq-q"
                  aria-expanded={openFaq === i}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  {t(`admissionsPage.${item.qKey}`, { defaultValue: item.q })}
                </button>
                {openFaq === i ? (
                  <p className="admissions__faq-a">
                    {t(`admissionsPage.${item.aKey}`, { defaultValue: item.a })}
                  </p>
                ) : null}
              </div>
            ))}
          </div>

          <h2>{t('admissionsPage.quickEnquiry', { defaultValue: 'Quick enquiry' })}</h2>
          <AnimatePresence mode="wait">
            {status === 'ok' ? (
              <FormSubmitFeedback key="ok" variant="success" className="admissions__form-feedback">
                {t('contactPage.success')}
              </FormSubmitFeedback>
            ) : (
              <form key="form" className="admissions__form" onSubmit={onSubmit}>
                {status === 'mailto' ? (
                  <FormSubmitFeedback variant="notice" className="admissions__form-feedback">
                    {t('emergentContact.mailtoNotice')}
                  </FormSubmitFeedback>
                ) : null}
                {status === 'err' ? (
                  <FormSubmitFeedback variant="error" className="admissions__form-feedback">
                    {t('emergentContact.sendError')}
                  </FormSubmitFeedback>
                ) : null}
                <label>
                  {t('forms.parentName')}
                  <input
                    required
                    name="parentName"
                    value={form.parentName}
                    onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                  />
                </label>
                <label>
                  {t('forms.phone')}
                  <input
                    required
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </label>
                <label>
                  {t('forms.email')}
                  <input
                    required
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </label>
                <label>
                  {t('forms.childName')}
                  <input
                    required
                    name="childName"
                    value={form.childName}
                    onChange={(e) => setForm({ ...form, childName: e.target.value })}
                  />
                </label>
                <label>
                  {t('forms.classApply')}
                  <select
                    name="classApplying"
                    value={form.classApplying}
                    onChange={(e) => setForm({ ...form, classApplying: e.target.value })}
                  >
                    {['Nursery', 'KG', ...Array.from({ length: 12 }, (_, n) => `Class ${n + 1}`)].map(
                      (c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ),
                    )}
                  </select>
                </label>
                <label>
                  {t('forms.message')}
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </label>
                <Button type="submit" variant="primary" className="ui-btn--block" disabled={status === 'sending'}>
                  {status === 'sending' ? t('forms.submitSending') : t('btn.sendMessage')}
                </Button>
              </form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  )
}
