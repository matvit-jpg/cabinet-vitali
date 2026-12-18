import { publications } from '@/lib/publications';

const BASE = 'https://www.cabinetvitali.fr';

const author = {
  '@type': 'Person',
  name: 'Serge Vitali',
  jobTitle: 'Expert de justice en évaluation immobilière',
  url: BASE,
};

/** Données structurées (schema.org) des publications : une fiche ScholarlyArticle par entrée. */
export function PublicationsJsonLd({ lang = 'fr' }: { lang?: 'fr' | 'en' }) {
  const en = lang === 'en';
  const data = {
    '@context': 'https://schema.org',
    '@graph': publications.map((p) => ({
      '@type': 'ScholarlyArticle',
      headline: en ? p.en.title : p.title,
      datePublished: p.iso.slice(0, 7),
      description: (en ? p.en.summary : p.summary) ?? undefined,
      inLanguage: 'fr',
      author: [
        author,
        ...(p.title.startsWith('Réflexions')
          ? [{ '@type': 'Person', name: 'Philippe Favre-Réguillon' }]
          : []),
      ],
      isPartOf: { '@type': 'Periodical', name: en ? p.en.source : p.source },
      ...(p.reference ? { citation: p.reference } : {}),
      url: BASE + (en ? '/en/publications' : '/publications'),
    })),
  };
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
