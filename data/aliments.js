// Fiches aliments « Mon chien peut-il manger… ? » : données sourcées (lot 1, décembre 2026).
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
  }
]
