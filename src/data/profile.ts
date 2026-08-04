/**
 * Single source of truth for personal data.
 * Fields set to null are NOT confirmed — the UI must simply omit them.
 * Never render placeholder text for a null field.
 */

export const profile = {
  name: 'João Pedro',
  fullName: 'João Pedro Ferreira Matos',
  role: 'Full Stack Developer & AI Engineer',
  location: 'Brazil',
  utc: 'UTC−03',
  year: 2026,

  /** Confirmed public channels. */
  socials: {
    github: 'https://github.com/jpedro00',
    linkedin: 'https://www.linkedin.com/in/jo%C3%A3o-pedro-ferreira-matos-37ba8b348/' as string | null,
    /** No email was confirmed — do not invent one. */
    email: null as string | null,
  },

  /** Pending confirmation — omitted from the UI while null. */
  unconfirmed: {
    englishLevel: null as string | null,
    spanishLevel: null as string | null,
    availabilityStatus: null as string | null,
    siteUrl: null as string | null,
  },
} as const;
