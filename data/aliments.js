// Fiches aliments « Mon chien peut-il manger… ? » : données sourcées (lot 1 le 20/12/2026, lot 2 le 28/12/2026).
// `updated` (facultatif) : date de mise à jour propre à une fiche ; sinon ALIMENTS_UPDATED.
// Chaque information a sa source (champ url). Voir README, section « Fiches aliments ».

export const ALIMENTS_UPDATED = '2026-12-20'

export const ALIMENTS_GENERAL = {
  "treatsRule": [
    {
      "label": "WSAVA (World Small Animal Veterinary Association) – Feeding treats to your dog (fiche propriétaires, Global Nutrition Toolkit)",
      "url": "https://wsava.org/wp-content/uploads/2024/06/Feeding-treats-to-your-dog-v2.pdf"
    },
    {
      "label": "AAHA (American Animal Hospital Association) – 9 Things You Should Know About AAHA’s Weight Management Guidelines",
      "url": "https://aaha.org/resources/weight-management/"
    },
    {
      "label": "Tufts Petfoodology (Cummings School of Veterinary Medicine) – Treat Options for Dogs and Cats Without Unbalancing Their Diet, D. E. Linder, 21/10/2021",
      "url": "https://sites.tufts.edu/petfoodology/2021/10/21/treat-options-for-dogs-and-cats-without-unbalancing-their-diet/"
    }
  ],
  "poisonCenters": [
    {
      "name": "Centre National d’Informations Toxicologiques Vétérinaires",
      "full": "Centre National d’Informations Toxicologiques Vétérinaires (CNITV) – VetAgro Sup, Marcy-l’Étoile (Lyon)",
      "phone": "04 78 87 10 40",
      "hours": "de 8 h 30 à minuit, 7 jours sur 7",
      "url": "https://www.cnitv.fr/Contact"
    },
    {
      "name": "Centre Antipoison Animal et Environnemental de l’Ouest",
      "full": "Centre Antipoison Animal et Environnemental de l’Ouest (CAPAE-Ouest) – Oniris, Nantes",
      "phone": "02 40 68 77 40",
      "hours": "de 8 h 30 à minuit, 7 jours sur 7",
      "url": "https://chuv.oniris-nantes.fr/accueil/centre-anti-poison"
    }
  ],
  "firstAid": [
    {
      "text": "Si le chien a été exposé à un produit toxique, contacter en priorité son vétérinaire, qui indiquera la conduite à tenir. Le centre antipoison (CNITV) peut aussi être joint par téléphone.",
      "label": "CNITV (VetAgro Sup) – Contact",
      "url": "https://www.cnitv.fr/Contact"
    },
    {
      "text": "En cas d’ingestion accidentelle (par exemple d’un médicament humain), contacter rapidement un vétérinaire ou un centre antipoison vétérinaire.",
      "label": "ANSES – Prudence avant de donner à un animal un médicament pour humains",
      "url": "https://www.anses.fr/fr/content/prudence-animal-medicament-humains"
    },
    {
      "text": "Ne pas attendre : au moindre signe inhabituel ou en cas d’ingestion suspectée, le premier réflexe est d’appeler un vétérinaire.",
      "label": "University of Illinois College of Veterinary Medicine – What to Do When Your Pet Gets into Household Toxins (D. Engel, 12/06/2017)",
      "url": "https://vetmed.illinois.edu/pet-health-columns/pets-household-toxins/"
    },
    {
      "text": "Ne jamais faire vomir le chien soi-même à la maison : certains toxiques abîment l’œsophage en remontant ou peuvent être inhalés.",
      "label": "University of Illinois College of Veterinary Medicine – What to Do When Your Pet Gets into Household Toxins (D. Engel, 12/06/2017)",
      "url": "https://vetmed.illinois.edu/pet-health-columns/pets-household-toxins/"
    },
    {
      "text": "Noter ce que le chien a avalé, en quelle quantité et à quelle heure : ce sont les premières questions posées par le vétérinaire.",
      "label": "University of Illinois College of Veterinary Medicine – What to Do When Your Pet Gets into Household Toxins (D. Engel, 12/06/2017)",
      "url": "https://vetmed.illinois.edu/pet-health-columns/pets-household-toxins/"
    },
    {
      "text": "Apporter l’étiquette ou l’emballage du produit avalé chez le vétérinaire.",
      "label": "University of Illinois College of Veterinary Medicine – What to Do When Your Pet Gets into Household Toxins (D. Engel, 12/06/2017)",
      "url": "https://vetmed.illinois.edu/pet-health-columns/pets-household-toxins/"
    }
  ]
}

