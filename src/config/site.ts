/**
 * Central placeholders — replace with production values.
 * Optional overrides: VITE_MAP_EMBED_URL, VITE_LOGO_SRC,
 * VITE_WEB3FORMS_ACCESS_KEY (Contact + Admissions; see formsAdapter),
 * VITE_FORM_API_URL (custom JSON endpoint if Web3Forms unset).
 */
function envStr(val: unknown): string {
  return typeof val === 'string' ? val.trim() : ''
}

const phone1 = envStr(import.meta.env.VITE_SCHOOL_PHONE_1)
const phone2 = envStr(import.meta.env.VITE_SCHOOL_PHONE_2)
const schoolEmail = envStr(import.meta.env.VITE_SCHOOL_EMAIL)
const admissionsEmail = envStr(import.meta.env.VITE_SCHOOL_ADMISSIONS_EMAIL) || schoolEmail
const whatsappUrl = envStr(import.meta.env.VITE_SCHOOL_WHATSAPP_URL)

export const site = {
  schoolName: 'Rishi Raj Public School',
  /** Shown in navbar / hero pill (Emergent-style) */
  establishedDisplay: 'Est. 2020',
  tagline: 'Nurturing Minds, Building Futures',
  locationLine: 'Mokheri, Phalodi, Rajasthan',
  /** Second line in home hero pill (region) */
  pillRegion: 'Rajasthan, India',
  /** One line for cards / footer */
  addressOneLine: 'Mokheri, Phalodi, Rajasthan 341520',
  addressLines: [
    'Rishi Raj Public School',
    'Mokheri, Phalodi',
    'Rajasthan',
  ] as const,
  pinCode: '341520',
  phones: [phone1, phone2].filter(Boolean),
  emails: [schoolEmail].filter(Boolean),
  admissionsEmail,
  /** WhatsApp deep link; configured via VITE_SCHOOL_WHATSAPP_URL */
  whatsappUrl,
  principalName: 'Mr.Om Prakash Paliwal',
  foundedYear: 2020,
  logoSrc: '/images/logo.svg',
  heroImage:
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=80',
  /** Wide campus / building shot — URL resolved in HeroSection from `Images/School.jpg` */
  homeHeroImage: '/Images/School.jpg',
  homeVisitBannerImage:
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1920&q=80',
  mapEmbedUrl:
    (typeof import.meta.env.VITE_MAP_EMBED_URL === 'string' &&
      import.meta.env.VITE_MAP_EMBED_URL.length > 0
      ? import.meta.env.VITE_MAP_EMBED_URL
      : 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d628.0670122286717!2d72.31907249354518!3d27.065423547527338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3940c3c8d52959a7%3A0x19079b28bf934807!2sRISHIRAJ%20SCHOOL%20MOKHERI!5e0!3m2!1sen!2sin!4v1795861027713!5m2!1sen!2sin'),
  socialUrls: {
    facebook: envStr(import.meta.env.VITE_SOCIAL_FACEBOOK_URL),
    youtube: envStr(import.meta.env.VITE_SOCIAL_YOUTUBE_URL),
    whatsapp: whatsappUrl,
    instagram: envStr(import.meta.env.VITE_SOCIAL_INSTAGRAM_URL),
  },
  devContact: {
    phone: envStr(import.meta.env.VITE_DEV_PHONE),
    email: envStr(import.meta.env.VITE_DEV_EMAIL),
    whatsappUrl: envStr(import.meta.env.VITE_DEV_WHATSAPP_URL),
  },
} as const;

export type SiteConfig = typeof site;
