/**
 * Single source of truth for personal data.
 * Fields set to null are NOT confirmed — the UI must simply omit them.
 * Never render placeholder text for a null field.
 */

export const profile = {
  name: 'João Pedro',
  fullName: 'João Pedro Ferreira Matos',
  role: 'Tech Lead & AI Engineer',
  location: 'Ourinhos, SP, Brasil',
  utc: 'UTC−03',
  year: 2026,

  /** Confirmed public channels. */
  socials: {
    github: 'https://github.com/jpedro00',
    linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-ferreira-matos-37ba8b348/' as string | null,
    /** No email was confirmed — do not invent one. */
    email: 'jpfmatosfm@gmail.com' as string | null,
  },

  /** Pending confirmation — omitted from the UI while null. */
  unconfirmed: {
    englishLevel: 'advanced (self-reported)' as string | null,
    spanishLevel: 'basic' as string | null,
    availabilityStatus: null as string | null,
    siteUrl: null as string | null,
  },
} as const;