export const ALIMENTS = [
  {
    "slug": "banane",
    "name": "Banane",
    "partitive": "de la banane",
    "definite": "la banane",
    "of": "de banane",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "La banane n’est pas toxique pour le chien et peut être donnée avec modération. En raison de sa forte teneur en sucre, l’AKC indique qu’elle doit rester une friandise et non une part de l’alimentation principale ; la peau, difficile à digérer, doit être retirée.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Bananas?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Toujours retirer la peau. La banane peut être écrasée dans la ration, mélangée à un peu de beurre de cacahuète adapté au chien, glissée dans un jouet puis congelée, ou donnée pelée, coupée en petits morceaux et congelée (AKC).",
    "partsToAvoid": [
      {
        "part": "peau",
        "why": "non toxique mais difficile à digérer : inconfort gastro-intestinal, voire obstruction intestinale dans certains cas",
        "source": "AKC – Can Dogs Eat Bananas?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/"
      }
    ],
    "benefits": "Selon l’AKC, la banane apporte du potassium, de la vitamine B6, de la vitamine C, des fibres et du magnésium (ainsi que de la biotine et du cuivre d’après la liste générale de l’AKC).",
    "risks": [
      {
        "text": "Forte teneur en sucres naturels : à donner comme friandise, pas comme part de l’alimentation principale.",
        "source": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      },
      {
        "text": "En excès : apport calorique superflu et troubles digestifs chez certains chiens.",
        "source": "AKC – Can Dogs Eat Bananas?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/"
      },
      {
        "text": "Peau ingérée : inconfort gastro-intestinal, voire obstruction intestinale.",
        "source": "AKC – Can Dogs Eat Bananas?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/"
      }
    ],
    "symptoms": [
      "troubles digestifs (en cas d’excès)",
      "inconfort gastro-intestinal (peau ingérée)",
      "obstruction intestinale (peau ingérée, dans certains cas)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Bananas?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bananas/"
    },
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien. Repère donné par UC Davis : 34 g de banane (1/4 d’une grosse banane) apportent 30 kcal ; 28 g (1/8 de tasse, écrasée) apportent 25 kcal.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 92,
      "food": "Banane crue, en rondelles",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/arsuserfiles/80400525/data/hg72/hg72_2002.pdf"
    }
  },
  {
    "slug": "fraise",
    "name": "Fraise",
    "partitive": "des fraises",
    "definite": "les fraises",
    "of": "de fraises",
    "family": "fruit",
    "verdict": "oui",
    "verdictText": "Selon l’AKC, la fraise convient à la plupart des chiens en petite quantité. Elle est peu calorique, mais contient des sucres naturels : elle se donne en friandise occasionnelle.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Laver soigneusement, retirer la queue et les feuilles, couper en petits morceaux. Pour les petits chiens, écraser ou réduire en purée dans la gamelle. Les morceaux congelés font une friandise rafraîchissante. Introduire en petite quantité et surveiller la digestion. Éviter les fraises en conserve ou au sirop (AKC).",
    "partsToAvoid": [
      {
        "part": "queue et feuilles",
        "why": "non toxiques mais peuvent provoquer des troubles digestifs",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "part": "fraises en conserve ou au sirop",
        "why": "trop sucrées ; peuvent contenir des édulcorants comme le xylitol, toxique pour le chien",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      }
    ],
    "benefits": "Selon l’AKC, la fraise est peu calorique et apporte des antioxydants, des fibres et de la vitamine C.",
    "risks": [
      {
        "text": "Fraise entière : risque d’étouffement, surtout chez les petites races.",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "text": "Sucres naturels : à surveiller chez les chiens diabétiques ou en surpoids ; demander l’avis du vétérinaire pour ces chiens et ceux à l’estomac sensible.",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "text": "Trop de fraises d’un coup : selles molles ou diarrhée.",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "text": "Réaction allergique rare : surveiller démangeaisons, gonflement ou changements digestifs après la première prise.",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      },
      {
        "text": "Produits transformés à la fraise : sucres ajoutés, conservateurs ou xylitol possibles.",
        "source": "AKC – Can Dogs Eat Strawberries?",
        "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
      }
    ],
    "symptoms": [
      "selles molles",
      "diarrhée",
      "démangeaisons (allergie, rare)",
      "gonflement (allergie, rare)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Strawberries?",
      "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
    },
    "limit": {
      "text": "Les friandises ne doivent pas dépasser 10 % des calories quotidiennes. L’AKC propose comme point de départ 1 à 3 fraises par jour selon le gabarit, moins pour les petits chiens.",
      "source": "AKC – Can Dogs Eat Strawberries?",
      "url": "https://www.akc.org/learn/dog-health/feed-dog-strawberries"
    },
    "toxicity": null,
    "kcal": {
      "value": 30,
      "food": "Fraise crue, équeutée, en tranches",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/arsuserfiles/80400525/data/hg72/hg72_2002.pdf"
    }
  },
  {
    "slug": "melon",
    "name": "Melon",
    "partitive": "du melon",
    "definite": "le melon",
    "of": "de melon",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "Selon l’AKC, le melon (cantaloup) peut être donné au chien avec modération. Il est riche en sucre et peut ne pas convenir aux chiens diabétiques ou en surpoids ; l’écorce et les graines ne doivent pas être données.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Cantaloupe?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cantaloupe/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Donner uniquement la chair, sans écorce ni graines. L’AKC suggère de congeler des billes ou des cubes de melon pour en faire une friandise rafraîchissante en été.",
    "partsToAvoid": [
      {
        "part": "écorce",
        "why": "peut provoquer des troubles gastro-intestinaux, s’accumuler dans le tube digestif (obstruction) et présente un risque d’étouffement",
        "source": "AKC – Can Dogs Eat Cantaloupe?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cantaloupe/"
      },
      {
        "part": "graines",
        "why": "inoffensives en elles-mêmes, mais à ne pas donner volontairement à cause du risque d’étouffement",
        "source": "AKC – Can Dogs Eat Cantaloupe?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cantaloupe/"
      }
    ],
    "benefits": "Selon l’AKC, le melon est une excellente source de fibres alimentaires et apporte des vitamines B6, A et C, de la niacine, des folates et du potassium ; il est peu calorique et riche en eau.",
    "risks": [
      {
        "text": "Riche en sucre : à limiter, surtout chez les chiens en surpoids ou diabétiques.",
        "source": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      },
      {
        "text": "Écorce ingérée : troubles gastro-intestinaux, obstruction digestive, étouffement.",
        "source": "AKC – Can Dogs Eat Cantaloupe?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cantaloupe/"
      },
      {
        "text": "Excès de friandises en général : risque d’obésité.",
        "source": "AKC – Can Dogs Eat Cantaloupe?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cantaloupe/"
      }
    ],
    "symptoms": [],
    "symptomsSource": null,
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien (la fiche UC Davis donne le melon miel en repère : 44 g, soit 1/4 de tasse en billes, apportent 16 kcal ; le cantaloup n’y figure pas).",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 35,
      "food": "Melon cantaloup cru, en cubes",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/arsuserfiles/80400525/data/hg72/hg72_2002.pdf"
    }
  },
  {
    "slug": "chocolat",
    "name": "Chocolat",
    "partitive": "du chocolat",
    "definite": "le chocolat",
    "of": "de chocolat",
    "family": "sucrerie",
    "verdict": "toxique",
    "verdictText": "Le chocolat contient des méthylxanthines (surtout de la théobromine, plus un peu de caféine) : des signes digestifs peuvent apparaître dès 20 mg/kg, des effets cardiaques vers 40-50 mg/kg et des convulsions à partir de 60 mg/kg. Plus le chocolat est foncé (riche en cacao), plus le risque est élevé ; le chocolat à cuire et le cacao en poudre sont les plus concentrés.",
    "verdictSources": [
      {
        "label": "Merck Veterinary Manual – Chocolate Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      },
      {
        "label": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "label": "Pet Poison Helpline – Can Dogs Die From Eating Chocolate?",
        "url": "https://www.petpoisonhelpline.com/?p=14012"
      }
    ],
    "preparation": null,
    "partsToAvoid": [],
    "benefits": null,
    "risks": [
      {
        "text": "Intoxication aux méthylxanthines (théobromine, caféine) : troubles digestifs, agitation, troubles du rythme cardiaque, tremblements, convulsions, voire mort ; le risque augmente avec la teneur en cacao.",
        "source": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "text": "La mort survient généralement par arythmie, hyperthermie ou insuffisance respiratoire.",
        "source": "Merck Veterinary Manual – Chocolate Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
      },
      {
        "text": "La teneur en matières grasses du chocolat expose aussi à un risque de pancréatite.",
        "source": "Pet Poison Helpline – Can Dogs Die From Eating Chocolate?",
        "url": "https://www.petpoisonhelpline.com/?p=14012"
      },
      {
        "text": "Repères de quantité donnés par le Pet Poison Helpline (en onces par livre de poids, converties ici) : au-delà de 0,5 oz/lb de chocolat au lait (≈ 31 g par kg de poids), le chien peut être à risque ; au-delà de 0,13 oz/lb de chocolat noir ou mi-sucré (≈ 8 g/kg), une intoxication est possible ; pour le chocolat à cuire, toute quantité justifie un traitement d’urgence.",
        "source": "Pet Poison Helpline – Can Dogs Die From Eating Chocolate?",
        "url": "https://www.petpoisonhelpline.com/?p=14012"
      }
    ],
    "symptoms": [
      "soif excessive (polydipsie)",
      "vomissements",
      "diarrhée",
      "ballonnement abdominal",
      "agitation",
      "hyperactivité",
      "urines abondantes (polyurie)",
      "démarche ébrieuse (ataxie)",
      "tremblements",
      "convulsions",
      "accélération du rythme cardiaque (tachycardie)",
      "extrasystoles ventriculaires",
      "hyperthermie",
      "hypertension ou hypotension",
      "ralentissement du rythme cardiaque (bradycardie)",
      "coma"
    ],
    "symptomsSource": {
      "label": "Merck Veterinary Manual – Chocolate Toxicosis in Animals",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
    },
    "limit": null,
    "toxicity": {
      "compound": "théobromine (et caféine) – méthylxanthines",
      "mechanism": "Les méthylxanthines bloquent les récepteurs de l’adénosine, augmentent le calcium intracellulaire, inhibent la phosphodiestérase (hausse de l’AMP cyclique) et pourraient augmenter l’adrénaline et la noradrénaline.",
      "thresholds": [
        {
          "dose": 20,
          "doseMax": null,
          "effect": "signes légers : vomissements, diarrhée, soif excessive (polydipsie)"
        },
        {
          "dose": 40,
          "doseMax": 50,
          "effect": "effets cardiotoxiques (40 à 50 mg/kg)"
        },
        {
          "dose": 60,
          "doseMax": null,
          "effect": "convulsions (à partir de 60 mg/kg)"
        },
        {
          "dose": 100,
          "doseMax": 200,
          "effect": "DL50 orale rapportée de 100 à 200 mg/kg pour la caféine et la théobromine"
        },
        {
          "dose": null,
          "doseMax": null,
          "effect": "chocolat au lait : environ 62 g par kg de poids (1 oz/lb) est potentiellement mortel"
        }
      ],
      "noSafeDose": false,
      "onset": "Signes cliniques généralement 6 à 12 h après l’ingestion ; ils peuvent persister jusqu’à 72 h dans les cas graves (demi-vie de la théobromine chez le chien : 17,5 h ; caféine : 4,5 h).",
      "source": "Merck Veterinary Manual – Chocolate Toxicosis in Animals",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals",
      "content": [
        {
          "food": "chocolat blanc",
          "mgPer100g": 4,
          "mgPer100gMin": null,
          "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
        },
        {
          "food": "chocolat au lait",
          "mgPer100g": 230,
          "mgPer100gMin": null,
          "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
        },
        {
          "food": "chocolat noir (mi-sucré et noir sucré)",
          "mgPer100g": 560,
          "mgPer100gMin": 530,
          "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
        },
        {
          "food": "chocolat à cuire non sucré",
          "mgPer100g": 1550,
          "mgPer100gMin": null,
          "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
        },
        {
          "food": "cacao en poudre",
          "mgPer100g": 2850,
          "mgPer100gMin": null,
          "url": "https://www.merckvetmanual.com/toxicology/food-hazards/chocolate-toxicosis-in-animals"
        }
      ]
    },
    "kcal": {
      "value": 578,
      "food": "Chocolate, dark, 60-69% cacao solids",
      "source": "USDA, Standard Reference Legacy",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    }
  },
  {
    "slug": "ananas",
    "name": "Ananas",
    "partitive": "de l’ananas",
    "definite": "l’ananas",
    "of": "d’ananas",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "L’ananas cru, en petite quantité, est une friandise saine pour le chien, à condition de retirer l’écorce épineuse, la couronne et le cœur fibreux. Sa richesse en fibres et en sucres naturels peut perturber la digestion s’il est donné en grande quantité, et l’ananas en conserve au sirop est à éviter.",
    "verdictSources": [
      {
        "label": "American Kennel Club – Can Dogs Eat Pineapple?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      },
      {
        "label": "American Kennel Club – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Donner de l’ananas frais et cru, épluché, sans le cœur, coupé en petits morceaux. Des morceaux d’ananas frais congelés peuvent servir de friandise en été. Éviter l’ananas en conserve, dont le sirop est trop sucré.",
    "partsToAvoid": [
      {
        "part": "écorce (peau épineuse)",
        "why": "peut provoquer une obstruction digestive",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      },
      {
        "part": "cœur",
        "why": "dur et fibreux, peut provoquer une obstruction digestive",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      },
      {
        "part": "couronne (feuilles)",
        "why": "à retirer avant de donner le fruit",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "benefits": "Selon l’AKC, l’ananas apporte de la vitamine C, de la thiamine, de la riboflavine, de la niacine, de la vitamine B6, des folates, du manganèse, du cuivre, du potassium, du magnésium et du fer (plus un peu de calcium, phosphore et zinc). Il contient aussi de la bromélaïne.",
    "risks": [
      {
        "text": "Riche en fibres et en sucres naturels : en grande quantité, il peut provoquer des troubles digestifs, dont une diarrhée.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      },
      {
        "text": "Le cœur et l’écorce peuvent provoquer une obstruction digestive.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      },
      {
        "text": "L’ananas en conserve au sirop contient trop de sucre.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
      }
    ],
    "symptoms": [
      "diarrhée",
      "maux de ventre (troubles digestifs)"
    ],
    "symptomsSource": {
      "label": "American Kennel Club – Can Dogs Eat Pineapple?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
    },
    "limit": {
      "text": "Quelques morceaux d’ananas cru suffisent généralement pour la plupart des chiens ; surveiller le chien la première fois qu’il en mange.",
      "source": "American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pineapple/"
    },
    "toxicity": null,
    "kcal": {
      "value": 50,
      "food": "Pineapple, raw, all varieties",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "carotte",
    "name": "Carotte",
    "partitive": "des carottes",
    "definite": "les carottes",
    "of": "de carotte",
    "family": "legume",
    "verdict": "oui",
    "verdictText": "Le chien peut manger des carottes : l’AKC les présente comme une friandise saine et peu calorique, crues ou cuites. Le seul risque cité est l’étouffement si les morceaux sont trop gros.",
    "verdictSources": [
      {
        "label": "American Kennel Club – Can Dogs Eat Carrots?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-carrots/"
      },
      {
        "label": "American Kennel Club – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Crue ou cuite, nature, éventuellement ajoutée au repas. Laver et/ou éplucher la carotte pour retirer terre et pesticides, puis la couper en petits morceaux pour éviter l’étouffement. Certains vétérinaires conseillent des carottes froides ou congelées pour les chiots en période de dentition.",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, la carotte est peu calorique et apporte de la vitamine A (bêta-carotène), du potassium et des fibres ; la mastiquer pourrait être bénéfique pour les dents.",
    "risks": [
      {
        "text": "Risque d’étouffement avec une carotte entière ou de gros bâtonnets : couper en petits morceaux.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-carrots/"
      }
    ],
    "symptoms": [],
    "symptomsSource": null,
    "limit": null,
    "toxicity": null,
    "kcal": {
      "value": 41,
      "food": "Carrots, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    }
  },
  {
    "slug": "pasteque",
    "name": "Pastèque",
    "partitive": "de la pastèque",
    "definite": "la pastèque",
    "of": "de pastèque",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "Selon l’AKC, la pastèque convient au chien à condition d’être bien préparée : il faut retirer toutes les graines et l’écorce, qui peuvent provoquer une obstruction intestinale. Elle reste une friandise occasionnelle.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Watermelon?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-watermelon/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Retirer toutes les graines et l’écorce dure. Servir quelques petits morceaux de chair, frais ou congelés, en purée, ou en friandise au yaourt (sans xylitol ni autre édulcorant) (AKC).",
    "partsToAvoid": [
      {
        "part": "graines",
        "why": "risque d’étouffement, surtout chez les petits chiens, et d’obstruction intestinale si elles sont nombreuses",
        "source": "AKC – Can Dogs Eat Watermelon?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-watermelon/"
      },
      {
        "part": "écorce",
        "why": "difficile à digérer ; peut provoquer des maux d’estomac ou une obstruction si elle est avalée en gros morceaux",
        "source": "AKC – Can Dogs Eat Watermelon?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-watermelon/"
      }
    ],
    "benefits": "Selon l’AKC, la pastèque est peu calorique (environ 50 kcal par tasse) et apporte des vitamines A, B6 et C ainsi que du potassium. Composée d’environ 92 % d’eau, elle aide à hydrater le chien par temps chaud ; elle ne contient ni matières grasses ni cholestérol.",
    "risks": [
      {
        "text": "En excès : inconfort digestif ou diarrhée, à cause de ses sucres naturels et de ses fibres.",
        "source": "AKC – Can Dogs Eat Watermelon?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-watermelon/"
      },
      {
        "text": "Graines et écorce : étouffement et obstruction intestinale.",
        "source": "AKC – Fruits and Vegetables Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "symptoms": [
      "vomissements persistants",
      "diarrhée",
      "inconfort abdominal",
      "perte d’appétit",
      "difficulté à faire ses selles"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Watermelon?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-watermelon/"
    },
    "limit": {
      "text": "Les friandises ne doivent pas dépasser 10 % des calories quotidiennes. Repère UC Davis : 76 g de pastèque en dés (1/2 tasse) apportent 23 kcal ; quelques petits morceaux suffisent selon l’AKC.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 32,
      "food": "Pastèque crue, en dés",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/arsuserfiles/80400525/data/hg72/hg72_2002.pdf"
    }
  },
  {
    "slug": "pomme",
    "name": "Pomme",
    "partitive": "de la pomme",
    "definite": "la pomme",
    "of": "de pomme",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "La chair de pomme peut être donnée au chien avec modération (une ou deux tranches). Il faut retirer les pépins, le trognon et la queue : les pépins contiennent un glycoside cyanogène qui libère du cyanure s’ils sont mâchés, et le trognon peut provoquer un étouffement.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Apples?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
      },
      {
        "label": "ASPCA – Pet Parents: Beware of These Four Fall Toxins",
        "url": "https://www.aspca.org/news/pet-parents-beware-these-four-fall-toxins"
      },
      {
        "label": "ASPCA Animal Poison Control – Apple (Malus sylvestrus)",
        "url": "https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/apple"
      }
    ],
    "preparation": "Laver et frotter la pomme, surtout si elle vient du commerce (pesticides). Retirer pépins, trognon et queue, puis couper en tranches ou en petits cubes. La peler la rend plus digeste. Elle peut se donner congelée en été. Pas de tarte aux pommes : sucre ajouté et parfois muscade (AKC).",
    "partsToAvoid": [
      {
        "part": "pépins",
        "why": "contiennent de l’amygdaline, un glycoside cyanogène qui libère du cyanure lorsque les pépins sont mâchés ou broyés ; quelques pépins avalés ne posent probablement pas de problème, mais il vaut mieux les retirer",
        "source": "ASPCA – Pet Parents: Beware of These Four Fall Toxins",
        "url": "https://www.aspca.org/news/pet-parents-beware-these-four-fall-toxins"
      },
      {
        "part": "trognon",
        "why": "dur, risque d’étouffement",
        "source": "AKC – Can Dogs Eat Apples?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
      },
      {
        "part": "queue (tige) et feuilles",
        "why": "la queue peut provoquer un étouffement (AKC) ; tiges, feuilles et pépins du pommier contiennent du cyanure, surtout quand ils flétrissent (ASPCA)",
        "source": "ASPCA Animal Poison Control – Apple (Malus sylvestrus)",
        "url": "https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/apple"
      }
    ],
    "benefits": "Selon l’AKC, la pomme apporte de la vitamine C, de la vitamine A, du potassium et des antioxydants. Elle est riche en fibres, surtout dans la peau, et pauvre en protéines et en matières grasses.",
    "risks": [
      {
        "text": "Sucre : une pomme contient environ 19 g de sucre, donc une pomme entière est probablement trop pour un chien ; une ou deux tranches suffisent.",
        "source": "AKC – Can Dogs Eat Apples?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
      },
      {
        "text": "En excès : maux de ventre ou diarrhée.",
        "source": "AKC – Can Dogs Eat Apples?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
      },
      {
        "text": "Pépins mâchés ou broyés : libération de cyanure ; l’ASPCA juge peu probable un problème après l’ingestion de quelques pépins.",
        "source": "ASPCA – Pet Parents: Beware of These Four Fall Toxins",
        "url": "https://www.aspca.org/news/pet-parents-beware-these-four-fall-toxins"
      },
      {
        "text": "La peau peut rester coincée entre les dents ; la pomme ne remplace pas le brossage.",
        "source": "AKC – Can Dogs Eat Apples?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
      }
    ],
    "symptoms": [
      "maux de ventre (excès de pomme)",
      "diarrhée (excès de pomme)",
      "muqueuses rouge brique (cyanure : pépins, tiges, feuilles)",
      "pupilles dilatées (cyanure)",
      "difficultés respiratoires (cyanure)",
      "halètement (cyanure)",
      "état de choc (cyanure)"
    ],
    "symptomsSource": {
      "label": "ASPCA Animal Poison Control – Apple (Malus sylvestrus)",
      "url": "https://www.aspca.org/pet-care/animal-poison-control/toxic-and-non-toxic-plants/apple"
    },
    "limit": {
      "text": "Une tranche ou deux suffisent ; une pomme entière (environ 19 g de sucre) est probablement trop pour un chien.",
      "source": "AKC – Can Dogs Eat Apples?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-apples/"
    },
    "toxicity": {
      "compound": "amygdaline (glycoside cyanogène des pépins), qui libère du cyanure d’hydrogène (HCN)",
      "mechanism": "Une fois les tissus végétaux broyés ou mâchés, les glycosides cyanogènes sont hydrolysés et libèrent du cyanure, qui bloque la cytochrome c oxydase des mitochondries et empêche les cellules d’utiliser l’oxygène (anoxie histotoxique).",
      "thresholds": [
        {
          "dose": 2,
          "doseMax": null,
          "effect": "dose orale létale aiguë approximative de cyanure d’hydrogène (HCN) chez la plupart des espèces animales (Merck) ; il s’agit du HCN libéré, pas d’une quantité de pépins"
        }
      ],
      "noSafeDose": false,
      "onset": "15 à 20 minutes à quelques heures après l’ingestion (données générales de Merck sur l’intoxication par les plantes cyanogènes, non propres à la pomme)",
      "source": "Merck Veterinary Manual – Cyanide Poisoning in Animals (mécanisme, seuil, délai) ; Jaszczak-Wilke et al., Molecules 2021 (teneurs) ; ASPCA (pépins à mâcher)",
      "url": "https://merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals"
    },
    "kcal": {
      "value": 48,
      "food": "Pomme crue, sans peau",
      "source": "USDA, Standard Reference Legacy",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    }
  },
  {
    "slug": "raisin",
    "name": "Raisin",
    "partitive": "du raisin",
    "definite": "le raisin",
    "of": "de raisin",
    "family": "fruit",
    "verdict": "toxique",
    "verdictText": "Le raisin frais et les raisins secs (y compris sultanines et raisins de Corinthe) peuvent provoquer chez le chien une insuffisance rénale aiguë potentiellement mortelle. La quantité dangereuse est inconnue et imprévisible : toute ingestion doit être traitée comme une urgence.",
    "verdictSources": [
      {
        "label": "Cornell University College of Veterinary Medicine – Grape and raisin toxicity",
        "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/grape-and-raisin-toxicity"
      },
      {
        "label": "Merck Veterinary Manual – Grape, Raisin, and Tamarind Toxicosis in Dogs",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs?redirectid=443"
      },
      {
        "label": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      }
    ],
    "preparation": null,
    "partsToAvoid": [],
    "benefits": null,
    "risks": [
      {
        "text": "Insuffisance rénale aiguë : dans les cas graves, les reins cessent de produire de l’urine et le risque de mort est élevé même avec traitement.",
        "source": "Cornell University College of Veterinary Medicine – Grape and raisin toxicity",
        "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/grape-and-raisin-toxicity"
      },
      {
        "text": "Il n’existe pas d’antidote spécifique ; la prise en charge repose sur une hospitalisation avec perfusion intraveineuse et surveillance pendant au moins deux jours.",
        "source": "Cornell University College of Veterinary Medicine – Grape and raisin toxicity",
        "url": "https://www.vet.cornell.edu/departments-centers-and-institutes/riney-canine-health-center/canine-health-information/grape-and-raisin-toxicity"
      },
      {
        "text": "Pronostic : excellent pour les chiens traités rapidement qui ne développent pas de lésion rénale ; réservé lorsque des lésions rénales apparaissent, beaucoup ne survivent pas. Une fois l’anurie installée, la plupart des chiens meurent ou sont euthanasiés, sauf mise sous dialyse (pronostic alors réservé).",
        "source": "Cornell University / Merck Veterinary Manual",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs?redirectid=443"
      },
      {
        "text": "Aucune relation dose-effet n’apparaît : un teckel a développé une insuffisance rénale aiguë après 4 à 5 grains de raisin, alors que d’autres chiens sont restés sans symptômes après avoir mangé jusqu’à 1 kg de raisins secs.",
        "source": "Dijkman et al., J Small Anim Pract 2022 (PMC9303671)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9303671"
      },
      {
        "text": "La crème de tartre et le tamarin, qui contiennent aussi de l’acide tartrique, peuvent provoquer vomissements et lésion rénale aiguë chez le chien (cas d’un chien après ingestion de pâte à modeler maison à la crème de tartre).",
        "source": "ASPCApro – Toxic Component in Grapes and Raisins Identified",
        "url": "https://www.aspcapro.org/node/104073"
      }
    ],
    "symptoms": [
      "vomissements (signe le plus fréquent)",
      "diarrhée",
      "abattement (léthargie)",
      "perte d’appétit",
      "douleurs abdominales",
      "faiblesse",
      "déshydratation",
      "soif excessive",
      "tremblements",
      "diminution ou arrêt de la production d’urine (oligurie, anurie)"
    ],
    "symptomsSource": {
      "label": "Merck Veterinary Manual – Grape, Raisin, and Tamarind Toxicosis in Dogs",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs?redirectid=443"
    },
    "limit": null,
    "toxicity": {
      "compound": "acide tartrique (et son sel, le bitartrate de potassium) – principe toxique proposé",
      "mechanism": "Le chien excrète mal les acides organiques faute de certains transporteurs : l’acide tartrique s’accumulerait dans les cellules des tubules rénaux proximaux.",
      "thresholds": [
        {
          "dose": null,
          "doseMax": null,
          "effect": "Plus d’un grain de raisin (frais ou sec) par 4,5 kg (10 lb) de poids peut contenir assez d’acide tartrique pour présenter un risque rénal ; la teneur variant, les effets varient."
        }
      ],
      "noSafeDose": true,
      "onset": "Vomissements ou diarrhée généralement 6 à 12 h après l’ingestion (Merck) ; Cornell indique 6 à 24 h, avec une évolution sur 1 à 3 jours. Insuffisance rénale oligurique ou anurique 24 à 72 h après l’exposition (texte du Merck ; son résumé indique 24 à 48 h).",
      "source": "Merck Veterinary Manual – Grape, Raisin, and Tamarind Toxicosis in Dogs (C. Hayes, ASPCA APCC, révision sept. 2024)",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/raisin-and-grape-toxicosis-in-dogs?redirectid=443"
    },
    "kcal": {
      "value": 69,
      "food": "Grapes, red or green",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf",
      "dried": {
        "value": 299,
        "food": "Raisins, seedless",
        "source": "USDA, National Nutrient Database (SR28)",
        "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
      }
    }
  },
  {
    "slug": "avocat",
    "name": "Avocat",
    "partitive": "de l’avocat",
    "definite": "l’avocat",
    "of": "d’avocat",
    "family": "fruit",
    "verdict": "non",
    "verdictText": "Le chien est relativement résistant à la persine de l’avocat, contrairement aux oiseaux, lapins, chevaux et ruminants, mais elle peut lui causer vomissements et diarrhée. Le noyau expose à une obstruction intestinale et la richesse en graisses peut déclencher une pancréatite : le Pet Poison Helpline déconseille d’en donner comme friandise.",
    "verdictSources": [
      {
        "label": "Merck Veterinary Manual – Avocado (Persea spp) Toxicosis in Animals",
        "url": "https://merckvetmanual.com/toxicology/food-hazards/avocado"
      },
      {
        "label": "Pet Poison Helpline – Can Dogs Eat Avocado?",
        "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
      },
      {
        "label": "ASPCA – The Scoop on Avocado and Your Pets",
        "url": "https://aspca.org/news/scoop-avocado-and-your-pets"
      }
    ],
    "preparation": "La chair n’est pas toxique pour le chien, mais le Pet Poison Helpline déconseille d’en proposer comme friandise car les réactions varient d’un chien à l’autre. Ne jamais donner le noyau, la peau, les feuilles ni de guacamole.",
    "partsToAvoid": [
      {
        "part": "noyau",
        "why": "risque d’obstruction intestinale (corps étranger) ; son ingestion est une urgence vétérinaire",
        "source": "Merck Veterinary Manual / Pet Poison Helpline",
        "url": "https://merckvetmanual.com/toxicology/food-hazards/avocado"
      },
      {
        "part": "peau, feuilles, écorce (et la plante)",
        "why": "ce sont les parties les plus riches en persine",
        "source": "Pet Poison Helpline – Can Dogs Eat Avocado?",
        "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
      },
      {
        "part": "guacamole",
        "why": "contient souvent de l’oignon et de l’ail, toxiques pour le chien",
        "source": "Pet Poison Helpline – Can Dogs Eat Avocado?",
        "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "La persine, présente dans les feuilles, le fruit, les graines et l’écorce, peut provoquer vomissements et diarrhée chez le chien.",
        "source": "ASPCA – The Scoop on Avocado and Your Pets",
        "url": "https://aspca.org/news/scoop-avocado-and-your-pets"
      },
      {
        "text": "La teneur élevée en matières grasses peut déclencher une pancréatite chez certains animaux (vomissements, diarrhée, baisse d’appétit).",
        "source": "Pet Poison Helpline – Can Dogs Eat Avocado?",
        "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
      },
      {
        "text": "L’avaler entier, le noyau peut provoquer une obstruction gastro-intestinale ; signes : vomissements répétés, abattement, perte d’appétit, efforts pour déféquer, inconfort abdominal.",
        "source": "Merck Veterinary Manual / Pet Poison Helpline",
        "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "baisse d’appétit",
      "abattement (léthargie)",
      "efforts pour déféquer et inconfort abdominal (en cas d’obstruction par le noyau)"
    ],
    "symptomsSource": {
      "label": "Pet Poison Helpline – Can Dogs Eat Avocado?",
      "url": "https://www.petpoisonhelpline.com/blog/can-dogs-eat-avocado/"
    },
    "limit": null,
    "toxicity": {
      "compound": "persine",
      "mechanism": "Chez les espèces sensibles, la persine provoque une nécrose de l’épithélium de la glande mammaire et des fibres du muscle cardiaque (myocarde).",
      "thresholds": [],
      "noSafeDose": null,
      "onset": null,
      "source": "Merck Veterinary Manual – Avocado (Persea spp) Toxicosis in Animals (C. Hayes, ASPCA APCC, révision sept. 2024)",
      "url": "https://merckvetmanual.com/toxicology/food-hazards/avocado"
    },
    "kcal": {
      "value": 120,
      "food": "Avocados, raw, Florida",
      "source": "USDA FoodData Central",
      "url": "https://fdc.nal.usda.gov/portal-data/external/171707"
    }
  },
  {
    "slug": "concombre",
    "name": "Concombre",
    "partitive": "du concombre",
    "definite": "le concombre",
    "of": "de concombre",
    "family": "legume",
    "verdict": "oui",
    "verdictText": "Le concombre est sans danger pour le chien selon l’AKC : peu calorique, sans matières grasses et très riche en eau. Les seules précautions sont de le couper en morceaux adaptés et de ne pas en donner trop.",
    "verdictSources": [
      {
        "label": "American Kennel Club – Can Dogs Eat Cucumbers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
      },
      {
        "label": "American Kennel Club – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Bien laver le concombre, le donner nature et coupé en morceaux adaptés à la taille du chien (jamais entier), en commençant par quelques petites rondelles. Des rondelles congelées peuvent servir d’en-cas d’occupation. Éviter les cornichons, qui contiennent en général du sel et des épices.",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, le concombre contient environ 96 % d’eau, très peu de sodium et pas de matières grasses (environ 8 calories par demi-tasse de rondelles) ; il est particulièrement adapté aux chiens en surpoids et participe à l’hydratation.",
    "risks": [
      {
        "text": "Risque d’étouffement, surtout chez les petits chiens ou ceux qui mangent vite ; ne pas donner de concombre entier.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
      },
      {
        "text": "Troubles gastro-intestinaux en cas d’excès ou d’introduction trop rapide.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
      },
      {
        "text": "Cornichons à éviter (sel et épices ajoutés).",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
      }
    ],
    "symptoms": [
      "inconfort digestif (troubles gastro-intestinaux)"
    ],
    "symptomsSource": {
      "label": "American Kennel Club – Can Dogs Eat Cucumbers?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
    },
    "limit": {
      "text": "Les friandises, concombre compris, ne doivent pas dépasser 10 % de la ration quotidienne.",
      "source": "American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-cucumbers/"
    },
    "toxicity": null,
    "kcal": {
      "value": 15,
      "food": "Cucumber, with peel, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    }
  },
  {
    "slug": "pomme-de-terre",
    "name": "Pomme de terre",
    "partitive": "de la pomme de terre",
    "definite": "la pomme de terre",
    "of": "de pomme de terre",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Cuite et nature (bouillie ou au four, sans sel ni beurre), la pomme de terre peut être donnée avec modération comme friandise. Crue, verte ou germée, elle est déconseillée car elle peut contenir de la solanine, un glycoalcaloïde toxique.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      },
      {
        "label": "ASPCA – Pets and Produce: Top Tips on Vegetable Garden Safety",
        "url": "https://www.aspca.org/news/pets-and-produce-top-tips-vegetable-garden-safety"
      }
    ],
    "preparation": "Cuite (bouillie ou au four), nature et tendre, sans beurre, lait, sel ni assaisonnement ; la peau est acceptable si elle est cuite et non verte. À donner en petite quantité, comme friandise. Éviter les préparations frites ou grasses (frites, galettes de pommes de terre).",
    "partsToAvoid": [
      {
        "part": "pomme de terre crue ou mi-cuite",
        "why": "jugée dangereuse et potentiellement toxique ; risque d’étouffement",
        "source": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      },
      {
        "part": "parties vertes, peau verte",
        "why": "le verdissement à la lumière signale une teneur plus élevée en solanine",
        "source": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      },
      {
        "part": "germes",
        "why": "très riches en glycoalcaloïdes (2 000 à 7 300 mg/kg de poids frais)",
        "source": "EFSA CONTAM Panel, EFSA Journal 2020 (PMC7417869)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7417869/"
      },
      {
        "part": "feuilles et pousses du plant",
        "why": "contiennent de la solanine (genre Solanum), toxique pour toutes les espèces",
        "source": "MSD Veterinary Manual – Poisonous Range Plants of Temperate North America",
        "url": "https://www.msdvetmanual.com/multimedia/table/poisonous-range-plants-of-temperate-north-america"
      }
    ],
    "benefits": "Selon l’AKC (article relu par une vétérinaire), la pomme de terre blanche apporte de la vitamine C, de la vitamine B6, du fer, du magnésium, des fibres et des protéines.",
    "risks": [
      {
        "text": "Le beurre ajouté peut déclencher une pancréatite ; les préparations frites ou très grasses (frites, galettes) sont à éviter.",
        "source": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      },
      {
        "text": "Données en excès, les pommes de terre favorisent la prise de poids.",
        "source": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      },
      {
        "text": "Vomissements, diarrhée, abattement ou faiblesse musculaire après ingestion justifient une consultation vétérinaire immédiate.",
        "source": "AKC – Can Dogs Eat Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-potatoes/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "abattement (léthargie)",
      "faiblesse musculaire",
      "hypersalivation",
      "tremblements",
      "difficultés respiratoires",
      "gastro-entérite hémorragique (intoxication par les parties vertes du genre Solanum)",
      "paralysie progressive (cas graves, genre Solanum)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Potatoes? / MSD Veterinary Manual – Poisonous Range Plants (Solanum spp)",
      "url": "https://www.msdvetmanual.com/multimedia/table/poisonous-range-plants-of-temperate-north-america"
    },
    "limit": null,
    "toxicity": {
      "compound": "solanine (glycoalcaloïdes de la pomme de terre : α-solanine, α-chaconine)",
      "mechanism": null,
      "thresholds": [],
      "noSafeDose": null,
      "onset": null,
      "source": "EFSA CONTAM Panel – Risk assessment of glycoalkaloids in feed and food, EFSA Journal 2020;18(8):e06222 (PMC7417869)",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7417869/"
    },
    "kcal": {
      "value": 86,
      "food": "Potatoes, boiled, cooked without skin, flesh, without salt",
      "source": "USDA FoodData Central",
      "url": "https://fdc.nal.usda.gov/portal-data/external/170440"
    }
  },
  {
    "slug": "tomate",
    "name": "Tomate",
    "partitive": "de la tomate",
    "definite": "la tomate",
    "of": "de tomate",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "La tomate rouge bien mûre est considérée comme non toxique et peut être donnée en petite quantité. Les parties vertes (tomates pas mûres, feuilles, tiges, plant) contiennent de la tomatine et de la solanine, qui peuvent provoquer des troubles digestifs et, en grande quantité, des signes nerveux et cardiaques.",
    "verdictSources": [
      {
        "label": "Pet Poison Helpline – Are Tomatoes Bad for Dogs?",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
      },
      {
        "label": "ASPCA – Tomato Plant (plantes toxiques et non toxiques)",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/tomato-plant"
      },
      {
        "label": "ASPCA – Pets and Produce: Top Tips on Vegetable Garden Safety",
        "url": "https://www.aspca.org/news/pets-and-produce-top-tips-vegetable-garden-safety"
      }
    ],
    "preparation": "Uniquement des tomates rouges bien mûres, nature, après avoir retiré toutes les parties vertes ; en petits morceaux (couper les tomates cerises pour les petits chiens), en petite quantité. Jamais assaisonnées (sel, ail, oignon). Sauce tomate et ketchup déconseillés (sel, sucre, ail ou oignon possibles).",
    "partsToAvoid": [
      {
        "part": "tomates vertes (pas mûres)",
        "why": "contiennent tomatine et solanine, dont la teneur diminue avec le mûrissement",
        "source": "Pet Poison Helpline – Are Tomatoes Bad for Dogs?",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
      },
      {
        "part": "feuilles, tiges, plant, fleurs",
        "why": "parties vertes riches en tomatine/solanine : vomissements, faiblesse, voire troubles cardiaques",
        "source": "ASPCA – Pets and Produce / Pet Poison Helpline",
        "url": "https://www.aspca.org/news/pets-and-produce-top-tips-vegetable-garden-safety"
      },
      {
        "part": "sauces, ketchup, tomates assaisonnées",
        "why": "sel, sucre, ail ou oignon (y compris en poudre)",
        "source": "AKC – Can Dogs Eat Tomatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-tomatoes/"
      }
    ],
    "benefits": "Selon l’AKC, la tomate mûre apporte des fibres, des antioxydants et des vitamines et minéraux (potassium, vitamine C, vitamine K, folates).",
    "risks": [
      {
        "text": "L’acidité de la tomate mûre peut irriter l’estomac de certains chiens : garder des portions petites.",
        "source": "Pet Poison Helpline – Are Tomatoes Bad for Dogs?",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
      },
      {
        "text": "Une intoxication sévère par les parties vertes est relativement rare et demande une quantité importante, mais des signes légers sont possibles avec de petites quantités, surtout chez les petits chiens.",
        "source": "Pet Poison Helpline – Are Tomatoes Bad for Dogs?",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
      },
      {
        "text": "Les petites races et les chiots sont plus à risque ; consulter un vétérinaire si le chien a mangé beaucoup de tomates ou des parties du plant. Les réactions allergiques sont rares.",
        "source": "AKC – Can Dogs Eat Tomatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-tomatoes/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "hypersalivation",
      "perte d’appétit",
      "abattement (léthargie)",
      "faiblesse musculaire",
      "tremblements",
      "perte de coordination",
      "pupilles dilatées",
      "ralentissement ou modification du rythme cardiaque"
    ],
    "symptomsSource": {
      "label": "Pet Poison Helpline – Are Tomatoes Bad for Dogs? / ASPCA – Tomato Plant",
      "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
    },
    "limit": null,
    "toxicity": {
      "compound": "tomatine et solanine (glycoalcaloïdes) – parties vertes",
      "mechanism": null,
      "thresholds": [],
      "noSafeDose": null,
      "onset": null,
      "source": "Pet Poison Helpline – Are Tomatoes Bad for Dogs?",
      "url": "https://www.petpoisonhelpline.com/pet-safety-tips/are-tomatoes-poisonous-to-dogs/"
    },
    "kcal": {
      "value": 18,
      "food": "Tomatoes, red, ripe, raw, year round average",
      "source": "USDA FoodData Central",
      "url": "https://fdc.nal.usda.gov/portal-data/external/170457"
    }
  },
  {
    "slug": "abricot",
    "name": "Abricot",
    "partitive": "des abricots",
    "definite": "les abricots",
    "of": "d’abricot",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "La chair de l’abricot peut être donnée au chien, mais pas le noyau (amande), la tige ni les feuilles, qui contiennent des composés cyanogènes. L’ASPCA classe l’abricotier (Prunus armeniaca) parmi les plantes toxiques pour le chien à cause des tiges, feuilles et graines.",
    "verdictSources": [
      {
        "label": "Pet Poison Helpline – Can Dogs Have Apricots?",
        "url": "https://www.petpoisonhelpline.com/pet-tips/can-dogs-have-apricots/"
      },
      {
        "label": "ASPCA Animal Poison Control – Toxic and Non-toxic Plants: Apricot",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/apricot"
      }
    ],
    "preparation": "Ne donner que la chair : retirer le noyau, la tige et les feuilles avant de la proposer. Les abricots secs ne se donnent qu’avec modération en raison de leur forte teneur en sucre.",
    "partsToAvoid": [
      {
        "part": "noyau (graine/amande)",
        "why": "contient des composés libérant du cyanure ; peut aussi provoquer un étouffement. Les amandes décortiquées (amandes amères crues) présentent un risque élevé d’intoxication au cyanure, le noyau entier un risque plus faible.",
        "source": "Pet Poison Helpline",
        "url": "https://www.petpoisonhelpline.com/poison/apricot/"
      },
      {
        "part": "tiges",
        "why": "contiennent du cyanure (glycosides cyanogènes), surtout lorsque la plante est flétrie ; risque d’étouffement",
        "source": "ASPCA Animal Poison Control",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/apricot"
      },
      {
        "part": "feuilles",
        "why": "contiennent du cyanure (glycosides cyanogènes), surtout lorsque la plante est flétrie",
        "source": "ASPCA Animal Poison Control",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/apricot"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Ingestion du noyau, des tiges ou des feuilles : intoxication au cyanure possible, avec des signes pouvant apparaître dans les 15 à 20 minutes ; consultation vétérinaire immédiate recommandée.",
        "source": "Pet Poison Helpline",
        "url": "https://www.petpoisonhelpline.com/pet-tips/can-dogs-have-apricots/"
      },
      {
        "text": "Risque d’étouffement avec le noyau ou les tiges.",
        "source": "Pet Poison Helpline",
        "url": "https://www.petpoisonhelpline.com/pet-tips/can-dogs-have-apricots/"
      },
      {
        "text": "Abricots secs : forte teneur en sucre, à donner seulement avec modération.",
        "source": "Pet Poison Helpline",
        "url": "https://www.petpoisonhelpline.com/pet-tips/can-dogs-have-apricots/"
      }
    ],
    "symptoms": [
      "difficultés respiratoires / essoufflement",
      "halètement",
      "accélération du rythme cardiaque",
      "vomissements",
      "fatigue",
      "pupilles dilatées",
      "gencives rouge vif (rouge brique)",
      "convulsions",
      "perte de connaissance",
      "état de choc",
      "mort subite"
    ],
    "symptomsSource": {
      "label": "Pet Poison Helpline – Can Dogs Have Apricots? ; ASPCA – Apricot",
      "url": "https://www.petpoisonhelpline.com/pet-tips/can-dogs-have-apricots/"
    },
    "limit": null,
    "toxicity": {
      "compound": "glycosides cyanogènes (libèrent du cyanure) présents dans les graines, feuilles et tiges ; la chair du fruit en contient généralement peu",
      "mechanism": "Le cyanure se fixe sur la cytochrome c oxydase mitochondriale et bloque la respiration cellulaire, ce qui provoque une hypoxie des tissus, le cœur et le cerveau étant les plus sensibles.",
      "thresholds": [
        {
          "dose": 2,
          "doseMax": null,
          "effect": "dose orale létale aiguë approximative de cyanure d’hydrogène (HCN) chez la plupart des espèces animales (valeur générale, non spécifique au chien ni à l’abricot)"
        }
      ],
      "noSafeDose": false,
      "onset": "15 à 20 minutes à quelques heures après l’ingestion",
      "source": "Merck Veterinary Manual – Cyanide Poisoning in Animals (S. Radke, révision juin 2026) ; Pet Poison Helpline",
      "url": "https://www.merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals"
    },
    "kcal": {
      "value": 48,
      "food": "Apricots, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "clementine",
    "name": "Clémentine",
    "partitive": "des clémentines",
    "definite": "les clémentines",
    "of": "de clémentine",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "La pulpe d’agrume peut être donnée au chien en petite quantité : selon l’ASPCA, manger le fruit ne cause en général qu’un léger trouble digestif, alors que l’écorce, les feuilles, les tiges et les pépins contiennent des huiles essentielles irritantes. L’AKC autorise orange et mandarine en petite quantité, sans peau ni pépins, à cause du sucre et de l’acidité.",
    "verdictSources": [
      {
        "label": "ASPCA – People Foods to Avoid Feeding Your Pets (Citrus)",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "label": "American Kennel Club – Can Dogs Eat Oranges?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-oranges/"
      }
    ],
    "preparation": "Retirer entièrement la peau et les pépins, puis donner un ou deux petits quartiers, coupés en petits morceaux. Éviter le jus, plus concentré en sucre et sans fibres.",
    "partsToAvoid": [
      {
        "part": "écorce (peau)",
        "why": "contient des huiles essentielles et des psoralènes (vomissements, diarrhée, abattement, dermatite possible) ; dure à digérer, elle peut provoquer une obstruction digestive",
        "source": "ASPCA (fiche Orange, Citrus sinensis) ; American Kennel Club",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/orange"
      },
      {
        "part": "pépins",
        "why": "contiennent de l’acide citrique et des huiles essentielles ; risque d’étouffement, surtout chez les petits chiens",
        "source": "ASPCA ; American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-oranges/"
      },
      {
        "part": "feuilles et tiges",
        "why": "contiennent de l’acide citrique et des huiles essentielles pouvant causer une irritation, voire un abattement en cas d’ingestion importante",
        "source": "ASPCA",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      }
    ],
    "benefits": "Selon l’AKC (à propos de l’orange), les agrumes apportent de la vitamine C, des fibres et du potassium, mais la plupart des chiens en reçoivent déjà assez avec une alimentation complète et équilibrée.",
    "risks": [
      {
        "text": "Les sucres naturels et l’acidité peuvent provoquer des troubles digestifs, dont une diarrhée.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-oranges/"
      },
      {
        "text": "Les tiges, feuilles, peaux, fruits et pépins d’agrumes contiennent de l’acide citrique et des huiles essentielles pouvant provoquer une irritation, voire un abattement en cas d’ingestion importante ; manger seulement le fruit ne cause en général qu’un léger trouble digestif.",
        "source": "ASPCA Animal Poison Control",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "text": "La peau peut provoquer une obstruction gastro-intestinale ; les pépins présentent un risque d’étouffement.",
        "source": "American Kennel Club",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-oranges/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "abattement",
      "dermatite (contact avec l’écorce et la plante)"
    ],
    "symptomsSource": {
      "label": "ASPCA – Toxic and Non-toxic Plants: Orange (Citrus sinensis)",
      "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/orange"
    },
    "limit": {
      "text": "Pour l’orange : un ou deux petits quartiers par jour selon la taille du chien, et les friandises doivent rester sous 10 % des calories quotidiennes (l’AKC indique que la mandarine se donne de la même façon).",
      "source": "American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-oranges/"
    },
    "toxicity": null,
    "kcal": {
      "value": 47,
      "food": "Clementines, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "framboise",
    "name": "Framboise",
    "partitive": "des framboises",
    "definite": "les framboises",
    "of": "de framboises",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger des framboises avec modération. Elles contiennent naturellement un peu de xylitol, un édulcorant toxique pour le chien. L’AKC recommande donc de ne pas dépasser 8 onces (environ 227 g) de framboises fraîches ou surgelées.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Raspberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-my-dog-eat-raspberries/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Framboises fraîches ou surgelées, nature et non sucrées. Éviter les produits à base de framboise sucrés. Introduire l’aliment progressivement.",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, la framboise apporte des fibres, des antioxydants, du potassium, du manganèse, du cuivre, de l’acide folique, du fer, du magnésium, des vitamines C et K et des vitamines du groupe B. Elle est pauvre en calories et en sucre.",
    "risks": [
      {
        "text": "La framboise contient du xylitol naturel, à un niveau plus élevé que la plupart des autres fruits mais faible en valeur absolue. Le xylitol peut être toxique pour le chien et favoriser une hypoglycémie et une atteinte du foie.",
        "source": "AKC – Can Dogs Eat Raspberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-my-dog-eat-raspberries/"
      },
      {
        "text": "En excès, la framboise peut provoquer des vomissements, de la diarrhée ou de la constipation.",
        "source": "AKC – Can Dogs Eat Raspberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-my-dog-eat-raspberries/"
      },
      {
        "text": "Les friandises et aliments complémentaires ne doivent pas dépasser 10 % de l’apport calorique quotidien.",
        "source": "UC Davis Veterinary Medical Teaching Hospital, Nutrition Support Service – Treats guidelines for dogs",
        "url": "https://www.vetmed.ucdavis.edu/sites/g/files/dgvnsk491/files/inline-files/treats-guidelines-for-dogs-2020.pdf"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "constipation",
      "faiblesse",
      "ataxie (démarche incoordonnée)",
      "léthargie",
      "convulsions",
      "coma",
      "ictère",
      "troubles de la coagulation"
    ],
    "symptomsSource": {
      "label": "AKC (excès : vomissements, diarrhée, constipation) ; Merck Veterinary Manual (intoxication au xylitol : hypoglycémie, atteinte hépatique)",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
    },
    "limit": {
      "text": "Ne pas donner plus de 8 onces (environ 227 g) de framboises fraîches ou surgelées, en raison du xylitol qu’elles contiennent naturellement.",
      "source": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
      "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
    },
    "toxicity": {
      "compound": "xylitol (présent naturellement dans la framboise)",
      "mechanism": "Chez le chien, le xylitol provoque une libération rapide d’insuline, proportionnelle à la dose, qui peut entraîner une hypoglycémie profonde. À plus forte dose, il peut causer une atteinte du foie, dont le mécanisme n’est pas encore élucidé.",
      "thresholds": [
        {
          "dose": 100,
          "doseMax": null,
          "effect": "hypoglycémie (au-delà d’environ 100 mg/kg)"
        },
        {
          "dose": 500,
          "doseMax": null,
          "effect": "insuffisance ou défaillance hépatique sévère chez certains chiens (au-delà de 500 mg/kg)"
        }
      ],
      "noSafeDose": false,
      "onset": "Signes d’hypoglycémie possibles dans les 30 minutes après l’ingestion. Signes d’atteinte hépatique parfois seulement après 24 à 48 h (Merck, pour le xylitol en général).",
      "source": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs (seuils, mécanisme, délais) ; Biological and Pharmacological Potential of Xylitol, PMC7693686, tableau 2 (teneur)",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
    },
    "kcal": {
      "value": 52,
      "food": "Raspberries, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "kiwi",
    "name": "Kiwi",
    "partitive": "du kiwi",
    "definite": "le kiwi",
    "of": "de kiwi",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger un peu de kiwi en friandise occasionnelle s’il est bien préparé. Il faut retirer la peau, difficile à digérer, et couper le fruit en petits morceaux, car un kiwi entier peut bloquer les voies respiratoires.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Kiwi?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
      }
    ],
    "preparation": "Peler le kiwi, le couper en petits morceaux ou en tranches et le donner petit à petit. Ne jamais donner un kiwi entier. Commencer par quelques petits morceaux et surveiller la réaction du chien avant d’en donner plus.",
    "partsToAvoid": [
      {
        "part": "peau",
        "why": "La peau n’est pas toxique mais elle est riche en fibres insolubles. Elle est difficile à digérer pour le chien et peut causer des maux d’estomac.",
        "source": "AKC – Can Dogs Eat Kiwi?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
      },
      {
        "part": "fruit entier",
        "why": "Un chien de grande taille peut l’avaler d’une seule bouchée. Le fruit peut alors se coincer dans la gorge et bloquer les voies respiratoires.",
        "source": "AKC – Can Dogs Eat Kiwi?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
      }
    ],
    "benefits": "Le kiwi est riche en vitamine C, en potassium et en fibres, surtout insolubles. Selon l’AKC, il n’apporte pas au chien de bénéfice particulier par rapport aux autres fruits autorisés, car les besoins nutritionnels du chien diffèrent de ceux de l’humain.",
    "risks": [
      {
        "text": "En trop grande quantité, le kiwi peut provoquer des troubles digestifs, dont de la diarrhée. Les chiens à l’estomac sensible y sont plus exposés.",
        "source": "AKC – Can Dogs Eat Kiwi?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
      },
      {
        "text": "Risque d’étouffement si le kiwi est donné entier.",
        "source": "AKC – Can Dogs Eat Kiwi?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
      },
      {
        "text": "Les friandises et aliments complémentaires ne doivent pas dépasser 10 % de l’apport calorique quotidien.",
        "source": "UC Davis Veterinary Medical Teaching Hospital, Nutrition Support Service – Treats guidelines for dogs",
        "url": "https://www.vetmed.ucdavis.edu/sites/g/files/dgvnsk491/files/inline-files/treats-guidelines-for-dogs-2020.pdf"
      }
    ],
    "symptoms": [
      "maux d’estomac",
      "diarrhée"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Kiwi?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-kiwi/"
    },
    "limit": null,
    "toxicity": null,
    "kcal": {
      "value": 61,
      "food": "Kiwifruit, green, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "mangue",
    "name": "Mangue",
    "partitive": "de la mangue",
    "definite": "la mangue",
    "of": "de mangue",
    "family": "fruit",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger de la mangue avec modération, en friandise occasionnelle, à condition de la peler et d’en retirer le noyau. Le noyau peut provoquer un étouffement ou une obstruction digestive, et il contient de petites quantités de cyanure.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Mango?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Toujours peler la mangue et retirer le noyau. Couper la chair en petits morceaux pour éviter l’étouffement, même quand le fruit est mûr et tendre.",
    "partsToAvoid": [
      {
        "part": "noyau",
        "why": "Risque sérieux d’étouffement. Le noyau peut aussi rester coincé dans le tube digestif, et il contient de petites quantités de cyanure.",
        "source": "AKC – Can Dogs Eat Mango?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
      },
      {
        "part": "peau",
        "why": "Le chien peut techniquement la manger, mais elle est difficile à digérer. Mieux vaut la retirer.",
        "source": "AKC – Can Dogs Eat Mango?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
      }
    ],
    "benefits": "Selon l’AKC, la mangue est riche en fibres et en vitamines A, B6, C et E.",
    "risks": [
      {
        "text": "Trop de mangue peut provoquer des troubles digestifs : maux de ventre et diarrhée.",
        "source": "AKC – Can Dogs Eat Mango?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
      },
      {
        "text": "La mangue est riche en sucre et doit rester une friandise occasionnelle.",
        "source": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      },
      {
        "text": "Un noyau avalé peut traverser le tube digestif sans difficulté. Mais si les habitudes alimentaires du chien changent ensuite, il faut appeler le vétérinaire immédiatement.",
        "source": "AKC – Can Dogs Eat Mango?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
      }
    ],
    "symptoms": [
      "maux de ventre",
      "diarrhée",
      "changement des habitudes alimentaires après ingestion du noyau (signe d’alerte)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Mango?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
    },
    "limit": {
      "text": "La mangue ne doit pas représenter plus de 10 % de l’apport calorique quotidien du chien.",
      "source": "AKC – Can Dogs Eat Mango?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mango/"
    },
    "toxicity": null,
    "kcal": {
      "value": 60,
      "food": "Mangos, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "myrtille",
    "name": "Myrtille",
    "partitive": "des myrtilles",
    "definite": "les myrtilles",
    "of": "de myrtilles",
    "family": "fruit",
    "verdict": "oui",
    "verdictText": "Le chien peut manger des myrtilles avec modération : l’AKC les juge généralement sans danger. Elles apportent des antioxydants, des fibres et de la vitamine C. Pour les très petits chiens, il faut tenir compte du risque d’étouffement.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Blueberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-blueberries/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Myrtilles fraîches ou surgelées, bien lavées pour enlever la terre, les bactéries et les résidus de pesticides. Pour les très petits chiens, les couper en deux.",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, la myrtille est riche en antioxydants, en fibres, en phytonutriments et en vitamine C. Les antioxydants pourraient aider à réduire les effets du vieillissement cérébral chez le chien.",
    "risks": [
      {
        "text": "Leur taille et leur forme présentent un risque d’étouffement, surtout pour les très petits chiens.",
        "source": "AKC – Can Dogs Eat Blueberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-blueberries/"
      },
      {
        "text": "Trop de friandises, même saines, peut déséquilibrer l’alimentation. Les friandises ne doivent pas dépasser 10 % de l’apport calorique quotidien.",
        "source": "AKC – Can Dogs Eat Blueberries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-blueberries/"
      }
    ],
    "symptoms": [],
    "symptomsSource": null,
    "limit": {
      "text": "Un petit chien peut se contenter de 2 à 3 myrtilles, un grand chien peut en recevoir davantage. Les friandises ne doivent pas dépasser 10 % de l’apport calorique quotidien.",
      "source": "AKC – Can Dogs Eat Blueberries?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-blueberries/"
    },
    "toxicity": null,
    "kcal": {
      "value": 57,
      "food": "Blueberries, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    }
  },
  {
    "slug": "brocoli",
    "name": "Brocoli",
    "partitive": "du brocoli",
    "definite": "le brocoli",
    "of": "de brocoli",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger du brocoli, cru ou cuit, sans assaisonnement ni matière grasse, mais toujours en très petite quantité. Les fleurettes contiennent des isothiocyanates qui irritent l’estomac. Selon le vétérinaire en chef de l’AKC, le brocoli est considéré comme sûr sous 10 % de la ration quotidienne et comme toxique au-delà de 25 %.",
    "verdictSources": [
      {
        "label": "AKC – Is Broccoli Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Cru ou cuit, sans assaisonnement ni huile, et en très petite quantité. Le couper en bouchées et surveiller le chien pendant qu’il mange. La page AKC générale suggère la cuisson pour limiter les problèmes liés aux tiges et aux isothiocyanates. Commencer par un tout petit morceau et attendre de vérifier l’absence de réaction avant d’en donner plus.",
    "partsToAvoid": [
      {
        "part": "tiges (trognon)",
        "why": "Les tiges dures peuvent provoquer une obstruction de l’œsophage, surtout chez les petits chiens.",
        "source": "AKC – Is Broccoli Safe for Dogs? (Dr Jerry Klein) ; AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
      }
    ],
    "benefits": "Selon l’AKC, le brocoli est riche en fibres et en vitamine C, et pauvre en matières grasses.",
    "risks": [
      {
        "text": "Les fleurettes contiennent des isothiocyanates, qui peuvent provoquer une irritation gastrique allant de légère à potentiellement grave chez certains chiens.",
        "source": "AKC – Is Broccoli Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
      },
      {
        "text": "Au-delà de 25 % de l’apport quotidien, le brocoli est considéré comme toxique (Dr Jerry Klein, vétérinaire en chef de l’AKC).",
        "source": "AKC – Is Broccoli Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
      },
      {
        "text": "Obstruction de l’œsophage par les tiges, en particulier chez les petits chiens.",
        "source": "AKC – Is Broccoli Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
      }
    ],
    "symptoms": [
      "irritation gastrique (de légère à potentiellement grave)"
    ],
    "symptomsSource": {
      "label": "AKC – Is Broccoli Safe for Dogs?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
    },
    "limit": {
      "text": "Le brocoli est considéré comme sûr s’il représente moins de 10 % de l’apport quotidien du chien. Au-delà de 25 %, il est considéré comme toxique.",
      "source": "AKC – Is Broccoli Safe for Dogs? (Dr Jerry Klein, vétérinaire en chef de l’AKC)",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
    },
    "toxicity": {
      "compound": "isothiocyanates (fleurettes)",
      "mechanism": "Les isothiocyanates des fleurettes irritent la muqueuse gastrique. L’irritation va de légère à potentiellement grave selon les chiens.",
      "thresholds": [],
      "noSafeDose": false,
      "onset": null,
      "source": "AKC – Is Broccoli Safe for Dogs? (Dr Jerry Klein, DVM)",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-broccoli/"
    },
    "kcal": {
      "value": 34,
      "food": "Broccoli, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    }
  },
  {
    "slug": "courge",
    "name": "Courge",
    "partitive": "de la courge",
    "definite": "la courge",
    "of": "de courge",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "La courge peut être donnée au chien avec modération, à condition d’en retirer les graines, la peau et l’écorce (Dr Jerry Klein, vétérinaire en chef de l’AKC). Les courges d’hiver comme la butternut, la courge poivrée (acorn) ou la courge spaghetti sont sans danger pour l’animal selon le Pet Poison Helpline ; elles se digèrent le mieux cuites à la vapeur ou rôties, nature, sans beurre, huile ni assaisonnement.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Squash?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-squash/"
      },
      {
        "label": "Pet Poison Helpline – Friendly Fall Foods",
        "url": "https://www.petpoisonhelpline.com/pet-owner-blog/friendly-fall-foods/"
      },
      {
        "label": "ASPCA – Toxic and Non-toxic Plants : Butternut Squash",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/butternut-squash"
      }
    ],
    "preparation": "Retirer les graines, la peau et l’écorce. Servir la courge cuite, de préférence à la vapeur ou rôtie au four, nature, sans beurre, huile ni assaisonnement (oignon, sel, sel à l’ail). Pour la citrouille en conserve, choisir une purée dont la citrouille est le seul ingrédient, jamais de garniture pour tarte. Introduire l’aliment progressivement, après avis du vétérinaire, et cesser d’en donner en cas de réaction indésirable (AKC ; Pet Poison Helpline).",
    "partsToAvoid": [
      {
        "part": "graines, peau et écorce",
        "why": "très dures, elles exposent à un risque d’étouffement et d’obstruction intestinale ; les jeter dans un compost ou une poubelle inaccessible au chien",
        "source": "Pet Poison Helpline – Friendly Fall Foods ; AKC – Can Dogs Eat Squash?",
        "url": "https://www.petpoisonhelpline.com/pet-owner-blog/friendly-fall-foods/"
      },
      {
        "part": "garniture pour tarte à la citrouille",
        "why": "selon l’AKC, elle contient du xylitol, édulcorant toxique pour le chien ; seule la citrouille nature, non sucrée, convient",
        "source": "AKC – Can Dogs Eat Squash?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-squash/"
      }
    ],
    "benefits": "Selon l’AKC, la courge est riche en fibres, importantes pour la santé digestive, et apporte du bêta-carotène (antioxydant) et de la vitamine A. La butternut est riche en vitamine C ; la courge poivrée (acorn) apporte du magnésium et diverses vitamines du groupe B. Ses fibres peuvent aider un chien au régime à se sentir rassasié.",
    "risks": [
      {
        "text": "Graines et écorce, très dures : risque d’étouffement et d’obstruction intestinale.",
        "source": "Pet Poison Helpline – Friendly Fall Foods",
        "url": "https://www.petpoisonhelpline.com/pet-owner-blog/friendly-fall-foods/"
      },
      {
        "text": "Courge assaisonnée d’oignon, de sel ou de sel à l’ail : ces ingrédients sont toxiques pour le chien.",
        "source": "AKC – Can Dogs Eat Squash?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-squash/"
      },
      {
        "text": "Garniture pour tarte à la citrouille : contient du xylitol, édulcorant toxique pour le chien (AKC).",
        "source": "AKC – Can Dogs Eat Squash?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-squash/"
      }
    ],
    "symptoms": [],
    "symptomsSource": null,
    "limit": {
      "text": "Les aliments ne faisant pas partie d’une ration commerciale équilibrée ne devraient représenter que 5 à 10 % de l’apport calorique quotidien (Pet Poison Helpline) ; UC Davis retient 10 % pour les friandises et aliments ajoutés. Repère donné par UC Davis : 51 g (1/4 de tasse en cubes) de courge butternut cuite au four apportent 21 kcal.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; Pet Poison Helpline – Friendly Fall Foods",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 40,
      "food": "Squash, winter, butternut, cooked, baked, without salt (1 tasse en cubes, 205 g = 82 kcal)",
      "source": "USDA, National Nutrient Database (SR28), liste « Total Kcal »",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "cacahuete",
    "name": "Cacahuète",
    "partitive": "des cacahuètes",
    "definite": "les cacahuètes",
    "of": "de cacahuètes",
    "family": "oleagineux",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger de petites quantités de cacahuètes nature, non salées. Selon l’AKC, seules les cacahuètes crues ou grillées à sec, sans sel, sans assaisonnement ni enrobage et décortiquées conviennent ; les cacahuètes salées, grillées au miel ou aromatisées sont à éviter. Très riches en graisses, elles peuvent provoquer des troubles digestifs, voire une pancréatite : quelques cacahuètes seulement, et pas tous les jours.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Peanuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "label": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      },
      {
        "label": "AKC – Can Dogs Eat Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-nuts/"
      },
      {
        "label": "VCA Animal Hospitals – Can Dogs Be Allergic to Peanut Butter?",
        "url": "https://vcahospitals.com/resources/conditions-dog/allergies/can-dogs-be-allergic-to-peanut-butter"
      }
    ],
    "preparation": "Uniquement des cacahuètes crues ou grillées à sec, non salées, sans assaisonnement ni enrobage, et décortiquées. Éviter les variétés préparées avec de l’huile ajoutée ou des arômes (AKC).",
    "partsToAvoid": [
      {
        "part": "coque",
        "why": "difficile à digérer et risque d’étouffement, en particulier chez les petits chiens",
        "source": "AKC – Can Dogs Eat Peanuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "part": "cacahuètes salées",
        "why": "excès de sodium, nocif pour la santé du chien s’il en ingère de grandes quantités",
        "source": "AKC – Can Dogs Eat Peanuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "part": "cacahuètes grillées au miel ou aromatisées, préparées avec de l’huile ajoutée",
        "why": "considérées comme non sûres pour le chien",
        "source": "AKC – Can Dogs Eat Peanuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      }
    ],
    "benefits": "Selon l’AKC, les cacahuètes sont riches en protéines, en vitamine B6, en vitamine E, en niacine et en graisses de bonne qualité.",
    "risks": [
      {
        "text": "Teneur élevée en graisses : troubles digestifs, voire pancréatite si le chien consomme des aliments gras. L’AKC les juge trop grasses pour en faire des friandises régulières.",
        "source": "AKC – Can Dogs Eat Peanuts? ; AKC – Can Dogs Eat Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "text": "Les cacahuètes salées apportent plus de sodium que nécessaire et peuvent nuire à la santé du chien en grande quantité.",
        "source": "AKC – Can Dogs Eat Peanuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "text": "Risque d’étouffement (cacahuètes et coques), surtout chez les petits chiens.",
        "source": "AKC – Can Dogs Eat Peanuts? ; AKC – Can Dogs Eat Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
      },
      {
        "text": "Si un chien mange un grand récipient de fruits à coque, appeler le vétérinaire : cela pourrait entraîner des troubles pancréatiques.",
        "source": "AKC – Can Dogs Eat Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-nuts/"
      },
      {
        "text": "Allergie : certains chiens peuvent développer une réaction allergique aux protéines de l’arachide, comme chez l’humain. Elle est relativement rare (moins de 1 % des chiens concernés pour le beurre de cacahuète). En cas de gonflement de la face ou de la gorge, consulter un vétérinaire en urgence.",
        "source": "VCA Animal Hospitals – Can Dogs Be Allergic to Peanut Butter?",
        "url": "https://vcahospitals.com/resources/conditions-dog/allergies/can-dogs-be-allergic-to-peanut-butter"
      }
    ],
    "symptoms": [
      "troubles digestifs (excès de graisses)",
      "pancréatite (excès de graisses)",
      "rougeurs et démangeaisons de la peau (allergie)",
      "grattage ou léchage excessif (allergie)",
      "vomissements ou diarrhée (allergie)",
      "gonflement de la face ou de la gorge dans les cas graves (allergie) : urgence vétérinaire"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Peanuts? ; VCA Animal Hospitals – Can Dogs Be Allergic to Peanut Butter?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
    },
    "limit": {
      "text": "Limiter la consommation à quelques cacahuètes seulement, et ne pas en donner comme friandise tous les jours.",
      "source": "AKC – Can Dogs Eat Peanuts?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanuts/"
    },
    "toxicity": null,
    "kcal": {
      "value": 587,
      "food": "Peanuts, all types, dry-roasted, without salt",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg16.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "chou-fleur",
    "name": "Chou-fleur",
    "partitive": "du chou-fleur",
    "definite": "le chou-fleur",
    "of": "de chou-fleur",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Le chou-fleur n’est pas toxique pour le chien et peut être donné en petite quantité. L’AKC le cite comme une friandise nutritive, source d’antioxydants, de fibres et de vitamines, mais en grande quantité il peut favoriser les gaz et les flatulences. Tufts Petfoodology le propose bouilli, égoutté et sans sel.",
    "verdictSources": [
      {
        "label": "AKC – Why Does My Dog Fart So Much? Causes, Treatments, and Ways to Reduce Gas",
        "url": "https://www.akc.org/expert-advice/health/how-to-stop-dog-farts/"
      },
      {
        "label": "AKC – What to Add to Your Dog’s Diet to Boost Gut Health",
        "url": "https://www.akc.org/expert-advice/nutrition/dog-diet-gut-health/"
      },
      {
        "label": "Tufts Petfoodology – Treat Options for Dogs and Cats Without Unbalancing Their Diet",
        "url": "https://sites.tufts.edu/petfoodology/2021/10/21/treat-options-for-dogs-and-cats-without-unbalancing-their-diet/"
      },
      {
        "label": "Pet Poison Helpline – Friendly Fall Foods",
        "url": "https://www.petpoisonhelpline.com/pet-owner-blog/friendly-fall-foods/"
      }
    ],
    "preparation": "Bouilli, égoutté et sans sel (Tufts Petfoodology), en petite quantité. L’AKC suggère de passer ces légumes au robot pour briser les parois cellulaires et faciliter leur digestion.",
    "partsToAvoid": [],
    "benefits": "En petite quantité, le chou-fleur (comme le brocoli, le chou et le chou de Bruxelles) est une bonne source d’antioxydants, de fibres et de vitamines selon l’AKC.",
    "risks": [
      {
        "text": "En grande quantité, le chou-fleur (comme le brocoli et le chou de Bruxelles) peut favoriser les gaz et les flatulences.",
        "source": "AKC – Why Does My Dog Fart So Much? Causes, Treatments, and Ways to Reduce Gas",
        "url": "https://www.akc.org/expert-advice/health/how-to-stop-dog-farts/"
      }
    ],
    "symptoms": [
      "gaz et flatulences (en grande quantité)"
    ],
    "symptomsSource": {
      "label": "AKC – Why Does My Dog Fart So Much? Causes, Treatments, and Ways to Reduce Gas",
      "url": "https://www.akc.org/expert-advice/health/how-to-stop-dog-farts/"
    },
    "limit": {
      "text": "Les friandises ne doivent pas dépasser 10 % des calories quotidiennes. Repère donné par Tufts Petfoodology : 1/2 tasse de morceaux de 2,5 cm (70 g) de chou-fleur bouilli, égoutté, sans sel, apporte 15 kcal.",
      "source": "Tufts Petfoodology – Treat Options for Dogs and Cats Without Unbalancing Their Diet (Deborah E. Linder, DVM, DACVIM Nutrition)",
      "url": "https://sites.tufts.edu/petfoodology/2021/10/21/treat-options-for-dogs-and-cats-without-unbalancing-their-diet/"
    },
    "toxicity": null,
    "kcal": {
      "value": 23,
      "food": "Cauliflower, cooked, boiled, drained, without salt",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "courgette",
    "name": "Courgette",
    "partitive": "de la courgette",
    "definite": "la courgette",
    "of": "de courgette",
    "family": "legume",
    "verdict": "oui",
    "verdictText": "La courgette est parfaitement sûre pour le chien selon l’AKC : nature, crue, cuite à la vapeur ou cuite, elle peut être donnée sans danger. Pauvre en matières grasses, elle apporte fibres, vitamines et minéraux, et c’est la courge que le chien digère le plus facilement (Dr Jerry Klein, AKC). Elle doit être servie sans huile, sel, assaisonnement, ail ni oignon, en morceaux de taille adaptée, et rester une friandise.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Zucchini?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
      },
      {
        "label": "AKC – Can Dogs Eat Squash?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-squash/"
      },
      {
        "label": "ASPCA – Toxic and Non-toxic Plants : Zucchini Squash",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/zucchini-squash"
      }
    ],
    "preparation": "Crue, cuite à la vapeur ou cuite, mais toujours nature : sans huile, sel, assaisonnement, ail ni oignon. La couper en morceaux plutôt que de donner une courgette entière, et observer le chien lorsqu’il goûte ce nouvel aliment. Éviter le pain et les gâteaux à la courgette. Toutes les parties de la plante sont non toxiques : un chien qui mange une fleur ou une feuille de courgette ne court pas de danger (AKC).",
    "partsToAvoid": [
      {
        "part": "pain et pâtisseries à la courgette",
        "why": "calories inutiles pouvant mener à l’obésité ; ils peuvent contenir du xylitol, édulcorant toxique pour le chien",
        "source": "AKC – Can Dogs Eat Zucchini?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
      }
    ],
    "benefits": "Selon l’AKC, la courgette apporte beaucoup de fibres, de vitamines et de minéraux ; elle est pauvre en matières grasses et en cholestérol et ne fait pas prendre de poids. Elle est riche en vitamine B6.",
    "risks": [
      {
        "text": "Les gros morceaux peuvent provoquer un étouffement ; donner une courgette entière n’est pas conseillé.",
        "source": "AKC – Can Dogs Eat Zucchini?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
      },
      {
        "text": "Une grande quantité de n’importe quel aliment peut provoquer des troubles digestifs.",
        "source": "AKC – Can Dogs Eat Zucchini?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
      },
      {
        "text": "Huiles, sel, assaisonnements, ail et oignon sont nocifs pour le chien ; les pâtisseries à la courgette peuvent contenir du xylitol, toxique.",
        "source": "AKC – Can Dogs Eat Zucchini?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
      }
    ],
    "symptoms": [
      "troubles digestifs (en cas de grande quantité)",
      "étouffement (gros morceaux)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Zucchini?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-zucchini/"
    },
    "limit": {
      "text": "Les friandises doivent représenter moins de 10 % de l’alimentation du chien (AKC). Repères : 180 g (3/4 de tasse) de courgette bouillie apportent 28 kcal (UC Davis) ; une demi-courgette moyenne (100 g) cuite à la vapeur apporte 15 kcal (Tufts Petfoodology).",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; Tufts Petfoodology – Treat Options for Dogs and Cats Without Unbalancing Their Diet ; AKC – Can Dogs Eat Zucchini?",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 15,
      "food": "Squash, summer, zucchini, includes skin, cooked, boiled, drained, without salt (1 tasse en rondelles, 180 g = 27 kcal)",
      "source": "USDA, National Nutrient Database (SR28), liste « Total Kcal »",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "patate-douce",
    "name": "Patate douce",
    "partitive": "de la patate douce",
    "definite": "la patate douce",
    "of": "de patate douce",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "La patate douce n’est pas toxique pour le chien et peut être donnée avec modération, toujours cuite, sans la peau et nature. Crue, elle est difficile à mâcher, peut provoquer des maux d’estomac et une obstruction intestinale. En excès, sa richesse en vitamine A peut entraîner une faiblesse osseuse et musculaire, et son index glycémique élevé impose la prudence chez le chien diabétique. L’AKC signale aussi que des recherches récentes suggèrent qu’elle pourrait ne pas être adaptée à l’alimentation du chien, en lien avec l’enquête de la FDA sur la cardiomyopathie dilatée.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Sweet Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
      },
      {
        "label": "AKC – Can Dogs Eat Thanksgiving Dinner? Safe and Unsafe Holiday Foods",
        "url": "https://www.akc.org/expert-advice/nutrition/thanksgiving-foods-for-dogs/"
      },
      {
        "label": "FDA – FDA Investigation into Potential Link between Certain Diets and Canine Dilated Cardiomyopathy",
        "url": "https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy"
      }
    ],
    "preparation": "Toujours cuite et sans la peau, plus difficile à digérer ; jamais crue. Une consistance bien tendre limite le risque d’étouffement chez les chiens qui avalent goulûment. La purée de patate douce nature convient, mais pas les versions garnies de cassonade, de guimauves, de sirop d’érable ou d’autres ingrédients sucrés. Demander l’avis du vétérinaire avant d’introduire ce nouvel aliment et commencer par une petite quantité pour observer la réaction du chien (AKC).",
    "partsToAvoid": [
      {
        "part": "peau",
        "why": "plus difficile à digérer",
        "source": "AKC – Can Dogs Eat Sweet Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
      },
      {
        "part": "préparations sucrées (garnies de cassonade, de guimauves, de sirop d’érable)",
        "why": "seule la patate douce nature est généralement sans danger",
        "source": "AKC – Can Dogs Eat Thanksgiving Dinner? Safe and Unsafe Holiday Foods",
        "url": "https://www.akc.org/expert-advice/nutrition/thanksgiving-foods-for-dogs/"
      }
    ],
    "benefits": "Selon l’AKC, la patate douce est riche en fibres, qui soutiennent la digestion, et pauvre en matières grasses ; elle apporte des vitamines A, B6 et C, du calcium, du potassium et du fer, ainsi que du bêta-carotène.",
    "risks": [
      {
        "text": "Crue, elle est difficile à mâcher, peut provoquer des maux d’estomac et potentiellement une obstruction intestinale.",
        "source": "AKC – Can Dogs Eat Sweet Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
      },
      {
        "text": "En excès, l’apport trop élevé de vitamine A peut provoquer une faiblesse osseuse et musculaire (Dr Rachel Barrack, vétérinaire).",
        "source": "AKC – Can Dogs Eat Sweet Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
      },
      {
        "text": "Index glycémique élevé : à introduire avec prudence chez le chien diabétique ; chez le chien en surpoids ou peu actif, n’en donner qu’une quantité minimale.",
        "source": "AKC – Can Dogs Eat Sweet Potatoes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
      },
      {
        "text": "Cardiomyopathie dilatée (DCM) : la FDA a enquêté sur des cas de DCM chez des chiens nourris avec des aliments contenant une forte proportion de pois, lentilles, autres légumineuses et/ou pommes de terre (y compris patates douces). Les données ne suffisent pas à établir un lien de cause à effet ; la FDA recommande de demander conseil au vétérinaire avant tout changement d’alimentation.",
        "source": "FDA – FDA Investigation into Potential Link between Certain Diets and Canine Dilated Cardiomyopathy",
        "url": "https://www.fda.gov/animal-veterinary/outbreaks-and-advisories/fda-investigation-potential-link-between-certain-diets-and-canine-dilated-cardiomyopathy"
      }
    ],
    "symptoms": [
      "maux d’estomac (patate douce crue)",
      "obstruction intestinale (patate douce crue)",
      "faiblesse osseuse et musculaire (excès de vitamine A)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Sweet Potatoes?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
    },
    "limit": {
      "text": "La modération est essentielle : la quantité dépend de la taille du chien, de son niveau d’activité et de son état de santé. Les glucides ne doivent pas constituer la principale source de nutrition du chien ; chez le chien diabétique, en surpoids ou peu actif, n’en donner qu’une quantité minimale.",
      "source": "AKC – Can Dogs Eat Sweet Potatoes?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-sweet-potatoes/"
    },
    "toxicity": null,
    "kcal": {
      "value": 103,
      "food": "Patate douce cuite au four, avec la peau (1 patate, 146 g = 150 kcal)",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/is/np/NutritiveValueofFoods/NutritiveValueofFoods.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "radis",
    "name": "Radis",
    "partitive": "du radis",
    "definite": "le radis",
    "of": "de radis",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Le radis est sans danger pour le chien avec modération. Selon le Dr Jerry Klein, vétérinaire en chef de l’AKC, mieux vaut en donner en petite quantité pour voir si le chien en apprécie le goût, ce qui n’est pas le cas de tous. Il se donne nature, lavé, pelé, coupé en petits morceaux et sans ses fanes.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Radishes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      }
    ],
    "preparation": "Jeter les fanes, laver et peler le radis, puis le couper en petits morceaux. Le servir nature, sans assaisonnement. Les radis blancs sont moins piquants que les radis rouge foncé ; les deux sont sans danger. Demander l’avis du vétérinaire avant d’introduire un nouvel aliment (AKC).",
    "partsToAvoid": [
      {
        "part": "fanes (feuilles)",
        "why": "elles peuvent provoquer une gastro-entérite (Dr Jerry Klein, vétérinaire en chef de l’AKC)",
        "source": "AKC – Can Dogs Eat Radishes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      },
      {
        "part": "radis entier ou gros morceaux",
        "why": "risque d’étouffement (Dr Jerry Klein)",
        "source": "AKC – Can Dogs Eat Radishes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      },
      {
        "part": "raifort",
        "why": "ce n’est pas un vrai radis ; il ne doit pas être donné au chien car il peut provoquer des troubles gastro-intestinaux",
        "source": "AKC – Can Dogs Eat Radishes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      },
      {
        "part": "radis sauvage (Raphanus raphanistrum)",
        "why": "l’AKC le décrit comme dangereux pour les animaux ; l’ASPCA le classe toxique pour le cheval (isothiocyanates : irritation gastro-intestinale, coliques), sa fiche ne mentionnant pas le chien",
        "source": "AKC – Can Dogs Eat Radishes? ; ASPCA – Toxic and Non-Toxic Plants: Wild Radish",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/wild-radish"
      }
    ],
    "benefits": "Selon l’AKC, le radis est riche en fibres, en calcium et en certaines vitamines : vitamine C (antioxydant), calcium (croissance, dents et os) et potassium (santé musculaire et cardiaque). Ses fibres peuvent favoriser la régularité du transit en aidant à prévenir constipation et diarrhée.",
    "risks": [
      {
        "text": "De gros morceaux ou un radis entier pourraient provoquer un étouffement.",
        "source": "AKC – Can Dogs Eat Radishes? (Dr Jerry Klein)",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      },
      {
        "text": "Les fanes peuvent provoquer une gastro-entérite.",
        "source": "AKC – Can Dogs Eat Radishes? (Dr Jerry Klein)",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      },
      {
        "text": "Le raifort, qui n’est pas un vrai radis, peut provoquer des troubles gastro-intestinaux ; le radis sauvage est décrit comme dangereux pour les animaux.",
        "source": "AKC – Can Dogs Eat Radishes?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
      }
    ],
    "symptoms": [
      "gastro-entérite (fanes ingérées)",
      "troubles gastro-intestinaux (raifort)",
      "étouffement (radis entier ou gros morceaux)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Radishes?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-radishes/"
    },
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien (UC Davis). L’AKC ne donne pas de quantité chiffrée pour le radis et recommande de le donner en petite quantité.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; AKC – Can Dogs Eat Radishes?",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 16,
      "food": "Radishes, raw (1 tasse en rondelles, 116 g = 19 kcal)",
      "source": "USDA, National Nutrient Database (SR28), liste « Total Kcal »",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "ail",
    "name": "Ail",
    "partitive": "de l’ail",
    "definite": "l’ail",
    "of": "d’ail",
    "family": "legume",
    "verdict": "toxique",
    "verdictText": "L’ail est toxique pour le chien, sous toutes ses formes : cru, cuit, séché, en poudre ou en préparation liquide. Ses composés soufrés provoquent des lésions oxydatives des globules rouges pouvant conduire à une anémie hémolytique ; selon le Merck Veterinary Manual, l’ail est 3 à 5 fois plus toxique que l’oignon. Les signes graves apparaissent souvent avec plusieurs jours de retard : toute ingestion doit faire contacter un vétérinaire.",
    "verdictSources": [
      {
        "label": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
      },
      {
        "label": "ASPCA Animal Poison Control – Garlic",
        "url": "https://www.aspca.org/Pet-care/poison-control/Plants/garlic"
      },
      {
        "label": "Pet Poison Helpline – Garlic",
        "url": "https://www.petpoisonhelpline.com/poison/garlic/"
      },
      {
        "label": "VCA Animal Hospitals – Onion, Garlic, Chive, and Leek Poisoning in Dogs",
        "url": "https://vcahospitals.com/know-your-pet/onion-garlic-chive-and-leek-toxicity-in-dogs?hl=en_US"
      },
      {
        "label": "AKC – Can Dogs Eat Garlic?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-garlic/"
      }
    ],
    "preparation": null,
    "partsToAvoid": [
      {
        "part": "ail sous toutes ses formes (cru, cuit, séché, en poudre, liquide)",
        "why": "toutes les formes sont toxiques pour le chien ; les formes séchées et en poudre sont plus concentrées : une cuillère à café d’ail en poudre équivaut à huit gousses d’ail frais",
        "source": "VCA Animal Hospitals – Onion, Garlic, Chive, and Leek Poisoning in Dogs",
        "url": "https://vcahospitals.com/know-your-pet/onion-garlic-chive-and-leek-toxicity-in-dogs?hl=en_US"
      },
      {
        "part": "aliments contenant de l’ail (pain à l’ail, pâte à pizza, sauces)",
        "why": "l’AKC recommande d’éviter les aliments qui contiennent de l’ail",
        "source": "AKC – Can Dogs Eat Garlic?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-garlic/"
      },
      {
        "part": "compléments alimentaires pour l’humain",
        "why": "ils peuvent aussi être une source de ces plantes toxiques",
        "source": "VCA Animal Hospitals – Onion, Garlic, Chive, and Leek Poisoning in Dogs",
        "url": "https://vcahospitals.com/know-your-pet/onion-garlic-chive-and-leek-toxicity-in-dogs?hl=en_US"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Lésions oxydatives des globules rouges (formation de corps de Heinz, méthémoglobinémie) aboutissant à une anémie hémolytique ; l’hémoglobinurie peut entraîner une atteinte rénale secondaire.",
        "source": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
      },
      {
        "text": "L’ail est 3 à 5 fois plus toxique que l’oignon.",
        "source": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
      },
      {
        "text": "Les formes concentrées (flocons déshydratés, poudres, mélanges secs pour soupe à l’oignon) sont les plus souvent en cause chez le chien et le chat.",
        "source": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
      },
      {
        "text": "Troubles digestifs (irritation buccale, salivation, vomissements, douleurs abdominales, diarrhée) possibles quelle que soit la quantité ingérée ; des quantités plus importantes endommagent les globules rouges.",
        "source": "VCA Animal Hospitals – Onion, Garlic, Chive, and Leek Poisoning in Dogs",
        "url": "https://vcahospitals.com/know-your-pet/onion-garlic-chive-and-leek-toxicity-in-dogs?hl=en_US"
      },
      {
        "text": "Les races japonaises (par exemple Akita, Shiba Inu) sont plus sensibles.",
        "source": "Pet Poison Helpline – Garlic ; AKC – Can Dogs Eat Garlic?",
        "url": "https://www.petpoisonhelpline.com/poison/garlic/"
      },
      {
        "text": "L’ail ne doit pas être utilisé comme répulsif contre les puces, sous aucune forme (Dr Michael Hyder, cité par l’AKC).",
        "source": "AKC – Can Dogs Eat Garlic?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-garlic/"
      }
    ],
    "symptoms": [
      "vomissements",
      "irritation de la bouche, salivation, douleurs abdominales, diarrhée",
      "abattement (léthargie), perte d’appétit",
      "faiblesse, intolérance à l’effort",
      "respiration rapide (halètement), accélération du rythme cardiaque",
      "gencives pâles",
      "jaunisse (ictère)",
      "urine rouge ou foncée (hémoglobinurie)",
      "effondrement, voire mort"
    ],
    "symptomsSource": {
      "label": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals ; VCA Animal Hospitals – Onion, Garlic, Chive, and Leek Poisoning in Dogs",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
    },
    "limit": null,
    "toxicity": {
      "compound": "composés organosoufrés oxydants (disulfure de N-propyle selon l’ASPCA ; thiosulfate selon l’AKC)",
      "mechanism": "La mastication, le hachage ou la cuisson, ainsi que la flore digestive, libèrent des oxydants soufrés qui endommagent les globules rouges : formation de corps de Heinz, méthémoglobinémie et hémolyse, d’où une anémie.",
      "thresholds": [
        {
          "dose": null,
          "doseMax": null,
          "effect": "Aucune dose toxique chiffrée pour l’ail. Pour l’oignon cru, 15 à 30 g/kg ont provoqué des signes cliniques chez le chien ; l’ail est 3 à 5 fois plus toxique que l’oignon (Merck)."
        }
      ],
      "noSafeDose": null,
      "onset": "Troubles digestifs (vomissements, diarrhée) parfois dans les heures qui suivent (AKC). La méthémoglobinémie débute dans les 24 h et culmine vers 72 h ; l’hémolyse survient en général 3 à 5 jours après l’exposition, les signes n’étant souvent visibles qu’à ce stade (Merck). L’AKC indique que les signes graves apparaissent habituellement 2 à 5 jours plus tard.",
      "source": "Merck Veterinary Manual – Garlic and Onion (Allium spp) Toxicosis in Animals (C. Hayes, ASPCA APCC, révision sept. 2024)",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/garlic-and-onion-allium-spp-toxicosis-in-animals?autoredirectid=25229"
    },
    "kcal": {
      "value": 149,
      "food": "Garlic, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "amande",
    "name": "Amande",
    "partitive": "des amandes",
    "definite": "les amandes",
    "of": "d’amandes",
    "family": "oleagineux",
    "verdict": "non",
    "verdictText": "Les amandes douces, celles vendues pour la consommation aux États-Unis selon l’ASPCA, ne sont pas toxiques pour le chien, mais elles sont déconseillées : il les digère mal, elles peuvent bloquer l’œsophage, l’intestin ou la trachée (surtout chez les petites races) et leur richesse en graisses expose à des troubles digestifs et à une pancréatite. Les amandes salées ou aromatisées ajoutent un risque lié au sel et aux assaisonnements ; les amandes amères contiennent un composé cyanuré et sont considérées comme toxiques.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Almonds?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
      },
      {
        "label": "ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.aspca.org/news/internet-myths-and-rumors-pet-toxin-edition"
      },
      {
        "label": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      }
    ],
    "preparation": null,
    "partsToAvoid": [
      {
        "part": "amandes salées ou aromatisées",
        "why": "le sel de l’assaisonnement peut entraîner une rétention d’eau et une intoxication au sel en cas de consommation importante ; épices et arômes peuvent irriter l’estomac",
        "source": "AKC – Can Dogs Eat Almonds?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
      },
      {
        "part": "amandes amères",
        "why": "elles contiennent un composé cyanuré et sont considérées comme toxiques",
        "source": "ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.aspca.org/news/internet-myths-and-rumors-pet-toxin-edition"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Les amandes peuvent bloquer l’œsophage, l’intestin ou la trachée du chien, surtout chez les petites races ; non traitées, ces obstructions peuvent être mortelles et nécessitent parfois une chirurgie.",
        "source": "AKC – Can Dogs Eat Almonds?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
      },
      {
        "text": "Comme la plupart des fruits à coque, les amandes sont riches en graisses et exposent le chien à un risque de pancréatite.",
        "source": "AKC – Can Dogs Eat Almonds?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
      },
      {
        "text": "Les fruits à coque, dont les amandes, contiennent de grandes quantités d’huiles et de graisses, qui peuvent provoquer vomissements, diarrhée et potentiellement une pancréatite chez certains animaux.",
        "source": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "text": "Une petite quantité n’est pas forcément nocive, mais il ne faut pas beaucoup d’amandes pour provoquer des troubles digestifs.",
        "source": "AKC – Can Dogs Eat Acorns and Other Tree Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-acorns-and-other-tree-nuts/"
      },
      {
        "text": "Amandes salées : rétention d’eau et intoxication au sel possibles en cas de consommation importante.",
        "source": "AKC – Can Dogs Eat Almonds?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
      },
      {
        "text": "Les amandes amères contiennent un composé cyanuré et sont considérées comme toxiques ; elles sont rarement vendues aux États-Unis mais se trouvent parfois dans des magasins d’alimentation naturelle.",
        "source": "ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.aspca.org/news/internet-myths-and-rumors-pet-toxin-edition"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "gaz",
      "perte d’appétit",
      "abattement (léthargie)",
      "inconfort général"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Almonds?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-almonds/"
    },
    "limit": null,
    "toxicity": null,
    "kcal": {
      "value": 579,
      "food": "Nuts, almonds",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg12.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "cerise",
    "name": "Cerise",
    "partitive": "des cerises",
    "definite": "les cerises",
    "of": "de cerises",
    "family": "fruit",
    "verdict": "non",
    "verdictText": "Les cerises sont déconseillées au chien. Seule la chair mûre n’est pas considérée comme toxique : le chien peut en manger une petite quantité, nature et dénoyautée, mais l’AKC ne recommande pas les cerises en raison de leurs risques. Les noyaux, les tiges et les feuilles contiennent des glycosides cyanogènes qui libèrent du cyanure, et un noyau avalé peut provoquer une obstruction intestinale, surtout chez les petits chiens.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Cherries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-have-cherries/"
      },
      {
        "label": "ASPCA Animal Poison Control – Cherry",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/cherry"
      },
      {
        "label": "Pet Poison Helpline – Cherry",
        "url": "https://petpoisonhelpline.com/poison/cherry/"
      },
      {
        "label": "Pet Poison Helpline – My Dog Ate a Cherry Pit",
        "url": "https://www.petpoisonhelpline.com/pet-tips/my-dog-ate-a-cherry-pit"
      }
    ],
    "preparation": "Si une cerise est donnée, uniquement une petite quantité de chair nature et dénoyautée, préparée avec une extrême prudence (AKC). Garder hors de portée du chien les cerises non dénoyautées.",
    "partsToAvoid": [
      {
        "part": "noyau",
        "why": "contient des glycosides cyanogènes qui libèrent du cyanure lorsqu’il est mâché ou écrasé ; avalé, il peut se loger dans le tube digestif et provoquer une obstruction intestinale, surtout chez les petits chiens",
        "source": "Pet Poison Helpline – Cherry ; AKC – Can Dogs Eat Cherries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-have-cherries/"
      },
      {
        "part": "tiges et feuilles",
        "why": "contiennent du cyanure, en particulier lorsqu’elles sont en train de flétrir",
        "source": "ASPCA Animal Poison Control – Cherry",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/cherry"
      },
      {
        "part": "cerises au marasquin et cerises transformées",
        "why": "sans noyau, mais déconseillées comme friandise ; le Pet Poison Helpline cite leur forte teneur en sucre",
        "source": "AKC – Can Dogs Eat Cherries? ; Pet Poison Helpline – My Dog Ate a Cherry Pit",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-have-cherries/"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Les noyaux, les tiges et les feuilles contiennent du cyanure, un poison rapide qui peut être mortel. Le noyau doit être cassé pour libérer le cyanure : un noyau avalé entier sans être mâché ne devrait pas intoxiquer l’animal.",
        "source": "Pet Poison Helpline – My Dog Ate a Cherry Pit ; Pet Poison Helpline – Cherry",
        "url": "https://www.petpoisonhelpline.com/pet-tips/my-dog-ate-a-cherry-pit"
      },
      {
        "text": "Une seule cerise (ou un seul noyau) a peu de chances de provoquer une intoxication au cyanure ; le risque augmente si le chien mange plusieurs cerises, surtout avec leurs noyaux.",
        "source": "AKC – Can Dogs Eat Cherries? ; Pet Poison Helpline – My Dog Ate a Cherry Pit",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-have-cherries/"
      },
      {
        "text": "Avalés, les noyaux peuvent se loger dans le tube digestif et provoquer une obstruction intestinale, ce qui est particulièrement préoccupant chez les petits chiens ; les signes peuvent apparaître dans les 24 heures.",
        "source": "AKC – Can Dogs Eat Cherries?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-have-cherries/"
      },
      {
        "text": "En cas d’ingestion d’une grande quantité de cerises, contacter immédiatement un vétérinaire, sans attendre l’apparition de symptômes.",
        "source": "Pet Poison Helpline – My Dog Ate a Cherry Pit",
        "url": "https://www.petpoisonhelpline.com/pet-tips/my-dog-ate-a-cherry-pit"
      }
    ],
    "symptoms": [
      "pupilles dilatées",
      "difficultés respiratoires, halètement",
      "gencives rouge vif (rouge brique)",
      "manque d’oxygène",
      "troubles digestifs, diarrhée",
      "état de choc, voire mort",
      "vomissements, perte d’appétit, constipation, selles réduites (en cas d’obstruction par un noyau)"
    ],
    "symptomsSource": {
      "label": "Pet Poison Helpline – Cherry ; ASPCA Animal Poison Control – Cherry ; AKC – Can Dogs Eat Cherries?",
      "url": "https://petpoisonhelpline.com/poison/cherry/"
    },
    "limit": null,
    "toxicity": {
      "compound": "glycosides cyanogènes (libérant du cyanure) des noyaux, tiges et feuilles",
      "mechanism": "La mastication ou l’écrasement des tissus végétaux permet à des enzymes d’hydrolyser les glycosides cyanogènes et de libérer du cyanure ; celui-ci bloque la cytochrome c oxydase mitochondriale, ce qui empêche la respiration cellulaire (hypoxie). Les graines et les feuilles ont en général un potentiel cyanogène plus élevé que la chair des fruits.",
      "thresholds": [
        {
          "dose": null,
          "doseMax": null,
          "effect": "Dose orale létale aiguë de cyanure d’hydrogène (HCN) d’environ 2 mg/kg chez la plupart des espèces animales (valeur générale du Merck, non spécifique à la cerise ni au chien). Aucune source ne donne de nombre de noyaux dangereux."
        }
      ],
      "noSafeDose": null,
      "onset": "Intoxication aiguë au cyanure : signes généralement en 15-20 minutes à quelques heures, la survie après leur apparition dépassant rarement 2 heures (Merck, données générales). Obstruction par un noyau : signes possibles dans les 24 heures (AKC).",
      "source": "Merck Veterinary Manual – Cyanide Poisoning in Animals (S. Radke, Iowa State University, révision juin 2026)",
      "url": "https://merckvetmanual.com/toxicology/cyanide-poisoning/cyanide-poisoning-in-animals"
    },
    "kcal": {
      "value": 63,
      "food": "Cherries, sweet, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg09.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "crevette",
    "name": "Crevette",
    "partitive": "des crevettes",
    "definite": "la crevette",
    "of": "de crevettes",
    "family": "animal",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger quelques morceaux de crevette nature et entièrement cuite, débarrassée de sa carapace, de la tête, des pattes et de la queue. Crus, les crustacés contiennent des pathogènes dangereux ; la crevette est aussi riche en cholestérol, d’où une consommation limitée à un ou deux morceaux de temps en temps (AKC).",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "label": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      }
    ],
    "preparation": "Toujours cuire la crevette : la cuisson à la vapeur est la meilleure option. Retirer entièrement la carapace, ainsi que la tête, les pattes et la queue. Éviter les crevettes frites ou panées, et celles cuisinées avec du beurre, de l’huile, de l’ail, du sel, des sauces ou des assaisonnements. Demander l’avis d’un vétérinaire ou d’un vétérinaire nutritionniste avant d’en ajouter régulièrement à l’alimentation.",
    "partsToAvoid": [
      {
        "part": "carapace",
        "why": "risque d’étouffement et d’obstruction, surtout chez les petites races",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "part": "tête, pattes et queue",
        "why": "à retirer avant de servir selon l’AKC (la page ne précise pas la raison)",
        "source": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      }
    ],
    "benefits": "Selon l’AKC, la crevette est pauvre en matières grasses, en calories et en glucides, ce qui en fait une option pour les chiens au régime. Elle apporte de la vitamine B12 (métabolisme et santé gastro-intestinale), de la niacine ou vitamine B3 (fonctionnement des enzymes, production d’énergie et de graisses), du phosphore (santé des os) et des antioxydants, qui aident à lutter contre les radicaux libres et peuvent réduire le vieillissement cérébral.",
    "risks": [
      {
        "text": "Crus, les crustacés contiennent des pathogènes dangereux : la crevette doit être cuite.",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "text": "La crevette est riche en cholestérol : en donner trop peut contribuer à un taux de cholestérol défavorable.",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "text": "La carapace présente un risque d’étouffement et peut provoquer une obstruction, surtout chez les petites races.",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "text": "Frites ou panées, les crevettes contiennent des graisses et des huiles superflues qui peuvent être nocives.",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "text": "Chaque chien réagit différemment : cesser d’en donner en cas de signes d’inconfort intestinal ou de maladie, et appeler le vétérinaire si les symptômes s’aggravent.",
        "source": "AKC – Can Dogs Eat Shrimp?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
      },
      {
        "text": "Dans le tableau consacré aux calculs urinaires de purines chez le chien, les crevettes (comme les huîtres, coquilles Saint-Jacques, moules et palourdes) figurent parmi les aliments à éviter.",
        "source": "University of Minnesota, Minnesota Urolith Center – Treatment recommendations",
        "url": "https://vetmed.umn.edu/urolith-center/urolith-analysis/treatment-recommendations"
      }
    ],
    "symptoms": [
      "inconfort intestinal",
      "étouffement ou obstruction (carapace ingérée)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Shrimp?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
    },
    "limit": {
      "text": "Un ou deux morceaux de crevette suffisent généralement pour la plupart des chiens ; pour un petit chien, mieux vaut ne proposer qu’un morceau de crevette, par précaution.",
      "source": "AKC – Can Dogs Eat Shrimp?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-shrimp/"
    },
    "toxicity": null,
    "kcal": {
      "value": 99,
      "food": "Crustaceans, shrimp, cooked (not previously frozen)",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg15.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "mais",
    "name": "Maïs",
    "partitive": "du maïs",
    "definite": "le maïs",
    "of": "de maïs",
    "family": "cereale",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger des grains de maïs nature, détachés de l’épi, en petite quantité et de temps en temps. Selon l’AKC, ils doivent être servis sans beurre, sel, huile ni assaisonnement. L’épi, en revanche, ne doit jamais être donné : avalé en morceaux ou en entier, il peut provoquer un étouffement ou une occlusion intestinale nécessitant une chirurgie en urgence.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Corn?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      },
      {
        "label": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      },
      {
        "label": "Pet Poison Helpline – Picnic Foods Toxic To Dogs",
        "url": "https://www.petpoisonhelpline.com/uncategorized/picnic-dangers-poisonous-to-dogs/"
      },
      {
        "label": "ASPCA – One-Year-Old Pup Swallows Corn Cob, Undergoes Surgery at the ASPCA Animal Hospital",
        "url": "https://www.aspca.org/news/one-year-old-pup-swallows-corn-cob-undergoes-surgery-aspca-animal-hospital"
      },
      {
        "label": "AKC – Can Dogs Eat Popcorn? Risks, Benefits, and Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-popcorn/"
      }
    ],
    "preparation": "Grains nature, détachés de l’épi, sans beurre, sel, huile ni assaisonnement, en petite quantité comme friandise occasionnelle ; le maïs doux nature convient aussi s’il est retiré de l’épi (AKC). Vérifier au préalable que le chien n’est pas allergique au maïs (AKC). Pop-corn : uniquement nature, éclaté à l’air chaud, sans sel, beurre, huile ni assaisonnement, en petite quantité et occasionnellement (AKC) ; jamais de pop-corn caramélisé, enrobé de sucre, au fromage ou assaisonné (AKC).",
    "partsToAvoid": [
      {
        "part": "épi (rafle)",
        "why": "le chien peut en avaler des morceaux ou l’épi entier : étouffement ou occlusion intestinale pouvant nécessiter une chirurgie en urgence ; l’épi se voit mal à la radiographie, ce qui complique le diagnostic",
        "source": "AKC – Can Dogs Eat Corn? ; Pet Poison Helpline – Picnic Foods Toxic To Dogs",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      },
      {
        "part": "maïs au beurre, salé ou assaisonné",
        "why": "apport inutile de graisses et de sodium pouvant perturber l’estomac",
        "source": "AKC – Can Dogs Eat Corn?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      },
      {
        "part": "grains de pop-corn non éclatés ou à moitié éclatés",
        "why": "peuvent se coincer entre les dents, abîmer les dents ou provoquer un étouffement, en particulier chez les petits chiens",
        "source": "AKC – Can Dogs Eat Popcorn? ; AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-popcorn/"
      },
      {
        "part": "pop-corn au beurre, salé, aromatisé, caramélisé ou au fromage",
        "why": "le beurre, le sel, l’huile et les garnitures posent problème ; les graisses favorisent l’obésité à long terme",
        "source": "AKC – Can Dogs Eat Popcorn? ; AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-popcorn/"
      }
    ],
    "benefits": "Selon l’AKC, le maïs n’est pas qu’un ingrédient de remplissage : il apporte des protéines, des glucides (source d’énergie pour les chiens actifs), de l’acide linoléique, des antioxydants, des fibres et, selon la variété, des vitamines et minéraux. Le pop-corn nature apporte des fibres et des traces de vitamines.",
    "risks": [
      {
        "text": "Épi de maïs : le chien peut en avaler des morceaux ou l’épi entier, avec un risque d’étouffement ou d’occlusion intestinale pouvant nécessiter un traitement vétérinaire en urgence.",
        "source": "AKC – Can Dogs Eat Corn?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      },
      {
        "text": "L’épi n’est pas toxique à proprement parler, mais il se coince facilement dans l’intestin et son retrait nécessite une chirurgie abdominale ; peu visible à la radiographie, il est plus difficile à diagnostiquer. Non traitée, l’occlusion peut entraîner une rupture de l’intestin, voire la mort.",
        "source": "Pet Poison Helpline – Picnic Foods Toxic To Dogs",
        "url": "https://www.petpoisonhelpline.com/uncategorized/picnic-dangers-poisonous-to-dogs/"
      },
      {
        "text": "Les épis de maïs figurent en tête des corps étrangers ingérés par les chiens ; ces objets peuvent provoquer une obstruction gastro-intestinale ou perforer le tube digestif.",
        "source": "ASPCA – One-Year-Old Pup Swallows Corn Cob, Undergoes Surgery at the ASPCA Animal Hospital",
        "url": "https://www.aspca.org/news/one-year-old-pup-swallows-corn-cob-undergoes-surgery-aspca-animal-hospital"
      },
      {
        "text": "Allergie au maïs possible : s’en assurer avant d’en proposer.",
        "source": "AKC – Can Dogs Eat Corn?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      },
      {
        "text": "Beurre, sel et assaisonnements ajoutent des graisses et du sodium inutiles qui peuvent perturber l’estomac.",
        "source": "AKC – Can Dogs Eat Corn?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
      }
    ],
    "symptoms": [
      "vomissements répétés (occlusion par l’épi)",
      "perte d’appétit",
      "abattement (léthargie), baisse d’activité",
      "déshydratation",
      "diarrhée",
      "salivation excessive (nausée)",
      "douleurs abdominales",
      "diminution de la production de selles"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Corn? ; Pet Poison Helpline – Picnic Foods Toxic To Dogs",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-corn/"
    },
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien. Repère donné par UC Davis : 1/2 tasse de pop-corn éclaté à l’air chaud (sans sel ni beurre) apporte 16 kcal. Pour les grains de maïs, l’AKC ne donne pas de quantité chiffrée : petites quantités, en friandise occasionnelle.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; AKC – Can Dogs Eat Corn?",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 96,
      "food": "Corn, sweet, yellow, cooked, boiled, drained, without salt",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg11.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "oeuf",
    "name": "Œuf",
    "partitive": "des œufs",
    "definite": "l’œuf",
    "of": "d’œufs",
    "family": "animal",
    "verdict": "moderation",
    "verdictText": "L’œuf peut être donné au chien à condition d’être entièrement cuit et préparé nature, sans sel, beurre ni assaisonnement. Cru, il peut contenir des bactéries comme Salmonella et E. coli, et le blanc cru contient de l’avidine, qui empêche l’absorption de la biotine. Comme pour toute friandise, la modération est de mise (AKC).",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "label": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      },
      {
        "label": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      }
    ],
    "preparation": "Toujours cuire l’œuf avant de le donner : brouillé ou dur, peu importe, du moment qu’il est entièrement cuit. Le préparer nature, sans huile, beurre, sel, assaisonnement, épices ni autre additif. L’AKC conseille de faire durcir ou brouiller l’œuf entier plutôt que de donner du blanc cru seul. L’introduire progressivement ; les chiots peuvent en manger de petites quantités, cuit.",
    "partsToAvoid": [
      {
        "part": "coquille",
        "why": "ses bords coupants peuvent blesser la gorge ou les organes internes ; elle contient du calcium, mais il existe des moyens plus simples d’en apporter",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "part": "blanc d’œuf cru",
        "why": "contient de l’avidine, qui empêche l’absorption de la biotine ; donné seul, il peut contribuer à une carence en biotine",
        "source": "AKC – Can Dogs Eat Eggs? ; AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      },
      {
        "part": "œuf avarié",
        "why": "en se gâtant, l’œuf peut développer des bactéries nocives pour le chien",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      }
    ],
    "benefits": "Selon l’AKC, l’œuf cuit est une bonne source de protéines et apporte du fer, des acides gras, des folates, de la riboflavine, du sélénium, de la vitamine A et de la vitamine B12. Il contribue à une peau saine et à un pelage brillant et peut, dans certains cas, aider à apaiser un estomac dérangé.",
    "risks": [
      {
        "text": "Cru, l’œuf peut contenir des bactéries comme Salmonella et E. coli, dangereuses pour l’animal comme pour l’humain.",
        "source": "ASPCA Animal Poison Control – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.aspca.org/pet-care/aspca-poison-control/people-foods-avoid-feeding-your-pets"
      },
      {
        "text": "Salmonellose possible après ingestion d’œufs crus ou d’autres aliments crus : fièvre, vomissements, diarrhée et abattement.",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "text": "Un chien porteur de Salmonella peut, même sans symptômes, excréter la bactérie dans ses selles et sa salive et la transmettre aux personnes.",
        "source": "FDA – Get the Facts about Salmonella",
        "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/get-facts-about-salmonella"
      },
      {
        "text": "Le blanc cru contient de l’avidine, qui empêche l’absorption de la biotine ; les carences en biotine sont rares chez le chien, mais possibles. L’ASPCA indique que cette enzyme peut perturber l’absorption de certaines vitamines et entraîner des problèmes de peau et de pelage.",
        "source": "AKC – Can Dogs Eat Eggs? ; ASPCA – People Foods to Avoid Feeding Your Pets",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "text": "L’œuf est riche en calories : en donner trop peut faire prendre du poids. Il ne doit pas devenir un aliment quotidien sauf recommandation du vétérinaire.",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "text": "Allergie ou sensibilité à l’œuf, peu fréquente : vomissements ou diarrhée, démangeaisons ou urticaire, gonflement, toux ou difficultés respiratoires.",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      },
      {
        "text": "Les bords coupants de la coquille peuvent blesser la gorge ou les organes internes.",
        "source": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
      }
    ],
    "symptoms": [
      "fièvre, vomissements, diarrhée et abattement (salmonellose, œuf cru)",
      "vomissements ou diarrhée (allergie)",
      "démangeaisons ou urticaire (allergie)",
      "gonflement (allergie)",
      "toux ou difficultés respiratoires (allergie)",
      "prise de poids (en cas d’excès)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Eggs? Benefits, Risks, and Safety Tips",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-eggs/"
    },
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien (UC Davis). L’AKC ne donne pas de quantité chiffrée : la taille, l’âge, le niveau d’activité et l’état de santé du chien comptent, et les chiots doivent en recevoir de plus petites portions.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; AKC – Can Dogs Eat Eggs?",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 155,
      "food": "Egg, whole, cooked, hard-boiled",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg01.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "petit-pois",
    "name": "Petit pois",
    "partitive": "des petits pois",
    "definite": "les petits pois",
    "of": "de petits pois",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Les petits pois ne sont ni toxiques ni dangereux pour le chien et ne sont pas nocifs en petite quantité. L’AKC les considère comme une friandise occasionnelle : frais, surgelés ou décongelés, mais jamais en conserve, en raison du sodium ajouté. Les fruits et légumes ne sont pas nécessaires à l’alimentation du chien, et les pois utilisés comme ingrédient principal des aliments pour chiens font l’objet de recherches sur la cardiomyopathie dilatée, sans lien de cause à effet établi.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      },
      {
        "label": "FDA – Questions & Answers : FDA’s Work on Potential Causes of Non-Hereditary DCM in Dogs",
        "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs"
      }
    ],
    "preparation": "Petits pois frais, surgelés ou décongelés, nature ; pas de petits pois en conserve. Petits pois verts, pois mange-tout, pois gourmands (sugar snap) et petits pois de jardin conviennent de temps en temps. Les petits pois de jardin doivent toujours être écossés ; la cosse des variétés dont l’humain mange la cosse peut être donnée, avec prudence. Éviter les petits pois à la crème. Surveiller l’apparition de réactions indésirables et parler de tout changement d’alimentation au vétérinaire (AKC).",
    "partsToAvoid": [
      {
        "part": "cosses",
        "why": "elles peuvent rester coincées dans la gorge et provoquer un étouffement ; les petits pois de jardin doivent toujours être écossés",
        "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "part": "petits pois en conserve",
        "why": "ils contiennent généralement beaucoup de sodium ajouté, nocif pour le chien",
        "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "part": "petits pois à la crème",
        "why": "les plats de légumes riches peuvent contenir des graisses qui dérangent l’estomac ou contribuent à une pancréatite",
        "source": "AKC – Can Dogs Eat Thanksgiving Dinner? Safe and Unsafe Holiday Foods",
        "url": "https://www.akc.org/expert-advice/nutrition/thanksgiving-foods-for-dogs/"
      }
    ],
    "benefits": "Selon l’AKC, les petits pois contiennent des antioxydants bénéfiques pour la peau, le cœur et les yeux ; mais, contrairement à l’humain, le chien ne tire pas forcément profit d’une alimentation composée principalement de légumes comme les pois.",
    "risks": [
      {
        "text": "Petits pois en conserve : généralement riches en sodium ajouté, nocif pour le chien.",
        "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "text": "Cosses : elles peuvent rester coincées dans la gorge et provoquer un étouffement.",
        "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "text": "Cardiomyopathie dilatée (DCM) : les pois sont étudiés comme l’un des principaux ingrédients possiblement associés à la DCM d’origine alimentaire lorsqu’ils constituent un ingrédient majeur des aliments pour chiens ; ils pourraient gêner l’absorption de certains acides aminés, mais ils ne sont peut-être pas la cause (AKC).",
        "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
      },
      {
        "text": "La FDA ne connaît pas le lien précis entre ces aliments riches en légumineuses (pois, lentilles…) et les cas de DCM non héréditaire ; rien n’indique que ces ingrédients soient dangereux en soi. Elle recommande de consulter le vétérinaire avant de modifier l’alimentation du chien.",
        "source": "FDA – Questions & Answers : FDA’s Work on Potential Causes of Non-Hereditary DCM in Dogs",
        "url": "https://www.fda.gov/animal-veterinary/animal-health-literacy/questions-answers-fdas-work-potential-causes-non-hereditary-dcm-dogs"
      }
    ],
    "symptoms": [
      "diarrhée ou vomissements (réactions indésirables)",
      "étouffement (cosses)",
      "toux, fatigue rapide ou difficultés respiratoires à l’effort (signes pouvant révéler un problème plus grave, à signaler au vétérinaire)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
    },
    "limit": {
      "text": "Les fruits et légumes ne sont pas nécessaires à l’alimentation du chien et doivent être considérés comme une friandise occasionnelle ; les petits pois ne sont pas nocifs en petite quantité. Aucune quantité chiffrée n’est donnée par la source.",
      "source": "AKC – Can Dogs Eat Peas? What to Know About this Ingredient",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peas/"
    },
    "toxicity": null,
    "kcal": {
      "value": 81,
      "food": "Peas, green, raw (1 tasse, 145 g = 117 kcal)",
      "source": "USDA, National Nutrient Database (SR28), liste « Total Kcal »",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "pistache",
    "name": "Pistache",
    "partitive": "des pistaches",
    "definite": "les pistaches",
    "of": "de pistaches",
    "family": "oleagineux",
    "verdict": "non",
    "verdictText": "La pistache n’est pas toxique en elle-même pour le chien, mais l’AKC recommande, par sécurité, de ne pas lui en donner. Riche en graisses et en sel, elle peut provoquer des troubles digestifs et une pancréatite en grande quantité ; avalée avec ou sans sa coque, elle peut causer un étouffement, et avalée dans sa coque, une obstruction intestinale. Une moisissure qui se développe sur les coques peut aussi produire de l’aflatoxine.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Pistachios?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      },
      {
        "label": "ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.aspca.org/news/internet-myths-and-rumors-pet-toxin-edition"
      },
      {
        "label": "AKC – Can Dogs Eat Acorns and Other Tree Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-acorns-and-other-tree-nuts/"
      }
    ],
    "preparation": null,
    "partsToAvoid": [
      {
        "part": "coques",
        "why": "risque d’étouffement si elles sont avalées (elles peuvent se coincer dans la gorge) et d’obstruction intestinale si les pistaches sont avalées dans leur coque ; jeter les coques hors de portée du chien",
        "source": "AKC – Can Dogs Eat Pistachios? ; ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      },
      {
        "part": "pistaches salées",
        "why": "les en-cas gras et salés peuvent entraîner une pancréatite chez le chien",
        "source": "AKC – Can Dogs Eat Pistachios?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Riche en graisses et en sel, la pistache peut causer des troubles gastro-intestinaux chez certains chiens (Dr Jerry Klein, vétérinaire en chef de l’AKC) ; la consommation d’en-cas gras et salés peut entraîner une pancréatite.",
        "source": "AKC – Can Dogs Eat Pistachios?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      },
      {
        "text": "Ingérées en grand nombre, les pistaches peuvent provoquer des maux d’estomac et éventuellement une pancréatite ; avalées dans leur coque, elles peuvent causer une obstruction intestinale.",
        "source": "ASPCA – Internet Myths and Rumors: Pet Toxin Edition",
        "url": "https://www.aspca.org/news/internet-myths-and-rumors-pet-toxin-edition"
      },
      {
        "text": "Même décortiquées, les pistaches peuvent provoquer un étouffement.",
        "source": "AKC – Can Dogs Eat Acorns and Other Tree Nuts?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-acorns-and-other-tree-nuts/"
      },
      {
        "text": "L’aflatoxine est produite naturellement par une moisissure qui se développe sur les coques des fruits à coque ; consommée, elle peut rendre le chien faible et abattu, provoquer des troubles digestifs et même des convulsions.",
        "source": "AKC – Can Dogs Eat Pistachios?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      },
      {
        "text": "Selon l’AKC, la pistache contient de l’urushiol (également présent dans le sumac vénéneux), qui provoque chez le chien une réaction de type allergique.",
        "source": "AKC – Can Dogs Eat Pistachios?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "perte d’appétit",
      "abattement (léthargie)",
      "faiblesse et convulsions (aflatoxine)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Pistachios?",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-pistachios/"
    },
    "limit": null,
    "toxicity": null,
    "kcal": {
      "value": 560,
      "food": "Nuts, pistachio nuts, raw",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg12.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "poivron",
    "name": "Poivron",
    "partitive": "du poivron",
    "definite": "le poivron",
    "of": "de poivron",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Le poivron doux n’est pas toxique et convient à la plupart des chiens avec modération ; vert, jaune, orange ou rouge, toutes les couleurs sont sans danger. Il se donne nature, sans sel ni assaisonnement, sans graines ni pédoncule, et jamais mélangé à de l’oignon ou de l’ail. Les variétés piquantes, comme les jalapeños ou les piments, ne doivent jamais être données au chien (AKC).",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Bell Peppers? Benefits, Risks, and Serving Tips",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "label": "University of Minnesota, Minnesota Urolith Center – Treatment recommendations",
        "url": "https://vetmed.umn.edu/urolith-center/urolith-analysis/treatment-recommendations"
      }
    ],
    "preparation": "Retirer les graines et le pédoncule avant de servir pour éviter les indigestions. Servir nature, sans sel ni assaisonnement. Le poivron peut être donné cru, mais sa peau est difficile à mâcher et à digérer pour certains chiens : cuit à la vapeur ou réduit en purée, il est plus facile à manger. L’introduire progressivement et demander l’avis du vétérinaire, surtout pour un chien ayant des problèmes de santé ou un estomac sensible (AKC).",
    "partsToAvoid": [
      {
        "part": "graines et pédoncule",
        "why": "à retirer pour éviter les indigestions",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "part": "variétés piquantes (jalapeños, piments)",
        "why": "à ne jamais donner au chien selon l’AKC",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "part": "poivrons cuisinés avec de l’oignon ou de l’ail",
        "why": "l’oignon et l’ail sont toxiques pour le chien",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      }
    ],
    "benefits": "Selon l’AKC, le poivron est une excellente source de vitamine C et de bêta-carotène, et il est riche en vitamines A, E et B6 ainsi qu’en lutéine. Ces antioxydants soutiennent l’immunité ; le bêta-carotène, converti en vitamine A, contribue à la santé de la peau, du pelage et des yeux.",
    "risks": [
      {
        "text": "En trop grande quantité, le poivron peut provoquer vomissements ou diarrhée ; comme pour tout légume, éviter d’en donner trop, car des troubles gastro-intestinaux peuvent survenir (Dr Danel Grimmett, vétérinaire, cité par l’AKC).",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "text": "Les variétés piquantes, comme les jalapeños ou les piments, ne doivent jamais être données au chien.",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "text": "Un poivron cuisiné avec de l’oignon ou de l’ail est à proscrire, ces ingrédients étant toxiques pour le chien.",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "text": "La peau du poivron peut être difficile à mâcher et à digérer pour certains chiens.",
        "source": "AKC – Can Dogs Eat Bell Peppers?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
      },
      {
        "text": "Chez le chien formant des calculs d’oxalate de calcium, le poivron vert est classé « teneur élevée en oxalates, à éviter ».",
        "source": "University of Minnesota, Minnesota Urolith Center – Treatment recommendations",
        "url": "https://vetmed.umn.edu/urolith-center/urolith-analysis/treatment-recommendations"
      }
    ],
    "symptoms": [
      "vomissements (en cas d’excès)",
      "diarrhée (en cas d’excès)",
      "indigestion (graines et pédoncule)"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Bell Peppers? Benefits, Risks, and Serving Tips",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
    },
    "limit": {
      "text": "Introduire le poivron progressivement. Un grand chien doit en recevoir moins d’un demi-poivron à la fois, un petit chien moins d’un quart de poivron à la fois (Dr Carly Fox, Schwarzman Animal Medical Center, citée par l’AKC).",
      "source": "AKC – Can Dogs Eat Bell Peppers? Benefits, Risks, and Serving Tips",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-bell-peppers/"
    },
    "toxicity": null,
    "kcal": {
      "value": 27,
      "food": "Poivron rouge cru, haché (1 tasse, 149 g = 40 kcal)",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/is/np/NutritiveValueofFoods/NutritiveValueofFoods.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "riz",
    "name": "Riz",
    "partitive": "du riz",
    "definite": "le riz",
    "of": "de riz",
    "family": "cereale",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger du riz, cuit à l’eau, sans assaisonnement ni épices. Le riz blanc, facile à digérer et pauvre en fibres, sert de source de glucides dans les régimes de diète après des troubles digestifs et aide à raffermir les selles en cas de diarrhée. Comme tout glucide, il fait prendre du poids s’il est donné en excès : l’AKC conseille de ne pas surcharger la ration et d’en donner peu, et pas régulièrement, à un chien diabétique.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Rice?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-rice/"
      },
      {
        "label": "AKC – Best Foods to Soothe Your Dog’s Upset Stomach",
        "url": "https://www.akc.org/expert-advice/nutrition/six-foods-to-feed-your-dog-when-hes-sick/"
      },
      {
        "label": "Tufts Petfoodology – Does My Pet Need a ‘Bland Diet’? (D. E. Linder, DVM, DACVIM Nutrition, 2022)",
        "url": "https://sites.tufts.edu/petfoodology/2022/02/22/does-my-pet-need-a-bland-diet/"
      },
      {
        "label": "VCA Animal Hospitals – Bland Diet Instructions for Dogs and Cats",
        "url": "https://vcahospitals.com/know-your-pet/blah-blah-and-more-blah-bland-diet-instructions-for-dogs-and-cats"
      }
    ],
    "preparation": "Faire cuire le riz à l’eau, sans assaisonnement ni épices, qui peuvent irriter l’estomac, voire être toxiques (AKC) ; sans huile, beurre ni sauce (AKC). En diète après des troubles digestifs : riz blanc nature avec du blanc de poulet sans os ni peau bien cuit, coupé en petits morceaux (AKC) ; Tufts cite l’exemple de riz blanc cuit et de blanc de poulet ou de dinde cuit dans un rapport de 2 pour 1. Comme pour tout nouvel aliment, demander d’abord l’avis du vétérinaire et commencer progressivement (AKC).",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, le riz blanc est facile à digérer, rapide à préparer et pauvre en fibres ; il aide à raffermir les selles en cas de diarrhée. Le riz complet conserve l’enveloppe de la graine, où sont stockés les nutriments, ce qui le rend plus nutritif que le riz blanc.",
    "risks": [
      {
        "text": "Comme chez l’humain, trop de glucides fait prendre du poids : la nourriture industrielle en contient déjà, il ne faut donc pas surcharger la ration en aliments riches en glucides comme le riz. Ajouter un peu de riz aux repas ne pose pas de problème tant que le chien garde un poids de forme.",
        "source": "AKC – Can Dogs Eat Rice?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-rice/"
      },
      {
        "text": "Le riz blanc a un indice glycémique plus élevé que le riz complet et peut faire monter la glycémie : un chien diabétique peut en recevoir un peu si nécessaire, mais pas de façon régulière.",
        "source": "AKC – Can Dogs Eat Rice?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-rice/"
      },
      {
        "text": "Le riz complet, moins transformé, peut être plus difficile à digérer ; il n’est jamais prescrit aux chiens souffrant de troubles digestifs comme la diarrhée.",
        "source": "AKC – Can Dogs Eat Rice?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-rice/"
      },
      {
        "text": "La diète poulet-riz n’est pas une alimentation complète et équilibrée : un ou deux jours ne provoquent pas de carences, mais elle ne convient pas sur le long terme (semaines ou mois). VCA indique que le blanc de poulet cuit et le riz blanc sont déficients en plus de 10 nutriments essentiels et que cette diète est acceptable quelques jours.",
        "source": "Tufts Petfoodology – Does My Pet Need a ‘Bland Diet’? ; VCA Animal Hospitals – Bland Diet Instructions for Dogs and Cats",
        "url": "https://sites.tufts.edu/petfoodology/2022/02/22/does-my-pet-need-a-bland-diet/"
      }
    ],
    "symptoms": [],
    "symptomsSource": null,
    "limit": {
      "text": "L’AKC ne donne pas de quantité chiffrée : un peu de riz ajouté aux repas convient tant que le chien garde un poids de forme. Repère général d’UC Davis : les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien.",
      "source": "AKC – Can Dogs Eat Rice? ; UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-rice/"
    },
    "toxicity": null,
    "kcal": {
      "value": 130,
      "food": "Rice, white, long-grain, regular, enriched, cooked",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg20.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "epinards",
    "name": "Épinards",
    "partitive": "des épinards",
    "definite": "les épinards",
    "of": "d’épinards",
    "family": "legume",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger des épinards, mais ce n’est pas l’un des légumes à privilégier : très riches en acide oxalique, ils empêchent l’absorption du calcium et peuvent entraîner des lésions rénales. Il faudrait toutefois qu’un chien en mange de très grandes quantités pour en subir les effets. Chez un chien aux reins sains, ils se donnent cuits à la vapeur, hachés, sans assaisonnement, en petites quantités et de façon occasionnelle (AKC).",
    "verdictSources": [
      {
        "label": "AKC – Is Spinach Safe for Dogs? Benefits, Risks, and How to Serve It",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "label": "AKC – Fruits and Vegetables Dogs Can or Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/fruits-vegetables-dogs-can-and-cant-eat/"
      },
      {
        "label": "University of Minnesota, Minnesota Urolith Center – Treatment recommendations",
        "url": "https://vetmed.umn.edu/urolith-center/urolith-analysis/treatment-recommendations"
      }
    ],
    "preparation": "La cuisson à la vapeur est la meilleure préparation : bouillis, les épinards perdent l’essentiel de leurs nutriments, et crus, ils sont difficiles à digérer pour le chien. Les hacher. Même cuits à la vapeur, ne pas y ajouter d’épices, d’herbes, de sel, d’huile, d’oignon ni d’ail, qui peuvent être toxiques pour le chien. Demander l’avis du vétérinaire avant d’en ajouter à l’alimentation, même en friandise (AKC).",
    "partsToAvoid": [],
    "benefits": "Selon l’AKC, les épinards contiennent de grandes quantités de vitamines A, B, C et K, ainsi que du fer, des antioxydants, du bêta-carotène et des fibres, qui stimulent le tube digestif.",
    "risks": [
      {
        "text": "Très riches en acide oxalique, les épinards bloquent l’absorption du calcium et peuvent entraîner des lésions rénales.",
        "source": "AKC – Is Spinach Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "text": "Les oxalates solubles se lient au magnésium et au calcium du sang, ce qui peut faire baisser le taux de calcium sanguin.",
        "source": "AKC – Is Spinach Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "text": "L’oxalate de calcium est éliminé par les reins ; en grande quantité, il peut provoquer des lésions rénales, voire une insuffisance rénale. De nombreuses sources s’accordent à dire qu’il faudrait de très grandes quantités d’épinards pour causer ces dommages, et un chien aux reins sains élimine facilement de petites quantités d’oxalates solubles.",
        "source": "AKC – Is Spinach Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "text": "Une consommation prolongée peut entraîner un stress rénal, une faiblesse musculaire, des troubles du rythme cardiaque, voire une paralysie respiratoire.",
        "source": "AKC – Is Spinach Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "text": "Mieux vaut éviter les épinards chez un chien sujet aux calculs rénaux ou vésicaux.",
        "source": "AKC – Is Spinach Safe for Dogs?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
      },
      {
        "text": "Chez le chien formant des calculs d’oxalate de calcium, les épinards sont classés « teneur élevée en oxalates, à éviter » et « teneur modérée en calcium, à donner en quantité limitée ».",
        "source": "University of Minnesota, Minnesota Urolith Center – Treatment recommendations",
        "url": "https://vetmed.umn.edu/urolith-center/urolith-analysis/treatment-recommendations"
      }
    ],
    "symptoms": [
      "lésions rénales, voire insuffisance rénale (grandes quantités)",
      "stress rénal (consommation prolongée)",
      "faiblesse musculaire (consommation prolongée)",
      "troubles du rythme cardiaque (consommation prolongée)",
      "paralysie respiratoire (consommation prolongée)"
    ],
    "symptomsSource": {
      "label": "AKC – Is Spinach Safe for Dogs? Benefits, Risks, and How to Serve It",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-spinach/"
    },
    "limit": {
      "text": "Les friandises et aliments ajoutés ne doivent pas dépasser 10 % de l’apport calorique quotidien. Repère donné par UC Davis : 90 g (1/2 tasse) d’épinards bouillis apportent 21 kcal. L’AKC conseille, chez un chien aux reins sains, de n’en donner que de petites quantités et de façon occasionnelle.",
      "source": "UC Davis School of Veterinary Medicine – Treat Guidelines for Dogs ; AKC – Is Spinach Safe for Dogs?",
      "url": "https://healthtopics.vetmed.ucdavis.edu/node/916"
    },
    "toxicity": null,
    "kcal": {
      "value": 23,
      "food": "Spinach, raw (1 tasse, 30 g = 7 kcal)",
      "source": "USDA, National Nutrient Database (SR28), liste « Total Kcal »",
      "url": "https://www.nal.usda.gov/sites/default/files/page-files/Total%20Kcal.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "beurre-de-cacahuete",
    "name": "Beurre de cacahuète",
    "partitive": "du beurre de cacahuète",
    "definite": "le beurre de cacahuète",
    "of": "de beurre de cacahuète",
    "family": "oleagineux",
    "verdict": "moderation",
    "verdictText": "Le chien peut manger du beurre de cacahuète avec modération, à condition qu’il ne contienne pas de xylitol, un édulcorant très toxique pour le chien présent dans certains beurres de cacahuète : toujours lire la liste des ingrédients. L’AKC recommande un beurre de cacahuète sans sel ajouté (ou maison ou spécifique pour chien) et de petites portions, car il est riche en graisses.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Peanut Butter?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanut-butter/"
      },
      {
        "label": "AKC – People Foods Dogs Can and Can’t Eat",
        "url": "https://www.akc.org/expert-advice/nutrition/human-foods-dogs-can-and-cant-eat/"
      },
      {
        "label": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
      },
      {
        "label": "Pet Poison Helpline – Xylitol & Dogs: Which Gum and Sugar-Free Candy Is Dangerous",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/is-xylitol-poisonous-to-dogs/"
      },
      {
        "label": "FDA – Paws Off Xylitol; It’s Dangerous for Dogs",
        "url": "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs"
      },
      {
        "label": "ASPCA – Sharing is Caring: Foods You Can Safely Share with Your Pet",
        "url": "https://www.aspca.org/news/sharing-caring-foods-you-can-safely-share-your-pet"
      }
    ],
    "preparation": "Choisir un beurre de cacahuète sans sel ajouté, un beurre de cacahuète pour chien ou un beurre de cacahuète maison, sans sucre ajouté ni additifs (AKC). Vérifier sur l’étiquette l’absence de xylitol, aussi appelé « sucre de bouleau » (birch sugar) ou « sucre de bois » (wood sugar), notamment sur les produits « sans sucre » ou « allégés en sucre » (FDA, Pet Poison Helpline). Il peut être étalé à l’intérieur d’os creux, de jouets à friandises ou d’un tapis de léchage (AKC), ou servir à cacher un médicament (ASPCA).",
    "partsToAvoid": [
      {
        "part": "beurre de cacahuète contenant du xylitol (« sucre de bouleau », « sucre de bois »)",
        "why": "le xylitol est très toxique pour le chien : chute brutale de la glycémie, voire insuffisance hépatique",
        "source": "AKC – People Foods Dogs Can and Can’t Eat ; FDA – Paws Off Xylitol; It’s Dangerous for Dogs",
        "url": "https://www.fda.gov/consumers/consumer-updates/paws-xylitol-its-dangerous-dogs"
      },
      {
        "part": "beurre de cacahuète salé",
        "why": "une teneur élevée en sodium peut poser problème au chien",
        "source": "AKC – Can Dogs Eat Peanut Butter?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanut-butter/"
      }
    ],
    "benefits": "Selon l’AKC, le beurre de cacahuète peut être une excellente source de protéines et de graisses de bonne qualité, de vitamines B et E et de niacine.",
    "risks": [
      {
        "text": "Xylitol : chez le chien, il est rapidement absorbé et provoque une libération massive d’insuline par le pancréas, d’où une chute rapide et dangereuse de la glycémie (hypoglycémie). Il peut aussi provoquer une insuffisance hépatique aiguë.",
        "source": "Pet Poison Helpline – Xylitol & Dogs: Which Gum and Sugar-Free Candy Is Dangerous",
        "url": "https://www.petpoisonhelpline.com/pet-safety-tips/is-xylitol-poisonous-to-dogs/"
      },
      {
        "text": "Doses toxiques de xylitol : au-delà d’environ 100 mg/kg (45 mg/lb), hypoglycémie ; au-delà de 500 mg/kg (227 mg/lb), certains chiens peuvent développer une insuffisance hépatique sévère. Le Pet Poison Helpline ajoute que la marge de sécurité est faible, que les petits chiens sont plus exposés et que toute quantité doit être considérée comme potentiellement dangereuse.",
        "source": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs (C. Hayes, ASPCA APCC, révision sept. 2024) ; Pet Poison Helpline",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
      },
      {
        "text": "Délais du xylitol : l’hypoglycémie peut survenir dans les 10 à 60 minutes suivant l’ingestion (FDA, AKC) ; le Merck indique que les signes peuvent apparaître dans les 30 minutes, ou être retardés de 12 à 18 heures avec certains produits qui ralentissent l’absorption ; les signes d’atteinte du foie peuvent n’apparaître qu’au moins 24 à 48 heures après l’ingestion.",
        "source": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs ; FDA – Paws Off Xylitol; It’s Dangerous for Dogs",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
      },
      {
        "text": "Pronostic du xylitol : bon pour une hypoglycémie non compliquée traitée rapidement ; 62,5 % des chiens présentant des signes cliniques d’atteinte hépatique sont morts ou ont été euthanasiés. En cas d’ingestion, contacter immédiatement un vétérinaire ; ne pas faire vomir le chien sans avis vétérinaire.",
        "source": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs ; Pet Poison Helpline",
        "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
      },
      {
        "text": "Riche en graisses naturelles : en excès, il peut conduire à l’obésité et, chez les chiens prédisposés, contribuer à une pancréatite.",
        "source": "AKC – Can Dogs Eat Peanut Butter?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanut-butter/"
      },
      {
        "text": "Allergie : rare (moins de 1 % des chiens), elle est due aux protéines de l’arachide. L’introduire prudemment ; en cas de réaction, arrêter et consulter un vétérinaire, en urgence en cas de gonflement de la face ou de la gorge.",
        "source": "VCA Animal Hospitals – Can Dogs Be Allergic to Peanut Butter?",
        "url": "https://vcahospitals.com/resources/conditions-dog/allergies/can-dogs-be-allergic-to-peanut-butter"
      }
    ],
    "symptoms": [
      "vomissements (xylitol)",
      "faiblesse, abattement (léthargie) (xylitol)",
      "démarche chancelante, perte de coordination (ataxie) (xylitol)",
      "tremblements (xylitol)",
      "effondrement (xylitol)",
      "convulsions, coma (xylitol)",
      "jaunisse (ictère) et troubles de la coagulation (atteinte du foie due au xylitol)",
      "rougeurs et démangeaisons de la peau, grattage ou léchage excessif (allergie)",
      "vomissements ou diarrhée (allergie)",
      "gonflement de la face ou de la gorge dans les cas graves (allergie)"
    ],
    "symptomsSource": {
      "label": "Merck Veterinary Manual – Xylitol Toxicosis in Dogs ; Pet Poison Helpline ; VCA Animal Hospitals – Can Dogs Be Allergic to Peanut Butter?",
      "url": "https://www.merckvetmanual.com/toxicology/food-hazards/xylitol-toxicosis-in-dogs"
    },
    "limit": {
      "text": "Les friandises ne doivent pas dépasser 10 % de l’apport calorique quotidien. L’AKC conseille de petites portions, par exemple une cuillère à café ou moins étalée sur un tapis de léchage.",
      "source": "AKC – Can Dogs Eat Peanut Butter? ; AKC – People Foods Dogs Can and Can’t Eat",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-peanut-butter/"
    },
    "toxicity": null,
    "kcal": {
      "value": 598,
      "food": "Peanut butter, smooth style, without salt",
      "source": "USDA, National Nutrient Database (SR28)",
      "url": "https://www.ars.usda.gov/ARSUserFiles/80400535/Data/SR/SR28/reports/sr28fg16.pdf"
    },
    "updated": "2026-12-28"
  },
  {
    "slug": "champignon",
    "name": "Champignon",
    "partitive": "des champignons",
    "definite": "les champignons",
    "of": "de champignons",
    "family": "legume",
    "verdict": "non",
    "verdictText": "Les champignons vendus en grande surface (champignon de Paris, par exemple) ne sont en général pas dangereux pour le chien, mais ils ne lui apportent rien : l’AKC indique que le chien n’en a pas besoin et l’ASPCA conseille de ne lui donner aucun type de champignon. Les champignons sauvages, en revanche, peuvent être mortels (amanite phalloïde notamment) et sont difficiles à identifier : il faut considérer comme toxique tout champignon sauvage ingéré et contacter immédiatement un vétérinaire.",
    "verdictSources": [
      {
        "label": "AKC – Can Dogs Eat Mushrooms?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/"
      },
      {
        "label": "ASPCA – Not-So-Magic-Mushrooms: Tips to Keep Your Pets Safe",
        "url": "https://www.aspca.org/news/not-so-magic-mushrooms-tips-keep-your-pets-safe"
      },
      {
        "label": "UC Davis School of Veterinary Medicine – Mushroom Toxicity in Dogs",
        "url": "https://healthtopics.vetmed.ucdavis.edu/node/1606"
      },
      {
        "label": "Merck Veterinary Manual – Overview of Mushrooms Toxic to Animals",
        "url": "https://www.merckvetmanual.com/toxicology/poisonous-mushrooms/overview-of-mushrooms-toxic-to-animals"
      },
      {
        "label": "Pet Poison Helpline – Mushrooms",
        "url": "https://www.petpoisonhelpline.com/poison/mushrooms/"
      }
    ],
    "preparation": "Selon l’AKC, les champignons vendus dans les grandes surfaces peuvent être en général sans danger pour le chien, mais même nature, il vaut mieux éviter de lui donner des plats aux champignons : huiles, beurre, assaisonnements, ail et oignon peuvent lui être nocifs. D’après UC Davis, un chien qui attrape une lamelle de champignon de Paris tombée par terre ne constitue probablement pas une urgence. Ne jamais donner de champignons sauvages.",
    "partsToAvoid": [
      {
        "part": "champignons sauvages (cueillis ou trouvés au jardin, en promenade)",
        "why": "certains provoquent des signes graves, voire la mort ; leur identification est difficile, même pour des mycologues expérimentés : il est plus sûr de considérer tout champignon sauvage comme toxique",
        "source": "UC Davis – Mushroom Toxicity in Dogs ; Merck Veterinary Manual ; Pet Poison Helpline",
        "url": "https://healthtopics.vetmed.ucdavis.edu/node/1606"
      },
      {
        "part": "plats cuisinés aux champignons",
        "why": "huiles, beurre, assaisonnements, ail et oignon peuvent être nocifs pour le chien",
        "source": "AKC – Can Dogs Eat Mushrooms?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/"
      }
    ],
    "benefits": null,
    "risks": [
      {
        "text": "Les intoxications mortelles confirmées chez l’animal de compagnie sont majoritairement dues aux genres Amanita, Galerina et Lepiota.",
        "source": "Pet Poison Helpline – Mushrooms",
        "url": "https://www.petpoisonhelpline.com/poison/mushrooms/"
      },
      {
        "text": "Amanitines (amanite phalloïde ou « calice de la mort ») : responsables d’une insuffisance hépatique aiguë ; les signes peuvent n’apparaître qu’après 6 à 12 heures, ce qui rassure à tort, et la mort peut survenir en un ou deux jours dans les cas graves.",
        "source": "ASPCApro – Mushroom Poisoning in Dogs",
        "url": "https://www.aspcapro.org/resource/mushroom-poisoning-dogs"
      },
      {
        "text": "L’intoxication par l’amanite peut comporter une phase de fausse guérison pendant laquelle le chien semble aller mieux, suivie d’une insuffisance hépatique et d’une atteinte rénale.",
        "source": "AKC – Can Dogs Eat Mushrooms?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/"
      },
      {
        "text": "Les champignons qui donnent des signes dans les 3 heures suivant l’ingestion provoquent en général des troubles spontanément résolutifs, ceux qui donnent des signes après plus de 6 heures sont potentiellement mortels ; un délai court ne garantit pas une issue favorable si une espèce mortelle poussait à côté.",
        "source": "Merck Veterinary Manual – Overview of Mushrooms Toxic to Animals",
        "url": "https://www.merckvetmanual.com/toxicology/poisonous-mushrooms/overview-of-mushrooms-toxic-to-animals"
      },
      {
        "text": "Selon les vétérinaires et les mycologues, l’intoxication par les champignons sauvages est une cause sous-déclarée d’intoxication mortelle chez le chien.",
        "source": "AKC – Can Dogs Eat Mushrooms?",
        "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/"
      }
    ],
    "symptoms": [
      "vomissements",
      "diarrhée",
      "salivation",
      "faiblesse, abattement (léthargie)",
      "démarche titubante (ataxie)",
      "tremblements, convulsions",
      "douleurs abdominales",
      "jaunisse",
      "selles noires et goudronneuses, insuffisance hépatique",
      "perte d’appétit, insuffisance rénale",
      "coma, voire mort"
    ],
    "symptomsSource": {
      "label": "AKC – Can Dogs Eat Mushrooms? ; Pet Poison Helpline – Mushrooms",
      "url": "https://www.akc.org/expert-advice/nutrition/can-dogs-eat-mushrooms/"
    },
    "limit": null,
    "toxicity": {
      "compound": "toxines des champignons sauvages, surtout amatoxines (amanitines) des genres Amanita, Galerina et Lepiota ; aussi orellanine, monométhylhydrazine (gyromitrine), isoxazoles, muscarine, psilocybine, irritants digestifs selon les espèces",
      "mechanism": "Les amatoxines atteignent d’abord le foie, puis le rein (Merck) et sont responsables de l’insuffisance hépatique aiguë associée à ces champignons (ASPCApro). Les autres groupes de toxines visent le rein, le système nerveux central, le système nerveux autonome ou le tube digestif selon l’espèce.",
      "thresholds": [],
      "noSafeDose": null,
      "onset": "Selon la toxine : de 15 à 30 minutes jusqu’à 24 heures environ après l’ingestion (Pet Poison Helpline). Amatoxines : 6 à 24 h, rarement plus (Merck) ; orellanine (Cortinarius) : 3 à 14 jours ; muscarine : 15 min à 2 h ; isoxazoles : 30 min à 2 h ; irritants digestifs : 15 min à 3 h (Merck).",
      "source": "Merck Veterinary Manual – Overview of Mushrooms Toxic to Animals (B. Puschner, Michigan State University, révision avr. 2022)",
      "url": "https://www.merckvetmanual.com/toxicology/poisonous-mushrooms/overview-of-mushrooms-toxic-to-animals"
    },
    "kcal": {
      "value": 26,
      "food": "Champignons crus, en morceaux (1 tasse, 70 g = 18 kcal)",
      "source": "USDA, Nutritive Value of Foods (2002)",
      "url": "https://www.ars.usda.gov/is/np/NutritiveValueofFoods/NutritiveValueofFoods.pdf"
    },
    "updated": "2026-12-28"
  }
]
