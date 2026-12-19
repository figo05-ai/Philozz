/**
 * Canonical public identity for search engines and structured data.
 * Keep one primary spelling everywhere and list name variants (including
 * Arabic) as Person.alternateName so Google can reconcile the entity.
 */
export const PERSON_IDENTITY = {
  primaryName: 'Philopater Nabil',
  givenName: 'Philopater',
  familyName: 'Nabil',
  jobTitle: 'Full-Stack Software Engineer',
  title: 'Philopater Nabil (PHILOZZ) — Full-Stack Software Engineer',
  description:
    'Official portfolio and engineering journal of Philopater Nabil (also known as Felopater Nabil / PHILOZZ), a Backend-focused Full-Stack Software Engineer specializing in Laravel, PHP, system architecture, database optimization, and high-concurrency queue topologies. مهندس برمجيات متكامل — فيلوبتير نبيل.',
  alternateNames: [
    'Felopater Nabil',
    'Philopater Nabil (Philo)',
    'Felopater Nabil (Philo)',
    'Philo',
    'PHILOZZ',
    'فيلوبتير نبيل',
    'فيلوباتير نبيل',
    'فيلوبتير ألكسندر',
    'فيلوباتير ألكسندر',
    'مهندس فيلوبتير نبيل',
    'مهندس فيلوباتير نبيل',
    'مهندس فيلوبتير',
    'مهندس فيلوباتير',
  ],
  knowsAbout: [
    'Backend Engineering',
    'Laravel',
    'PHP',
    'MySQL Database Optimization',
    'Redis Queues & Horizon',
    'System Design',
    'Docker & Containerization',
    'RESTful API Architecture',
    'React & TypeScript',
    'Linux Systems',
    'هندسة البرمجيات',
    'تطوير الويب المتكامل',
    'قواعد البيانات وأنظمة الخلفية',
  ],
  avatarUrl: 'https://www.philozz.com/images/felopater-portrait-thinking.jpg',
} as const;

/**
 * Canonicalize the configured display name when the CMS still contains a
 * legacy spelling such as "Felopater Nabil" or "Philopater Nabil (Philo)".
 */
export function canonicalPersonName(configuredName?: string): string {
  const value = configuredName?.trim();
  if (!value) return PERSON_IDENTITY.primaryName;

  const normalized = value
    .replace(/\bFelopater\b/g, 'Philopater')
    .replace(/\s*\((?:Philo|PHILOZZ)\)\s*$/i, '')
    .trim();

  return normalized.length > 0 ? normalized : PERSON_IDENTITY.primaryName;
}

export function normalizeIdentityText(text: string): string {
  return text.replace(/\bFelopater\b/g, 'Philopater');
}

/**
 * Ensures the homepage/global title leads with the real name while keeping
 * the PHILOZZ brand and role already configured in the CMS.
 */
export function ensureIdentityInTitle(
  configuredTitle?: string,
  fallback: string = PERSON_IDENTITY.title
): string {
  const title = configuredTitle?.trim();
  if (!title) return fallback;

  if (/\b(?:philopater|felopater)\b/i.test(title)) {
    return normalizeIdentityText(title);
  }

  const legacyBrandTitle = title.match(/^philozz\s*(?:\/\/|—|-)\s*(.+)$/i);
  if (legacyBrandTitle) {
    return `${PERSON_IDENTITY.primaryName} (PHILOZZ) — ${legacyBrandTitle[1].trim()}`;
  }

  if (/philozz/i.test(title)) {
    return title.replace(/philozz/i, `${PERSON_IDENTITY.primaryName} (PHILOZZ)`);
  }

  return `${PERSON_IDENTITY.primaryName} (PHILOZZ) — ${title}`;
}

export function getIdentityDescription(configuredDescription?: string): string {
  const description = configuredDescription?.trim();
  if (!description) return PERSON_IDENTITY.description;

  const normalized = normalizeIdentityText(description);
  if (/\bphilopater\b/i.test(normalized)) {
    // Upgrade the old generic homepage description with the alternate-name line.
    if (/portfolio and engineering journal of philopater/i.test(normalized)) {
      return PERSON_IDENTITY.description;
    }
    return normalized;
  }

  return PERSON_IDENTITY.description;
}
