// Cover photo for each blog article, keyed by slug.
// Photos: Pexels (free commercial use, no attribution required).
// Articles without an entry fall back to the coloured category block.
// `position` = CSS object-position, to keep the dog in frame when cropped.

const articleImages = {
  'puces-chien-reconnaitre-eliminer': {
    alt: "Cocker spaniel au pelage roux allongé dans l'herbe, en train de se gratter vigoureusement avec la patte arrière",
  },
  'antiparasitaire-chien-comprime-pipette-collier': {
    alt: "Chiot au pelage roux assis sur un sol sablonneux, en train de se gratter l'oreille avec la patte arrière",
  },
  'programme-sport-chien-planning-personnalise': {
    alt: "Rottweiler en harnais marchant d'un bon pas en laisse aux côtés de son maître, au bord de l'eau",
  },
  'surpoids-chien-dangers': {
    alt: "Chien blanc trapu et enveloppé, debout sur le sol d'un marché",
  },
  'nutrition-chien-mythes': {
    alt: 'Chien au pelage fauve mangeant des croquettes dans une gamelle blanche',
  },
  'age-chien-sante': {
    alt: "Vétérinaire auscultant un petit Spitz avec un stéthoscope sur une table d'examen",
  },
  'exercice-selon-race': {
    alt: "Chien au pelage roux courant joyeusement dans les hautes herbes d'un pré",
  },
  'regle-333-adoption-chien': {
    alt: 'Femme souriante serrant son chien contre elle dans un parc',
    position: '55% 35%',
  },
  'mon-chien-ne-mange-plus-causes-et-quand-sinquieter': {
    alt: "Chien roux couché au sol, la tête posée sur ses pattes, à côté d'une gamelle",
    position: '50% 70%',
  },
  'arthrose-chien-symptomes-exercices-adaptes': {
    alt: "Beagle âgé au museau grisonnant couché dans l'herbe",
  },
  'promener-son-chien-frequence-duree-erreurs-a-eviter': {
    alt: 'Femme promenant un Labrador chocolat en laisse sur un chemin par temps de brouillard',
  },
  'beagle-surpoids-pourquoi-cette-race-grossit-facilement': {
    alt: "Beagle portant un foulard rouge en promenade sur une allée de parc",
  },
  'canicross-debutant-comment-commencer-courir-avec-son-chien': {
    alt: 'Coureur relié à son Berger Allemand pendant une course de canicross',
    position: '50% 30%',
  },
  'berger-allemand-exercice-problemes-articulaires': {
    alt: "Berger Allemand assis dans les hautes herbes d'une prairie",
  },
  'barf-pour-chien-guide-complet-debutants': {
    alt: "Shiba Inu observant la vitrine d'une boucherie remplie de viande crue",
  },
  'routine-quotidienne-chien-importance-horaires': {
    alt: "Shiba Inu en harnais bleu, dressé contre la porte d'entrée, attendant sa promenade",
    position: '50% 30%',
  },
  'poids-ideal-chien-race-tableau-complet': {
    alt: 'Plusieurs chiens de races et de gabarits différents, dont un Carlin, assis côte à côte',
  },
  'labrador-exercice-alimentation-gestion-poids': {
    alt: "Labrador noir marchant dans un champ d'herbe",
  },
  'aliments-toxiques-chien-liste-complete': {
    alt: 'Chien au pelage roux et blanc regardant avec envie de la nourriture posée sur une table',
    position: '50% 40%',
  },
  'cavalier-king-charles-sante-poids-activite': {
    alt: 'Cavalier King Charles tricolore debout sur une pelouse devant un treillage en bois',
  },
  'comment-savoir-si-mon-chien-est-en-surpoids-test-visuel': {
    alt: 'Chien blanc vu de profil, debout sur une pelouse',
  },
  'chien-qui-mange-trop-vite-dangers-et-solutions': {
    alt: 'Jeune chien au pelage doré mangeant des croquettes éparpillées sur le sol',
  },
  'natation-chien-bienfaits-precautions': {
    alt: 'Chien noir nageant dans une rivière calme',
  },
  'chien-senior-adapter-exercice-alimentation-apres-7-ans': {
    alt: 'Portrait en gros plan d’un vieux Labrador chocolat au museau blanchi',
    position: '50% 45%',
  },
  'chien-qui-s-ennuie-7-signes-comment-y-remedier': {
    alt: 'Deux Beagles allongés sur un canapé, l’air désœuvré',
  },
  'golden-retriever-programme-exercice-ideal': {
    alt: 'Golden Retriever debout dans une clairière ensoleillée, le regard attentif',
    position: '50% 30%',
  },
  'friandises-pour-chien-lesquelles-choisir-sans-culpabiliser': {
    alt: 'Shiba Inu prenant délicatement une friandise dans la main de son maître',
    position: '50% 55%',
  },
  'chien-hyperactif-comment-calmer-naturellement': {
    alt: "Chien roux courant dans un parc, plein d'énergie",
    position: '50% 55%',
  },
  'bouledogue-francais-besoins-specifiques-precautions': {
    alt: "Bouledogue français noir et blanc debout sur l'herbe",
  },
  'chien-qui-ne-veut-pas-marcher-causes-et-solutions': {
    alt: 'Berger Allemand en harnais couché sur un chemin pavé, refusant d’avancer',
    position: '50% 45%',
  },
  'faire-maigrir-son-chien-programme-8-semaines': {
    alt: 'Homme marchant avec son chien sur un sentier forestier',
    position: '50% 25%',
  },
  'application-chien-sante-outils-suivi': {
    alt: "Jeune femme allongée dans l'herbe d'un parc consultant son smartphone, à côté de son petit chien blanc et noir assis",
    position: '70% 50%',
  },
  'quantite-croquettes-chien-calculer-ration': {
    alt: "Beagle au pelage tricolore le museau dans une gamelle en métal remplie de croquettes, sur l'herbe",
  },
  'anxiete-separation-chien-solutions': {
    alt: "Chiot blanc au pelage duveteux assis seul sur le sol, le regard baissé et l'air triste",
    position: '60% 50%',
  },
  'chien-trop-maigre-causes-et-solutions': {
    alt: "Chien blanc très maigre, côtes apparentes, debout sur un chemin et regardant vers l'objectif",
    position: '70% 50%',
  },
  'chien-chaleur-ete-exercice-precautions': {
    alt: "Petit chien au pelage clair et mouillé jouant avec un jet d'eau de tuyau d'arrosage sur une pelouse ensoleillée",
    position: '50% 70%',
  },
  'exercice-chien-appartement-rester-actif-sans-jardin': {
    alt: "Chien blanc bouclé debout sur le parquet d'un salon lumineux pendant qu'un enfant saute en l'air",
    position: '0% 70%',
  },
  'suivi-poids-chien-pourquoi-comment': {
    alt: "Chiot examiné par un vétérinaire qui pose un stéthoscope sur son flanc, sur une table d'examen",
    position: '25% 50%',
  },
  'rpc-chien-calcul-rapport-protido-calorique': {
    alt: "Cocker spaniel au pelage roux allongé sur un carrelage, à côté d'une gamelle en inox remplie de croquettes",
  },
  'adoption-chien-demarches-budget-questions': {
    alt: "Chien croisé blanc et fauve, langue pendante, assis dans l'herbe et regardant au loin",
  },
  'vermifuge-chien-quand-frequence-produits': {
    alt: "Chiot gris aux yeux bleus debout sur une table d'examen, ausculté au stéthoscope par un vétérinaire",
    position: '50% 65%',
  },
  'jeux-intelligence-chien-idees-sans-achat': {
    alt: "Petit chien au pelage roux et long, le museau près du sol, qui renifle des fleurs dans l'herbe",
    position: '40% 50%',
  },
  'tique-chien-comment-la-retirer-et-quand-sinquieter': {
    alt: "Labrador au pelage sable et au collier rouge, assis dans les hautes herbes d'un champ, la gueule entrouverte",
  },
  'sterilisation-chien-prise-de-poids-ration': {
    alt: "Chien adulte noir et feu en collier, penché pour manger des croquettes dans une gamelle, à côté de deux autres gamelles pleines",
    position: '35% 50%',
  },
  'gestation-chien-duree-etapes-alimentation': {
    alt: "Chienne gestante au pelage crème, couchée sur le flanc sur un sol sablonneux, le ventre arrondi et les mamelles bien visibles",
  },
  'pourquoi-mon-chien-mange-de-lherbe-et-quand-sinquieter': {
    alt: "Yorkshire terrier au pelage gris et fauve, le museau dans l'herbe d'une pelouse, devant une maison en bois",
    position: '50% 65%',
  },
}

export function getArticleImage(slug) {
  const entry = articleImages[slug]
  if (!entry) return null
  return {
    src: entry.src || `/images/blog/${slug}.jpg`,
    alt: entry.alt,
    position: entry.position || '50% 50%',
  }
}
