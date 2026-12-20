export const CATEGORY_COLORS = {
  'Santé':        '#1C3D2A',
  'Exercice':     '#2D6444',
  'Nutrition':    '#C9A84C',
  'Race':         '#7a5c1e',
  'Comportement': '#4a7c59',
}

export const CATEGORIES = ['Tous', ...Object.keys(CATEGORY_COLORS)]

// ---------------------------------------------------------------------------
// Hubs de catégorie du blog : /blog/categorie/[slug]
//
// - `category` : valeur exacte du champ `category` des articles.
// - `label` : nom court (menu, fil d'Ariane, pastilles).
// - `featured` : articles phares, dans l'ordre d'affichage (6 au plus).
//   Si un slug disparaît ou s'il en manque, la page complète avec les plus récents.
// - `lede` : réponse directe en 2 phrases sous le H1.
// - `intro` : paragraphes HTML de l'introduction (liens internes contextuels,
//   au plus un lien par page cible, ancres descriptives).
// ---------------------------------------------------------------------------
export const CATEGORY_HUBS = [
  {
    category: 'Santé',
    slug: 'sante',
    label: 'Santé',
    menuLabel: 'Santé du chien',
    eyebrow: 'Blog · Santé',
    slogan: 'Sa santé,',
    accent: 'au quotidien.',
    h1: 'Santé du chien : poids, maladies et suivi au quotidien',
    seoTitle: 'Santé du chien : poids, maladies et suivi au quotidien',
    description:
      'Surpoids, arthrose, chien senior, perte d’appétit : tous nos guides santé pour repérer les signaux d’alerte chez ton chien et savoir quand consulter.',
    lede:
      'La santé de ton chien se joue au quotidien : son poids, son alimentation, son activité et les signaux qu’il t’envoie. Ici, on rassemble nos guides pour repérer tôt ce qui cloche et savoir quand consulter ton vétérinaire.',
    intro: [
      'Le poids est le fil rouge de cette rubrique, parce que c’est le levier sur lequel tu peux agir chaque jour. Commence par vérifier sa silhouette avec <a href="/blog/comment-savoir-si-mon-chien-est-en-surpoids-test-visuel">le test visuel du surpoids</a>, puis compare-le au <a href="/blog/poids-ideal-chien-race-tableau-complet">poids idéal du chien selon sa race</a>. S’il a quelques kilos en trop, <a href="/blog/surpoids-chien-dangers">les dangers du surpoids chez le chien</a> t’expliquent pourquoi agir vite, et <a href="/blog/faire-maigrir-son-chien-programme-8-semaines">le programme pour faire maigrir ton chien</a> te guide semaine après semaine. Le <a href="/blog/suivi-poids-chien-pourquoi-comment">suivi régulier du poids de ton chien</a> t’aide ensuite à repérer une dérive avant qu’elle ne s’installe.',
      'Tu trouveras aussi des guides sur des situations plus précises : <a href="/blog/arthrose-chien-symptomes-exercices-adaptes">l’arthrose et les exercices qui la soulagent</a>, <a href="/blog/mon-chien-ne-mange-plus-causes-et-quand-sinquieter">le chien qui ne mange plus</a> ou les besoins d’un <a href="/blog/chien-senior-adapter-exercice-alimentation-apres-7-ans">chien senior</a>. À l’inverse, si ton chien maigrit sans raison apparente, notre guide sur <a href="/blog/chien-trop-maigre-causes-et-solutions">le chien trop maigre</a> t’aide à en chercher la cause. Ces articles ne remplacent pas une consultation : au moindre doute, ton vétérinaire reste ton premier interlocuteur.',
    ],
    featured: [
      'surpoids-chien-dangers',
      'poids-ideal-chien-race-tableau-complet',
      'faire-maigrir-son-chien-programme-8-semaines',
      'comment-savoir-si-mon-chien-est-en-surpoids-test-visuel',
      'arthrose-chien-symptomes-exercices-adaptes',
      'chien-qui-mange-trop-vite-dangers-et-solutions',
    ],
  },
  {
    category: 'Nutrition',
    slug: 'nutrition',
    label: 'Nutrition',
    menuLabel: 'Alimentation',
    eyebrow: 'Blog · Nutrition',
    slogan: 'Bien le nourrir,',
    accent: 'sans se tromper.',
    h1: 'Alimentation du chien : ration, aliments toxiques et conseils nutrition',
    seoTitle: 'Alimentation du chien : ration et conseils nutrition',
    description:
      'Quantité de croquettes, aliments toxiques, BARF, friandises : nos guides pour bien nourrir ton chien, selon son âge, son poids et son activité.',
    lede:
      'Bien nourrir ton chien, c’est d’abord lui donner la bonne quantité d’un aliment adapté à son âge, son poids et son activité. Nos guides nutrition t’aident à choisir, doser et éviter les erreurs les plus courantes.',
    intro: [
      'Le premier réflexe, c’est de <a href="/blog/quantite-croquettes-chien-calculer-ration">calculer la bonne quantité de croquettes</a> plutôt que de suivre le dos du paquet à l’aveugle ; tu peux aussi le faire en quelques secondes avec <a href="/calculateur-ration-chien">notre calculateur de ration</a>. Garde également sous la main <a href="/blog/aliments-toxiques-chien-liste-complete">la liste des aliments toxiques pour le chien</a> : certains produits du quotidien sont dangereux, même en petite quantité.',
      'Tu t’intéresses aux alternatives aux croquettes ? <a href="/blog/barf-pour-chien-guide-complet-debutants">Notre guide du BARF pour débutants</a> détaille ses avantages, ses risques et les précautions à prendre. Pour les petits plaisirs, découvre <a href="/blog/friandises-pour-chien-lesquelles-choisir-sans-culpabiliser">comment choisir des friandises sans déséquilibrer sa ration</a>. Enfin, <a href="/blog/nutrition-chien-mythes">les mythes sur la nutrition canine</a> t’aideront à faire le tri entre idées reçues et recommandations sérieuses. Avant de changer l’alimentation d’un chien malade, âgé ou en surpoids, demande l’avis de ton vétérinaire : il pourra adapter la ration à son état de santé.',
    ],
    featured: [
      'quantite-croquettes-chien-calculer-ration',
      'aliments-toxiques-chien-liste-complete',
      'friandises-pour-chien-lesquelles-choisir-sans-culpabiliser',
      'barf-pour-chien-guide-complet-debutants',
      'nutrition-chien-mythes',
    ],
  },
  {
    category: 'Exercice',
    slug: 'exercice',
    label: 'Exercice',
    menuLabel: 'Exercice',
    eyebrow: 'Blog · Exercice',
    slogan: 'Le faire bouger,',
    accent: 'juste ce qu’il faut.',
    h1: 'Exercice du chien : promenades, activités et besoins selon la race',
    seoTitle: 'Exercice du chien : promenades, activités, besoins',
    description:
      'Durée des promenades, besoins selon la race, appartement, canicross, natation, fortes chaleurs : nos guides pour faire bouger ton chien sans excès ni carence.',
    lede:
      'Un chien qui se dépense assez est un chien plus équilibré, plus mince et souvent plus calme à la maison. Nos guides t’aident à doser son activité selon sa race, son âge et ton mode de vie.',
    intro: [
      'Tout commence par la balade : <a href="/blog/promener-son-chien-frequence-duree-erreurs-a-eviter">combien de promenades par jour, de quelle durée et avec quelles erreurs à éviter</a>. Les besoins varient beaucoup d’un chien à l’autre, alors vérifie <a href="/blog/exercice-selon-race">le temps d’exercice recommandé selon la race</a> avant de construire sa routine. Tu vis en ville ? Voici <a href="/blog/exercice-chien-appartement-rester-actif-sans-jardin">comment garder ton chien actif en appartement</a>, même sans jardin.',
      'Pour aller plus loin, <a href="/blog/canicross-debutant-comment-commencer-courir-avec-son-chien">le canicross pour débutants</a> et <a href="/blog/natation-chien-bienfaits-precautions">la natation pour chien</a> sont deux activités complètes, à condition de respecter quelques précautions. Et quand les températures grimpent, adapte les sorties avec nos conseils sur <a href="/blog/chien-chaleur-ete-exercice-precautions">l’exercice du chien par forte chaleur</a>. Certaines races très sportives demandent un programme sur mesure, comme le montre notre <a href="/blog/golden-retriever-programme-exercice-ideal">programme d’exercice pour le golden retriever</a>. Dans tous les cas, augmente l’effort progressivement et surveille les signes de fatigue : un chien qui halète fort, traîne ou boite a besoin de repos.',
    ],
    featured: [
      'promener-son-chien-frequence-duree-erreurs-a-eviter',
      'exercice-selon-race',
      'exercice-chien-appartement-rester-actif-sans-jardin',
      'canicross-debutant-comment-commencer-courir-avec-son-chien',
      'natation-chien-bienfaits-precautions',
      'chien-chaleur-ete-exercice-precautions',
    ],
  },
  {
    category: 'Comportement',
    slug: 'comportement',
    label: 'Comportement',
    menuLabel: 'Comportement',
    eyebrow: 'Blog · Comportement',
    slogan: 'Le comprendre,',
    accent: 'pour mieux l’aider.',
    h1: 'Comportement du chien : anxiété, ennui, hyperactivité et routine',
    seoTitle: 'Comportement du chien : anxiété, ennui, routine',
    description:
      'Anxiété de séparation, ennui, hyperactivité, adaptation après adoption : nos guides pour comprendre le comportement de ton chien et l’aider avec douceur.',
    lede:
      'Agitation, destructions, refus d’avancer : la plupart des comportements qui posent problème ont une cause, comme un besoin mal comblé, un stress ou un changement de rythme. Nos guides t’aident à comprendre ce que ton chien exprime et à y répondre avec douceur.',
    intro: [
      'Si ton chien détruit ou s’agite dès que tu pars, commence par <a href="/blog/anxiete-separation-chien-solutions">les solutions contre l’anxiété de séparation</a>. Un chien qui tourne en rond peut aussi simplement manquer de stimulation : apprends à repérer <a href="/blog/chien-qui-s-ennuie-7-signes-comment-y-remedier">les signes d’un chien qui s’ennuie</a> et découvre <a href="/blog/chien-hyperactif-comment-calmer-naturellement">comment calmer un chien hyperactif naturellement</a>.',
      'Dans la plupart des cas, la patience et la constance font plus que les solutions miracles. La régularité compte beaucoup : <a href="/blog/routine-quotidienne-chien-importance-horaires">une routine quotidienne avec des horaires fixes</a> rassure de nombreux chiens. Tu viens d’adopter ? <a href="/blog/regle-333-adoption-chien">La règle du 3-3-3</a> décrit les étapes de son adaptation dans son nouveau foyer. Et si ton chien refuse d’avancer en balade, <a href="/blog/chien-qui-ne-veut-pas-marcher-causes-et-solutions">ce guide sur le chien qui ne veut pas marcher</a> t’aide à en trouver la cause. Face à un changement brutal de comportement, parles-en à ton vétérinaire.',
    ],
    featured: [
      'anxiete-separation-chien-solutions',
      'chien-hyperactif-comment-calmer-naturellement',
      'chien-qui-s-ennuie-7-signes-comment-y-remedier',
      'regle-333-adoption-chien',
      'routine-quotidienne-chien-importance-horaires',
      'chien-qui-ne-veut-pas-marcher-causes-et-solutions',
    ],
  },
  {
    category: 'Race',
    slug: 'race',
    label: 'Races',
    menuLabel: 'Conseils par race',
    eyebrow: 'Blog · Races',
    slogan: 'Chaque race,',
    accent: 'ses besoins.',
    h1: 'Conseils par race de chien : poids, santé et exercice',
    seoTitle: 'Conseils par race de chien : poids, santé, exercice',
    description:
      'Beagle, labrador, berger allemand, cavalier King Charles : nos guides race par race pour adapter l’alimentation, l’exercice et le suivi du poids de ton chien.',
    lede:
      'Chaque race a ses points forts et ses fragilités : prise de poids facile, articulations sensibles, besoins d’exercice très différents. Nos guides par race t’aident à adapter l’alimentation, l’activité et le suivi de santé à ton chien.',
    intro: [
      'Certaines races sont connues pour leur appétit : découvre <a href="/blog/beagle-surpoids-pourquoi-cette-race-grossit-facilement">pourquoi le beagle grossit si facilement</a> et comment gérer <a href="/blog/labrador-exercice-alimentation-gestion-poids">l’exercice et l’alimentation du labrador</a> pour garder son poids sous contrôle. D’autres demandent surtout de la vigilance côté articulations, comme <a href="/blog/berger-allemand-exercice-problemes-articulaires">le berger allemand</a>, ou un suivi attentif, comme <a href="/blog/cavalier-king-charles-sante-poids-activite">le cavalier King Charles</a>.',
      'Pour situer ton chien, compare-le au <a href="/blog/poids-ideal-chien-race-tableau-complet">tableau des poids idéaux par race</a> et vérifie <a href="/blog/exercice-selon-race">son besoin d’exercice selon sa race</a>. De nouvelles races arrivent régulièrement : si la tienne n’est pas encore là, ces repères généraux restent valables. Garde aussi en tête que ces guides décrivent des tendances, pas une règle absolue : deux chiens de la même race peuvent avoir des besoins différents selon leur âge, leur stérilisation et leur niveau d’activité. Ton vétérinaire reste le mieux placé pour fixer un poids cible adapté à ton compagnon.',
    ],
    featured: [
      'labrador-exercice-alimentation-gestion-poids',
      'beagle-surpoids-pourquoi-cette-race-grossit-facilement',
      'berger-allemand-exercice-problemes-articulaires',
      'cavalier-king-charles-sante-poids-activite',
    ],
  },
]

export const FEATURED_PER_HUB = 6

export function getHubBySlug(slug) {
  return CATEGORY_HUBS.find((h) => h.slug === slug) || null
}

export function getHubByCategory(category) {
  return CATEGORY_HUBS.find((h) => h.category === category) || null
}

export function hubPath(hub) {
  return `/blog/categorie/${hub.slug}`
}
