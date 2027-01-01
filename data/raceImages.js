// Photos des fiches races, par slug (tâche 12 du chantier SEO).
// Banque : Pixabay (licence Pixabay : usage commercial libre, sans crédit obligatoire),
// comme les couvertures du blog (data/articleImages.js).
// Règle : une photo n'est ajoutée que si la race est clairement reconnaissable ;
// une race sans entrée garde l'affichage actuel de sa fiche.
//
// Format d'une entrée :
//   'beagle': {
//     adulte: { file: 'beagle-adulte.jpg', width: 1280, height: 853, alt: '…', position: '50% 40%', source: 'https://pixabay.com/photos/…' },
//     chiot:  { file: 'beagle-chiot.jpg',  width: 1280, height: 853, alt: '…', source: '…' }, // facultatif
//   },
// Fichiers dans public/images/races/ (JPEG, 1600 px maximum, qualité 82, mozjpeg).
// width et height = dimensions réelles du fichier, pour réserver la place (pas de décalage de mise en page).
// position = CSS object-position, pour garder le chien dans le cadre au recadrage.

const raceImages = {}

function toImage(entry) {
  if (!entry) return null
  return {
    src: `/images/races/${entry.file}`,
    width: entry.width,
    height: entry.height,
    alt: entry.alt,
    position: entry.position || '50% 50%',
    source: entry.source,
  }
}

export function getRaceImages(slug) {
  const entry = raceImages[slug]
  if (!entry || !entry.adulte) return null
  return { adulte: toImage(entry.adulte), chiot: toImage(entry.chiot) }
}
