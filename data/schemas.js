// Structured data shared by several pages.
// SoftwareApplication is only injected on the homepage and /tarifs.

export const softwareAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Canymo',
  applicationCategory: 'HealthApplication',
  operatingSystem: 'Web',
  url: 'https://www.canymo.com',
  description:
    "L'app web qui aide ton chien à retrouver son poids idéal : ration, exercice adapté et suivi du poids.",
  offers: [
    {
      '@type': 'Offer',
      name: 'Free',
      price: '0',
      priceCurrency: 'EUR',
      description: 'Pour découvrir Canymo et commencer à suivre ton chien.',
    },
    {
      '@type': 'Offer',
      name: 'Pro',
      price: '5.99',
      priceCurrency: 'EUR',
      description: 'Pour les maîtres engagés qui veulent le meilleur pour leur chien.',
    },
    {
      '@type': 'Offer',
      name: 'Pro Annuel',
      price: '49',
      priceCurrency: 'EUR',
      description: "Tout le Pro, avec 32% d'économies.",
    },
  ],
}
