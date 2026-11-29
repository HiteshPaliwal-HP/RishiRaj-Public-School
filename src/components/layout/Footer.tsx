import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { PRIMARY_NAV } from '../../config/nav'
import { site } from '../../config/site'
import './Footer.css'

function GradIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={22} height={22}>
      <path
        fill="currentColor"
        d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={18} height={18} fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={18} height={18} fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={18} height={18} fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={size} height={size} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={15} height={15} fill="none" stroke="currentColor">
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden width={15} height={15} fill="none" stroke="currentColor">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" strokeWidth="1.75" />
      <path d="m22 6-10 7L2 6" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="em-footer">
      <div className="em-footer__grain rr-grain" aria-hidden />
      <div className="em-footer__glow" aria-hidden />
      <div className="rr-container em-footer__inner">
        <div className="em-footer__grid">
          <div className="em-footer__brand-col">
            <div className="em-footer__brand-row">
              <span className="em-footer__brand-icon" aria-hidden>
                <GradIcon />
              </span>
              <div>
                <div className="em-footer__brand-name">{site.schoolName}</div>
                <div className="em-footer__brand-meta">
                  {site.establishedDisplay} · {site.locationLine}
                </div>
              </div>
            </div>
            <p className="em-footer__lead">{t('footer.aboutText')}</p>
            <div className="em-footer__contact-lines">
              <a className="em-footer__line" href={`mailto:${site.emails[0]}`}>
                <span aria-hidden>✉</span> {site.emails[0]}
              </a>
              <a className="em-footer__line" href={`tel:${site.phones[0]?.replace(/\s/g, '')}`}>
                <span aria-hidden>☎</span> {site.phones[0]}
              </a>
              <span className="em-footer__line em-footer__line--static">
                <span aria-hidden>◎</span> {site.addressOneLine}
              </span>
            </div>
          </div>

          <div className="em-footer__nav-col">
            <div className="rr-eyebrow rr-eyebrow--on-dark">{t('footer.explore')}</div>
            <ul className="em-footer__nav-list">
              {PRIMARY_NAV.map((item) => (
                <li key={item.to}>
                  <Link className="rr-link-underline em-footer__nav-link" to={item.to}>
                    {t(`nav.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="em-footer__social-col">
            <div className="rr-eyebrow rr-eyebrow--on-dark">{t('footer.follow')}</div>
            <div className="em-footer__socials">
              <a
                className="em-footer__soc"
                href={site.socialUrls.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon />
              </a>
              <a
                className="em-footer__soc"
                href={site.socialUrls.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
              <a
                className="em-footer__soc"
                href={site.socialUrls.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                className="em-footer__soc"
                href={site.socialUrls.whatsapp}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="em-footer__bottom">
          <p className="em-footer__copy">{t('footer.rights', { year })}</p>
          <p className="em-footer__tag">{t('footer.emergentTagline', { loc: site.locationLine })}</p>
        </div>

        <div className="em-footer__dev" aria-label="Developer credit and services">
          <div className="em-footer__dev-info">
            <p className="em-footer__dev-credit">
              {t('footer.devDesignedBy', { defaultValue: 'Designed & Developed by' })}{' '}
              <span className="em-footer__dev-name">
                {t('footer.devName', { defaultValue: 'Hitesh Paliwal' })}
              </span>
            </p>
            <p className="em-footer__dev-promo">
              <strong>
                {t('footer.devPromoLead', { defaultValue: 'Looking to grow your business online?' })}
              </strong>{' '}
              {t('footer.devPromoBody', {
                defaultValue: 'We offer Website Development, SEO & Digital Marketing Services.',
              })}
            </p>
          </div>
          <div className="em-footer__dev-contact">
            <span className="em-footer__dev-label">
              {t('footer.devContactLabel', { defaultValue: 'Contact:' })}
            </span>
            {site.devContact.phone ? (
              <a
                className="em-footer__dev-link"
                href={`tel:${site.devContact.phone.replace(/\s/g, '')}`}
              >
                <PhoneIcon />
                <span>{site.devContact.phone}</span>
              </a>
            ) : null}
            {site.devContact.phone && site.devContact.email ? (
              <span className="em-footer__dev-sep" aria-hidden>|</span>
            ) : null}
            {site.devContact.email ? (
              <a className="em-footer__dev-link" href={`mailto:${site.devContact.email}`}>
                <MailIcon />
                <span>{site.devContact.email}</span>
              </a>
            ) : null}
            {site.devContact.whatsappUrl ? (
              <a
                className="em-footer__dev-wa"
                href={site.devContact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon size={16} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </footer>
  )
}
