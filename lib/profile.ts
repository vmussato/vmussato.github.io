/**
 * Dados do perfil que não dependem de idioma.
 * Textos traduzidos ficam em i18n/messages/*.json.
 *
 * Para adicionar uma experiência anterior:
 *  1. inclua um item em `experience` com um `id` novo e o período;
 *  2. adicione `experience.items.<id>` (role, description) nos três arquivos de tradução.
 */

export const experience = [
  {
    id: 'druid',
    company: 'Druid',
    via: 'Metal Toad',
    period: null as string | null, // ex.: '2023 –'; null mostra "Atual"
    current: true,
  },
] as const;

export const skillGroups = [
  { id: 'frontend', items: ['Angular', 'TypeScript', 'JavaScript', 'RxJS', 'HTML & CSS'] },
  { id: 'backend', items: ['Java', 'Spring Boot', 'APIs REST', 'SQL'] },
  { id: 'cloud', items: ['AWS', 'Docker', 'Git', 'CI/CD'] },
] as const;

export const certifications = [
  { name: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services' },
] as const;
