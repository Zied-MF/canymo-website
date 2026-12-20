// Fiches races : données sourcées (lot 1, décembre 2026).
// Chaque chiffre a sa source (champ url). Ne pas ajouter de race sans source d’autorité
// pour le poids, l’espérance de vie et la santé : voir README, section « Fiches races ».

export const RACES_UPDATED = '2026-12-20'

export const RACES = [
  {
    "slug": "berger-australien",
    "name": "Berger australien",
    "lower": "berger australien",
    "nameEn": "Australian Shepherd",
    "fci": {
      "group": 1,
      "number": 342,
      "groupLabel": "Chiens de berger et de bouvier (sauf chiens de bouvier suisses)",
      "origin": "États-Unis",
      "url": "https://www.fci.be/Nomenclature/Standards/342g01-fr.pdf"
    },
    "size": "moyen",
    "groups": [
      "berger"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        18,
        29.5
      ],
      "female": [
        18,
        29.5
      ],
      "kind": "standard",
      "source": "tableau des poids de l’American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/breed-weight-chart/",
      "note": "Le standard FCI ne fixe pas de poids. L’American Kennel Club donne une même fourchette de 40 à 65 livres pour les deux sexes, convertie ici en kilos."
    },
    "height": {
      "male": [
        51,
        58
      ],
      "female": [
        46,
        53
      ],
      "source": "Standard FCI n° 342",
      "url": "https://www.fci.be/Nomenclature/Standards/342g01-fr.pdf"
    },
    "lifespan": {
      "label": "plus de 10 ans",
      "measure": "categorie",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/australian-shepherd/",
      "others": []
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/australian-shepherd/"
    },
    "temperament": {
      "text": "Le standard FCI le décrit comme un chien de travail intelligent, doué d’un instinct prononcé pour la conduite et la garde des troupeaux. Loyal et assez endurant pour travailler toute la journée, il est d’humeur égale et rarement querelleur, mais peut se montrer réservé lors d’une première rencontre.",
      "source": "Standard FCI n° 342",
      "url": "https://www.fci.be/Nomenclature/Standards/342g01-fr.pdf"
    },
    "diseases": [
      {
        "name": "Sensibilité aux médicaments (mutation MDR1)",
        "text": "Une délétion du gène ABCB1 (MDR1) provoque une neurotoxicité après l’administration de certains médicaments courants ; le laboratoire de génétique vétérinaire de UC Davis estime la fréquence de MDR1 à 50 % chez le berger australien.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/multidrug-sensitivity-mdr1"
      },
      {
        "name": "Cataracte héréditaire",
        "text": "Le berger australien est concerné par une forme de cataracte héréditaire liée à une mutation du gène HSF4, transmise sur un mode dominant à pénétrance incomplète ; les chiens porteurs de la mutation ont 17 fois plus de risques de développer une cataracte bilatérale.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/hc-australian-shepherd"
      },
      {
        "name": "Épilepsie idiopathique",
        "text": "L’épilepsie idiopathique d’origine génétique ou suspectée génétique est décrite chez le berger australien, avec un âge médian d’apparition des crises de 2,5 ans et une mauvaise réponse au traitement chez 56 % des chiens étudiés ; aucune donnée de prévalence n’est publiée pour la race.",
        "source": "Hülsmeyer et al., 2015, BMC Veterinary Research (IVETF)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4552344"
      },
      {
        "name": "Anomalie de l’œil du colley (AOC)",
        "text": "L’anomalie de l’œil du colley (hypoplasie choroïdienne) est une affection héréditaire du développement des structures internes de l’œil pour laquelle UC Davis propose un test ADN au berger australien ; la source ne donne pas de fréquence pour la race.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/cea"
      }
    ]
  },
  {
    "slug": "golden-retriever",
    "name": "Golden retriever",
    "lower": "golden retriever",
    "nameEn": "Golden Retriever",
    "fci": {
      "group": 8,
      "number": 111,
      "groupLabel": "Chiens rapporteurs de gibier, chiens leveurs de gibier, chiens d’eau",
      "origin": "Grande-Bretagne",
      "url": "https://dev.fci.be/Nomenclature/Standards/111g08-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "chasse"
    ],
    "calcBreed": "Golden Retriever",
    "weight": {
      "male": [
        29.5,
        34
      ],
      "female": [
        25,
        29.5
      ],
      "kind": "standard",
      "source": "standard de l’American Kennel Club",
      "url": "https://images.akc.org/pdf/breeds/standards/GoldenRetriever.pdf",
      "note": "Le standard FCI ne fixe pas de poids : ces valeurs viennent du standard américain (65 à 75 livres pour le mâle, 55 à 65 pour la femelle)."
    },
    "height": {
      "male": [
        56,
        61
      ],
      "female": [
        51,
        56
      ],
      "source": "Standard FCI n° 111",
      "url": "https://dev.fci.be/Nomenclature/Standards/111g08-fr.pdf"
    },
    "lifespan": {
      "value": 12.5,
      "measure": "mediane",
      "source": "O’Neill et al., 2013, The Veterinary Journal",
      "country": "Angleterre",
      "url": "https://rvc-repository.worktribe.com/OutputFile/1409027",
      "others": [
        {
          "value": 11.8,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        },
        {
          "value": 13.1,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/gundog/retriever-golden/"
    },
    "temperament": {
      "text": "Le standard FCI le décrit comme docile, intelligent et naturellement doué pour le travail. C’est un chien doux, amical et sûr de lui.",
      "source": "Standard FCI n° 111",
      "url": "https://dev.fci.be/Nomenclature/Standards/111g08-fr.pdf"
    },
    "diseases": [
      {
        "name": "Hémangiosarcome",
        "text": "Dans la Golden Retriever Lifetime Study, l’hémangiosarcome est le cancer le plus fréquent parmi les cas recensés (120 cas au 31 mai 2021) et son incidence augmente fortement après 6 ans ; 70 % des décès de la cohorte étaient attribués à un cancer.",
        "source": "Labadie et al., 2022, PLoS ONE (Golden Retriever Lifetime Study)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9182714"
      },
      {
        "name": "Lymphome",
        "text": "Le lymphome/leucémie est le deuxième cancer le plus fréquent de la Golden Retriever Lifetime Study (85 cas) et le plus fréquent chez les chiens de moins de 6 ans.",
        "source": "Labadie et al., 2022, PLoS ONE (Golden Retriever Lifetime Study)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9182714"
      },
      {
        "name": "Arthrose",
        "text": "Dans les données de soins vétérinaires de premier recours au Royaume-Uni (VetCompass), la prévalence annuelle de l’arthrose chez le golden retriever est estimée à 7,9 %, soit 3,4 fois la prévalence tous chiens confondus.",
        "source": "Summers et al., 2019, BMC Veterinary Research (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6532203/table/Tab1"
      },
      {
        "name": "Uvéite pigmentaire",
        "text": "L’uvéite pigmentaire du golden retriever est une maladie oculaire propre à la race, avec une prévalence rapportée de 5,5 % dans le Midwest américain et de 5,9 % dans l’Ouest canadien ; elle apparaît en moyenne vers 8 ans.",
        "source": "Townsend et al., 2020, Veterinary Ophthalmology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7540390"
      },
      {
        "name": "Dysplasie du coude",
        "text": "Une étude VetCompass sur les chiens suivis en clinique de premier recours au Royaume-Uni place le golden retriever parmi les races les plus touchées par les maladies du coude, avec une prévalence de 1,47 % (contre 0,56 % tous chiens confondus) et un risque 3,11 fois plus élevé.",
        "source": "VetCompass (RVC), 2020, Canine Medicine and Genetics 7:1",
        "url": "https://link.springer.com/article/10.1186/s40575-020-0080-5"
      }
    ]
  },
  {
    "slug": "berger-allemand",
    "name": "Berger allemand",
    "lower": "berger allemand",
    "nameEn": "German Shepherd Dog",
    "fci": {
      "group": 1,
      "number": 166,
      "groupLabel": "Chiens de berger et de bouvier (sauf chiens de bouvier suisses)",
      "origin": "Allemagne",
      "url": "https://www.fci.be/Nomenclature/Standards/166g01-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "berger",
      "garde"
    ],
    "calcBreed": "Berger Allemand",
    "weight": {
      "male": [
        30,
        40
      ],
      "female": [
        22,
        32
      ],
      "kind": "standard",
      "source": "Standard FCI n° 166",
      "url": "https://www.fci.be/Nomenclature/Standards/166g01-fr.pdf",
      "note": null
    },
    "height": {
      "male": [
        60,
        65
      ],
      "female": [
        55,
        60
      ],
      "source": "Standard FCI n° 166",
      "url": "https://www.fci.be/Nomenclature/Standards/166g01-fr.pdf"
    },
    "lifespan": {
      "value": 10.16,
      "measure": "naissance",
      "source": "Teng et al., 2022, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3",
      "others": [
        {
          "value": 10.3,
          "measure": "mediane",
          "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5532765"
        },
        {
          "value": 11.0,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 9.5,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        }
      ],
      "ci": [
        10.0,
        10.37
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/german-shepherd-dog/"
    },
    "temperament": {
      "text": "Selon le standard FCI, le berger allemand doit être pondéré, bien équilibré, sûr de lui, absolument naturel, attentif et docile, et inoffensif tant qu’il n’est pas excité. Il doit faire preuve de courage, d’endurance et de confiance en lui.",
      "source": "Standard FCI n° 166",
      "url": "https://www.fci.be/Nomenclature/Standards/166g01-fr.pdf"
    },
    "diseases": [
      {
        "name": "Otite externe",
        "text": "L’otite externe est le trouble le plus fréquent chez les bergers allemands suivis en clinique de premier recours au Royaume-Uni, avec une prévalence de 7,89 % sur un an.",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5532765"
      },
      {
        "name": "Arthrose",
        "text": "L’arthrose touche 5,54 % des bergers allemands de l’étude VetCompass, ce qui en fait le deuxième trouble le plus fréquent de la race.",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5532765"
      },
      {
        "name": "Dysplasie de la hanche",
        "text": "La dysplasie de la hanche a été diagnostiquée chez 2,65 % des bergers allemands suivis en clinique de premier recours au Royaume-Uni (44 cas).",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5532765"
      },
      {
        "name": "Dysplasie du coude",
        "text": "Une étude VetCompass sur les chiens suivis en clinique de premier recours au Royaume-Uni place le berger allemand parmi les races les plus touchées par les maladies du coude, avec une prévalence de 1,28 % (contre 0,56 % tous chiens confondus) et un risque 4,13 fois plus élevé.",
        "source": "VetCompass (RVC), 2020, Canine Medicine and Genetics 7:1",
        "url": "https://link.springer.com/article/10.1186/s40575-020-0080-5"
      },
      {
        "name": "Myélopathie dégénérative",
        "text": "La myélopathie dégénérative est une maladie neurologique héréditaire liée à l’allèle SOD1 qui provoque une fonte musculaire et une perte de coordination débutant aux membres postérieurs, généralement à partir de 8 ans ; le berger allemand figure parmi les races où des cas cliniques ont été rapportés.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/degenerative-myelopathy"
      }
    ]
  },
  {
    "slug": "border-collie",
    "name": "Border collie",
    "lower": "border collie",
    "nameEn": "Border Collie",
    "fci": {
      "group": 1,
      "number": 297,
      "groupLabel": "Chiens de berger et de bouvier (sauf chiens de bouvier suisses)",
      "origin": "Grande-Bretagne",
      "url": "https://FCI.BE/Nomenclature/Standards/297g01-fr.pdf"
    },
    "size": "moyen",
    "groups": [
      "berger"
    ],
    "calcBreed": "Border Collie",
    "weight": {
      "male": [
        13.5,
        25
      ],
      "female": [
        13.5,
        25
      ],
      "kind": "standard",
      "source": "tableau des poids de l’American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/breed-weight-chart/",
      "note": "Le standard FCI ne fixe pas de poids. L’American Kennel Club donne une même fourchette de 30 à 55 livres pour les deux sexes, convertie ici en kilos."
    },
    "height": {
      "male": [
        53,
        53
      ],
      "female": null,
      "source": "Standard FCI n° 297",
      "url": "https://FCI.BE/Nomenclature/Standards/297g01-fr.pdf"
    },
    "lifespan": {
      "value": 13.1,
      "measure": "mediane",
      "source": "McMillan et al., 2024, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484",
      "others": [
        {
          "value": 12.1,
          "measure": "naissance",
          "source": "Teng et al., 2022, Scientific Reports",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3"
        },
        {
          "value": 13.5,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 11.9,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/border-collie/"
    },
    "temperament": {
      "text": "Le standard FCI le décrit comme tenace, travailleur et très docile. Il est ardent, vigilant, réceptif et intelligent, sans être craintif ni agressif.",
      "source": "Standard FCI n° 297",
      "url": "https://FCI.BE/Nomenclature/Standards/297g01-fr.pdf"
    },
    "diseases": [
      {
        "name": "Épilepsie idiopathique",
        "text": "Le border collie fait partie des races les plus souvent touchées par l’épilepsie idiopathique dans plusieurs études britanniques ; dans une étude allemande, l’âge médian d’apparition était de 2,4 ans et la réponse au traitement était mauvaise chez 71 % des chiens correctement traités.",
        "source": "Hülsmeyer et al., 2015, BMC Veterinary Research (IVETF)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4552344"
      },
      {
        "name": "Syndrome des neutrophiles piégés (TNS)",
        "text": "Le TNS est une neutropénie héréditaire propre au border collie qui affaiblit le système immunitaire ; transmis sur un mode autosomique récessif, l’allèle défectueux a été observé chez 7 à 8 % des border collies dans le monde.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/tns-border-collie"
      },
      {
        "name": "Anomalie de l’œil du colley (AOC)",
        "text": "L’anomalie de l’œil du colley (hypoplasie choroïdienne) est une affection héréditaire du développement des structures internes de l’œil, pour laquelle UC Davis propose un test ADN au border collie ; la source ne donne pas de fréquence pour la race.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/cea"
      },
      {
        "name": "Arthrose",
        "text": "Dans les données de soins vétérinaires de premier recours au Royaume-Uni (VetCompass), la prévalence annuelle de l’arthrose chez le border collie est estimée à 3,5 %, soit 1,5 fois la prévalence tous chiens confondus.",
        "source": "Summers et al., 2019, BMC Veterinary Research (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6532203/table/Tab1"
      }
    ]
  },
  {
    "slug": "teckel",
    "name": "Teckel",
    "lower": "teckel",
    "nameEn": "Dachshund",
    "fci": {
      "group": 4,
      "number": 148,
      "groupLabel": "Teckels",
      "origin": "Allemagne",
      "url": "https://WWW.FCI.BE/Nomenclature/Standards/148g04-fr.pdf"
    },
    "size": "moyen",
    "groups": [
      "chasse"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        7.5,
        14.5
      ],
      "female": [
        7.5,
        14.5
      ],
      "kind": "standard",
      "source": "standard de l’American Kennel Club",
      "url": "https://images.akc.org/pdf/breeds/standards/Official_Standard_Dachshund.pdf",
      "note": "Poids du teckel standard (16 à 32 livres dans le standard américain). Le teckel nain pèse 11 livres (5 kg) ou moins à 12 mois. Le standard FCI classe les teckels par tour de poitrine, pas par poids."
    },
    "height": null,
    "lifespan": {
      "value": 14.0,
      "measure": "mediane",
      "source": "McMillan et al., 2024, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484",
      "others": [
        {
          "value": 13.5,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 13.9,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ],
      "variety": "teckel nain"
    },
    "exercise": {
      "label": "jusqu’à 1 heure par jour",
      "level": "normale",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/hound/dachshund-wire-haired/"
    },
    "temperament": {
      "text": "Le standard FCI le décrit comme un chien d’un naturel aimable, ni peureux ni agressif, au caractère équilibré. C’est aussi un chien de chasse passionné, persévérant, vif et fin de nez.",
      "source": "Standard FCI n° 148",
      "url": "https://WWW.FCI.BE/Nomenclature/Standards/148g04-fr.pdf"
    },
    "diseases": [
      {
        "name": "Hernie discale (maladie du disque intervertébral)",
        "text": "Dans une enquête menée auprès de propriétaires britanniques de teckels, la prévalence globale de la maladie discale est de 15,7 %, avec 24,4 % chez le teckel standard à poil ras (variété la plus touchée) et 7,1 % chez le standard à poil dur.",
        "source": "Packer et al., 2016, Canine Genetics and Epidemiology (DachsLife 2015)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5097381"
      },
      {
        "name": "Maladie de Lafora",
        "text": "La maladie de Lafora est une épilepsie myoclonique progressive héréditaire, mortelle, connue uniquement chez le teckel nain à poil dur ; parmi 733 chiens testés, 7,0 % étaient homozygotes (à risque) et 31,9 % porteurs.",
        "source": "Canine Genetics and Epidemiology, 2018 (Lafora, teckels nains à poil dur, Royaume-Uni)",
        "url": "https://link.springer.com/doi/10.1186/s40575-018-0058-8"
      },
      {
        "name": "Atrophie progressive de la rétine (cord1)",
        "text": "Chez le teckel nain à poil long, l’insertion dans le gène RPGRIP1 (cord1) est fortement associée à l’atrophie progressive de la rétine : 80 % des cas étudiés étaient homozygotes, mais la mutation ne suffit pas toujours à déclencher la maladie (pénétrance incomplète).",
        "source": "Miyadera et al., 2009, Molecular Vision",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC2779058"
      }
    ]
  },
  {
    "slug": "berger-belge-malinois",
    "name": "Berger belge malinois",
    "lower": "malinois",
    "nameEn": "Belgian Shepherd Dog (Malinois)",
    "fci": {
      "group": 1,
      "number": 15,
      "groupLabel": "Chiens de berger et de bouvier (sauf chiens de bouvier suisses)",
      "origin": "Belgique",
      "url": "https://www.fci.be/Nomenclature/Standards/015g01-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "berger",
      "garde"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        25,
        30
      ],
      "female": [
        20,
        25
      ],
      "kind": "standard",
      "source": "Standard FCI n° 15 (Chien de berger belge)",
      "url": "https://www.fci.be/Nomenclature/Standards/015g01-fr.pdf",
      "note": null
    },
    "height": {
      "male": [
        60,
        66
      ],
      "female": [
        56,
        62
      ],
      "source": "Standard FCI n° 15 (Chien de berger belge)",
      "url": "https://www.fci.be/Nomenclature/Standards/015g01-fr.pdf"
    },
    "lifespan": {
      "label": "plus de 10 ans",
      "measure": "categorie",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/belgian-shepherd-dog-malinois/",
      "others": []
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/belgian-shepherd-dog-malinois/"
    },
    "temperament": {
      "text": "Chien vigilant, actif et plein de vitalité, toujours prêt à l’action, le berger belge allie un instinct inné de gardien de troupeau aux qualités d’un bon chien de garde et défend son maître avec ardeur. Le standard le veut vif et alerte, sûr de lui, sans crainte ni agressivité.",
      "source": "Standard FCI n° 15 (Chien de berger belge)",
      "url": "https://www.fci.be/Nomenclature/Standards/015g01-fr.pdf"
    },
    "diseases": [
      {
        "name": "Dégénérescence spongieuse avec ataxie cérébelleuse de type 1 (SDCA1)",
        "text": "Maladie neurologique héréditaire autosomique récessive décrite chez le malinois, liée à un variant du gène KCNJ10 : les chiots atteints présentent une ataxie cérébelleuse dès 4,5 à 8,5 semaines d’âge et ont été euthanasiés avant 17 semaines.",
        "source": "Mauri et al., 2017, G3: Genes|Genomes|Genetics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5295610"
      },
      {
        "name": "Dégénérescence spongieuse avec ataxie cérébelleuse de type 2 (SDCA2)",
        "text": "Seconde forme héréditaire décrite chez le malinois, causée par une insertion dans le gène ATP1B2 : apparition vers 4 semaines d’âge d’une ataxie, parfois de crises convulsives et d’une cécité centrale, avec évolution rapide.",
        "source": "Mauri et al., 2017, G3: Genes|Genomes|Genetics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5555477"
      },
      {
        "name": "Épilepsie idiopathique",
        "text": "Les auteurs décrivent une prévalence élevée de l’épilepsie idiopathique chez le berger belge, qui constitue un problème de santé important pour la race, et identifient un locus de prédisposition (cohortes surtout composées des variétés groenendael et tervueren).",
        "source": "Seppälä et al., 2012, PLoS ONE",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3311644/"
      },
      {
        "name": "Dysplasie de la hanche",
        "text": "La dysplasie de la hanche fait l’objet d’un dépistage radiographique recommandé dans la race ; dans la base de l’OFA (États-Unis, 1970-2015), le malinois figure toutefois parmi les races à plus faible prévalence, avec 5,2 % de chiens dysplasiques.",
        "source": "Oberbauer, Keller & Famula, 2017, PLoS ONE",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5325577"
      }
    ]
  },
  {
    "slug": "cane-corso",
    "name": "Cane corso",
    "lower": "cane corso",
    "nameEn": "Cane Corso",
    "fci": {
      "group": 2,
      "number": 343,
      "groupLabel": "Chiens de type Pinscher et Schnauzer, Molossoïdes, chiens de montagne et de bouvier suisses",
      "origin": "Italie",
      "url": "https://www.fci.be/Nomenclature/Standards/343g02-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "garde"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        45,
        50
      ],
      "female": [
        40,
        45
      ],
      "kind": "standard",
      "source": "Standard FCI n° 343",
      "url": "https://www.fci.be/Nomenclature/Standards/343g02-fr.pdf",
      "note": null
    },
    "height": {
      "male": [
        64,
        68
      ],
      "female": [
        60,
        64
      ],
      "source": "Standard FCI n° 343",
      "url": "https://www.fci.be/Nomenclature/Standards/343g02-fr.pdf"
    },
    "lifespan": {
      "value": 8.1,
      "measure": "mediane",
      "source": "McMillan et al., 2024, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484",
      "others": []
    },
    "exercise": null,
    "temperament": {
      "text": "Le cane corso est un chien de garde polyvalent, employé pour protéger la propriété, la famille et le bétail. Le standard souligne son agilité et sa vivacité de réaction ; il servait autrefois aussi à la conduite du troupeau et à la chasse au gros gibier.",
      "source": "Standard FCI n° 343",
      "url": "https://www.fci.be/Nomenclature/Standards/343g02-fr.pdf"
    },
    "diseases": [
      {
        "name": "Dysplasie de la hanche",
        "text": "Dans une étude portant sur 14 ans de radiographies de dépistage officiel en France (31 races), le cane corso présentait la prévalence de dysplasie de la hanche la plus élevée, 59,7 %.",
        "source": "Vet Comp Orthop Traumatol, 2008 (dépistage officiel, France)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/18288340/"
      },
      {
        "name": "Ectropion et autres affections oculaires héréditaires",
        "text": "Dans une étude italienne sur trois grandes races, 57,7 % des cane corsos examinés présentaient au moins une affection oculaire présumée héréditaire ; l’ectropion était la plus fréquente chez la race (36,6 % des affections relevées).",
        "source": "Guandalini et al., 2017, Veterinary Ophthalmology",
        "url": "https://bvbvf1.bib-bvb.de/vufind/PrimoRecord/cdi_proquest_miscellaneous_1841803040"
      },
      {
        "name": "Prolapsus de la glande nictitante (« œil de cerise »)",
        "text": "Dans les données VetCompass (Royaume-Uni), le cane corso présentait une prévalence annuelle de 3,35 % et un risque environ 14,7 fois plus élevé que les chiens croisés (odds ratio ajusté 14,66).",
        "source": "O’Neill et al., 2022, PLoS ONE (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8791520"
      }
    ]
  },
  {
    "slug": "cavalier-king-charles",
    "name": "Cavalier King Charles",
    "lower": "cavalier King Charles",
    "nameEn": "Cavalier King Charles Spaniel",
    "fci": {
      "group": 9,
      "number": 136,
      "groupLabel": "Chiens d’agrément et de compagnie",
      "origin": "Grande-Bretagne",
      "url": "https://www.fci.be/Nomenclature/Standards/136g09-fr.pdf"
    },
    "size": "petit",
    "groups": [
      "compagnie"
    ],
    "calcBreed": "Cavalier King Charles",
    "weight": {
      "male": [
        5.4,
        8
      ],
      "female": [
        5.4,
        8
      ],
      "kind": "standard",
      "source": "Standard FCI n° 136",
      "url": "https://www.fci.be/Nomenclature/Standards/136g09-fr.pdf",
      "note": "Le standard FCI donne une seule fourchette, pour les mâles comme pour les femelles."
    },
    "height": null,
    "lifespan": {
      "value": 10.45,
      "measure": "naissance",
      "source": "Teng et al., 2022, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3",
      "others": [
        {
          "value": 9.9,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 9.8,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        },
        {
          "value": 13.1,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ],
      "ci": [
        10.26,
        10.62
      ]
    },
    "exercise": {
      "label": "jusqu’à 1 heure par jour",
      "level": "normale",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/toy/cavalier-king-charles-spaniel/"
    },
    "temperament": {
      "text": "Le cavalier King Charles est un chien actif et gracieux, plein d’entrain et affectueux, sans peur particulière. Le standard le décrit gai et amical, non agressif et sans tendance à la timidité.",
      "source": "Standard FCI n° 136",
      "url": "https://www.fci.be/Nomenclature/Standards/136g09-fr.pdf"
    },
    "diseases": [
      {
        "name": "Maladie valvulaire mitrale dégénérative",
        "text": "Dans une étude VetCompass portant sur des cliniques vétérinaires de premier recours en Angleterre, le cavalier King Charles avait environ 47 fois plus de risque d’un diagnostic de maladie valvulaire mitrale dégénérative que les chiens croisés (odds ratio 47,37) et représentait 32,4 % des cas diagnostiqués.",
        "source": "Mattin et al., 2015, Journal of Veterinary Internal Medicine (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4895395"
      },
      {
        "name": "Syringomyélie (malformation de type Chiari)",
        "text": "La syringomyélie a une prévalence globale rapportée de 39 à 46 % chez le cavalier King Charles ; aux Pays-Bas et au Danemark, le dépistage par IRM a fait passer la prévalence moyenne de 38 % (chiens nés en 2010-2014) à 27 % (nés en 2015-2019).",
        "source": "Limpens et al., 2024, Frontiers in Veterinary Science",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10859423/"
      },
      {
        "name": "Otite externe",
        "text": "L’otite externe était le quatrième trouble le plus fréquent chez les cavaliers suivis en clinique de premier recours en Angleterre, touchant 9,2 % des chiens étudiés.",
        "source": "Summers et al., 2015, Canine Genetics and Epidemiology (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4579365"
      },
      {
        "name": "Maladie dentaire",
        "text": "La maladie dentaire a été enregistrée chez 9,5 % des cavaliers de l’étude VetCompass menée en Angleterre, ce qui en fait l’un des troubles les plus fréquents de la race.",
        "source": "Summers et al., 2015, Canine Genetics and Epidemiology (VetCompass)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4579365"
      }
    ]
  },
  {
    "slug": "bouvier-bernois",
    "name": "Bouvier bernois",
    "lower": "bouvier bernois",
    "nameEn": "Bernese Mountain Dog",
    "fci": {
      "group": 2,
      "number": 45,
      "groupLabel": "Chiens de type Pinscher et Schnauzer, Molossoïdes, chiens de montagne et de bouvier suisses",
      "origin": "Suisse",
      "url": "https://fci.be/Nomenclature/Standards/045g02-fr.pdf"
    },
    "size": "grand",
    "groups": [],
    "calcBreed": null,
    "weight": {
      "male": [
        32,
        52
      ],
      "female": [
        32,
        52
      ],
      "kind": "standard",
      "source": "tableau des poids de l’American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/breed-weight-chart/",
      "note": "Le standard FCI ne fixe pas de poids. L’American Kennel Club donne une même fourchette de 70 à 115 livres pour les deux sexes, convertie ici en kilos."
    },
    "height": {
      "male": [
        64,
        70
      ],
      "female": [
        58,
        66
      ],
      "source": "Standard FCI n° 45",
      "url": "https://fci.be/Nomenclature/Standards/045g02-fr.pdf"
    },
    "lifespan": {
      "value": 8.4,
      "measure": "mediane",
      "source": "Klopfenstein et al., 2016, BMC Veterinary Research",
      "country": "Suisse",
      "url": "https://bmcvetres.biomedcentral.com/articles/10.1186/s12917-016-0782-9/tables/1",
      "others": [
        {
          "value": 8.0,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        }
      ]
    },
    "exercise": {
      "label": "jusqu’à 1 heure par jour",
      "level": "normale",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/bernese-mountain-dog/"
    },
    "temperament": {
      "text": "Le bouvier bernois est un chien bien équilibré, attentif et vigilant, sans peur dans les situations de la vie courante. Affectueux et fidèle envers sa famille, il se montre sûr de lui et pacifique avec les étrangers, de tempérament moyen et docile.",
      "source": "Standard FCI n° 45",
      "url": "https://fci.be/Nomenclature/Standards/045g02-fr.pdf"
    },
    "diseases": [
      {
        "name": "Sarcome histiocytaire",
        "text": "Le bouvier bernois est particulièrement touché par le sarcome histiocytaire, un cancer agressif ; une étude antérieure citée par les auteurs attribuait 15,3 % des décès de la race à cette tumeur, et l’âge moyen au diagnostic était de 6,6 ans dans cette étude (365 cas).",
        "source": "Erich, Dobson & Teske, 2022, Veterinary Sciences",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9504151"
      },
      {
        "name": "Dysplasie du coude",
        "text": "Dans la base de l’Orthopedic Foundation for Animals (États-Unis, 1970-2015), le bouvier bernois figure parmi les 15 races les plus touchées par la dysplasie du coude, avec 26,0 % de chiens dysplasiques.",
        "source": "Oberbauer, Keller & Famula, 2017, PLoS ONE",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5325577"
      },
      {
        "name": "Dysplasie de la hanche",
        "text": "En Suisse, 15,7 % des bouviers bernois radiographiés entre 1995 et 2016 avaient des hanches dysplasiques, la prévalence passant de 21,2 % (1995-1999) à 12,5 % (2010-2016).",
        "source": "Ohlerth et al., 2019, Frontiers in Veterinary Science",
        "url": "https://boris.unibe.ch/139709/1/Ohlerth.pdf"
      },
      {
        "name": "Myélopathie dégénérative",
        "text": "Le bouvier bernois fait partie des races cliniquement atteintes de myélopathie dégénérative, une maladie neurologique héréditaire entraînant une perte progressive de coordination et une fonte musculaire, généralement à partir des membres postérieurs et vers 8 ans ou plus.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.vetmed.ucdavis.edu/test/degenerative-myelopathy"
      }
    ]
  },
  {
    "slug": "dogue-allemand",
    "name": "Dogue allemand",
    "lower": "dogue allemand",
    "nameEn": "Great Dane",
    "fci": {
      "group": 2,
      "number": 235,
      "groupLabel": "Chiens de type Pinscher et Schnauzer, Molossoïdes, chiens de montagne et de bouvier suisses",
      "origin": "Allemagne",
      "url": "https://www.fci.be/Nomenclature/Standards/235g02-fr.pdf"
    },
    "size": "geant",
    "groups": [],
    "calcBreed": null,
    "weight": {
      "male": [
        54,
        null
      ],
      "female": [
        46,
        null
      ],
      "kind": "minimum",
      "source": "standard du Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/breed-standards/working/great-dane/",
      "note": "Le standard britannique fixe seulement un poids minimal ; le standard FCI ne fixe pas de poids."
    },
    "height": {
      "male": [
        80,
        90
      ],
      "female": [
        72,
        84
      ],
      "source": "Standard FCI n° 235",
      "url": "https://www.fci.be/Nomenclature/Standards/235g02-fr.pdf"
    },
    "lifespan": {
      "value": 6.0,
      "measure": "mediane",
      "source": "O’Neill et al., 2013, The Veterinary Journal",
      "country": "Angleterre",
      "url": "https://rvc-repository.worktribe.com/OutputFile/1409027",
      "others": [
        {
          "value": 7.0,
          "measure": "moyenne",
          "source": "Fiala Šebková et al., 2020, Scientia Agriculturae Bohemica",
          "country": "République tchèque",
          "url": "https://sab.czu.cz/dl/85311?lang=en"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/great-dane/"
    },
    "temperament": {
      "text": "Le dogue allemand est affectueux et très attaché à ses maîtres, parfois réservé envers les inconnus. Le standard le veut compagnon de famille sûr de lui et sans peur, facile à éduquer et docile, avec un seuil de réaction élevé et sans agressivité.",
      "source": "Standard FCI n° 235",
      "url": "https://www.fci.be/Nomenclature/Standards/235g02-fr.pdf"
    },
    "diseases": [
      {
        "name": "Dilatation-torsion de l’estomac",
        "text": "Parmi les chiens vus en clinique d’urgence au Royaume-Uni, le dogue allemand présentait la prévalence la plus élevée de dilatation-torsion de l’estomac (14,0 %) et le risque le plus élevé par rapport aux chiens croisés (odds ratio ajusté 114,3).",
        "source": "O’Neill et al., 2017, Journal of Small Animal Practice (VetCompass)",
        "url": "https://rvc-repository.worktribe.com/OutputFile/1390765"
      },
      {
        "name": "Ostéosarcome",
        "text": "Dans une étude cas-témoins VetCompass au Royaume-Uni, le dogue allemand avait environ 10 fois plus de risque d’ostéosarcome (cancer des os) que les chiens croisés (odds ratio 10,03).",
        "source": "Edmunds et al., 2021, Canine Medicine and Genetics",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7944903"
      },
      {
        "name": "Cardiomyopathie dilatée",
        "text": "Une étude rétrospective de 17 dogues allemands atteints de cardiomyopathie dilatée décrit une maladie d’allure familiale (dilatation ventriculaire, insuffisance cardiaque congestive, fibrillation atriale), dont l’analyse des pedigrees suggère une transmission récessive liée à l’X.",
        "source": "J Am Vet Med Assoc, 2001 (17 cas, 1990-2000)",
        "url": "https://pubmed.ncbi.nlm.nih.gov/11280406/"
      },
      {
        "name": "Spondylomyélopathie cervicale (syndrome de Wobbler)",
        "text": "Le dogue allemand fait partie, avec le dobermann, des races où la spondylomyélopathie cervicale est particulièrement fréquente, les races géantes étant surtout touchées par la forme d’origine osseuse ; l’âge médian d’apparition des signes était de 1,7 an chez les 15 dogues atteints de l’étude.",
        "source": "Martin-Vaquero & da Costa, 2014, The Veterinary Journal",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4492279"
      },
      {
        "name": "Myopathie héréditaire du dogue allemand (IMGD)",
        "text": "Le Royal Kennel Club recommande (Best Practice) un test ADN pour la myopathie héréditaire du dogue allemand avant la reproduction, en plus des dépistages de la dysplasie de la hanche, du coude et des yeux.",
        "source": "The Royal Kennel Club (UK)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/great-dane/"
      }
    ]
  },
  {
    "slug": "beagle",
    "name": "Beagle",
    "lower": "beagle",
    "nameEn": "Beagle",
    "fci": {
      "group": 6,
      "number": 161,
      "groupLabel": "Chiens courants, chiens de recherche au sang et races apparentées",
      "origin": "Grande-Bretagne",
      "url": "https://www.fci.be/Nomenclature/Standards/161g06-fr.pdf"
    },
    "size": "moyen",
    "groups": [
      "chasse"
    ],
    "calcBreed": "Beagle",
    "weight": {
      "male": [
        19.7,
        19.7
      ],
      "female": [
        16.6,
        16.6
      ],
      "kind": "observe",
      "source": "étude VetCompass, O’Neill et al., 2025",
      "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9",
      "note": "Aucun standard (FCI, AKC, SCC) ne fixe de poids pour le beagle. Ces valeurs sont le poids médian relevé chez les beagles de plus de 18 mois suivis en clinique vétérinaire au Royaume-Uni (étude VetCompass), une population où 24 % des chiens sont obèses : ton vétérinaire reste la référence pour le poids idéal de ton chien.",
      "iqr": {
        "male": [
          17.3,
          22.4
        ],
        "female": [
          14.5,
          19.0
        ]
      }
    },
    "height": {
      "male": [
        33,
        40
      ],
      "female": [
        33,
        40
      ],
      "source": "Standard FCI n° 161",
      "url": "https://www.fci.be/Nomenclature/Standards/161g06-fr.pdf"
    },
    "lifespan": {
      "value": 9.85,
      "measure": "naissance",
      "source": "Teng et al., 2022, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3",
      "others": [
        {
          "value": 14.8,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ],
      "ci": [
        9.17,
        10.24
      ]
    },
    "exercise": {
      "label": "jusqu’à 1 heure par jour",
      "level": "normale",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/hound/beagle/"
    },
    "temperament": {
      "text": "Chien courant gai, sélectionné pour chasser le lièvre en suivant une voie, le beagle est hardi, très actif, énergique et déterminé. Le standard le décrit comme vif, intelligent et d’un tempérament égal, aimable et éveillé, sans agressivité ni timidité.",
      "source": "Standard FCI n° 161",
      "url": "https://www.fci.be/Nomenclature/Standards/161g06-fr.pdf"
    },
    "diseases": [
      {
        "name": "Obésité",
        "text": "L’obésité est le trouble le plus fréquemment diagnostiqué chez les beagles suivis en médecine vétérinaire générale au Royaume-Uni (programme VetCompass), avec une prévalence sur un an de 24,27 %.",
        "source": "O’Neill et al., 2025, Companion Animal Health and Genetics",
        "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9"
      },
      {
        "name": "Maladie parodontale",
        "text": "La maladie parodontale touche 17,78 % des beagles de l’étude VetCompass sur un an, un chiffre supérieur à celui relevé chez l’ensemble des chiens britanniques dans des études antérieures (12,52 %).",
        "source": "O’Neill et al., 2025, Companion Animal Health and Genetics",
        "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9"
      },
      {
        "name": "Otite externe",
        "text": "L’otite externe figure parmi les cinq troubles les plus fréquents du beagle, avec une prévalence sur un an de 11,18 % dans l’étude VetCompass.",
        "source": "O’Neill et al., 2025, Companion Animal Health and Genetics",
        "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9"
      },
      {
        "name": "Engorgement des sacs anaux",
        "text": "L’engorgement (impaction) des sacs anaux concerne 10,59 % des beagles suivis sur un an dans l’étude VetCompass.",
        "source": "O’Neill et al., 2025, Companion Animal Health and Genetics",
        "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9"
      },
      {
        "name": "Lipome",
        "text": "Le lipome (tumeur graisseuse bénigne) est le sixième trouble le plus diagnostiqué chez le beagle, avec une prévalence de 5,50 % ; l’étude rappelle qu’un travail antérieur attribuait au beagle un risque 2,03 fois plus élevé que les chiens croisés.",
        "source": "O’Neill et al., 2025, Companion Animal Health and Genetics",
        "url": "https://link.springer.com/article/10.1186/s40575-024-00140-9"
      }
    ]
  },
  {
    "slug": "labrador",
    "name": "Labrador",
    "lower": "labrador",
    "nameEn": "Labrador Retriever",
    "fci": {
      "group": 8,
      "number": 122,
      "groupLabel": "Chiens rapporteurs de gibier, chiens leveurs de gibier, chiens d’eau",
      "origin": "Grande-Bretagne",
      "url": "https://dev.fci.be/Nomenclature/Standards/122g08-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "chasse"
    ],
    "calcBreed": "Labrador Retriever",
    "weight": {
      "male": [
        29.5,
        36.5
      ],
      "female": [
        25,
        32
      ],
      "kind": "standard",
      "source": "standard de l’American Kennel Club",
      "url": "https://images.akc.org/pdf/breeds/standards/LabradorRetriever.pdf",
      "note": "Le standard FCI ne fixe pas de poids : ces valeurs viennent du standard américain, pour un chien en condition de travail (65 à 80 livres pour le mâle, 55 à 70 pour la femelle)."
    },
    "height": {
      "male": [
        56,
        57
      ],
      "female": [
        54,
        56
      ],
      "source": "Standard FCI n° 122",
      "url": "https://dev.fci.be/Nomenclature/Standards/122g08-fr.pdf"
    },
    "lifespan": {
      "value": 13.1,
      "measure": "mediane",
      "source": "McMillan et al., 2024, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484",
      "others": [
        {
          "value": 11.8,
          "measure": "naissance",
          "source": "Teng et al., 2022, Scientific Reports",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3"
        },
        {
          "value": 12.0,
          "measure": "mediane",
          "source": "McGreevy et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://link.springer.com/10.1186/s40575-018-0064-x"
        },
        {
          "value": 12.5,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 11.5,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        },
        {
          "value": 14.1,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/gundog/retriever-labrador/"
    },
    "temperament": {
      "text": "Le labrador est un chien de bon caractère, très agile, doté d’un excellent nez, d’une dent douce et d’une passion pour l’eau ; c’est un compagnon fidèle capable de s’adapter partout. Intelligent, ardent et docile, il ne demande qu’à faire plaisir, avec un naturel amical, sans agressivité ni crainte excessive.",
      "source": "Standard FCI n° 122",
      "url": "https://dev.fci.be/Nomenclature/Standards/122g08-fr.pdf"
    },
    "diseases": [
      {
        "name": "Otite externe",
        "text": "L’otite externe est le trouble le plus fréquemment diagnostiqué chez les labradors suivis en médecine vétérinaire générale au Royaume-Uni (VetCompass), avec une prévalence de 10,4 %.",
        "source": "McGreevy, … O’Neill et al., 2018, Canine Genetics and Epidemiology",
        "url": "https://link.springer.com/10.1186/s40575-018-0064-x"
      },
      {
        "name": "Surpoids et obésité",
        "text": "Le surpoids et l’obésité sont le deuxième trouble le plus fréquent chez le labrador dans l’étude VetCompass, avec une prévalence de 8,8 %.",
        "source": "McGreevy, … O’Neill et al., 2018, Canine Genetics and Epidemiology",
        "url": "https://link.springer.com/10.1186/s40575-018-0064-x"
      },
      {
        "name": "Prédisposition génétique à l’obésité (mutation du gène POMC)",
        "text": "Une délétion du gène POMC, identifiée par l’université de Cambridge, est associée chez le labrador à un poids et une adiposité plus élevés et à une plus grande motivation pour la nourriture ; sa fréquence allélique était de 12 % dans l’étude et atteignait 45 % chez les labradors reproducteurs destinés à devenir chiens d’assistance.",
        "source": "Raffan et al., 2016, Cell Metabolism (université de Cambridge)",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4873617"
      },
      {
        "name": "Arthrose (maladie articulaire dégénérative)",
        "text": "La maladie articulaire dégénérative est le troisième trouble le plus fréquent chez le labrador dans l’étude VetCompass, avec une prévalence de 5,5 %.",
        "source": "McGreevy, … O’Neill et al., 2018, Canine Genetics and Epidemiology",
        "url": "https://link.springer.com/10.1186/s40575-018-0064-x"
      },
      {
        "name": "Dysplasie de la hanche et du coude",
        "text": "Le Royal Kennel Club inscrit le dépistage de la dysplasie de la hanche et du coude (programmes BVA/RKC) parmi les examens minimaux recommandés avant toute reproduction de labradors.",
        "source": "The Royal Kennel Club, tests de santé recommandés (Retriever Labrador)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/gundog/retriever-labrador/"
      }
    ]
  },
  {
    "slug": "beauceron",
    "name": "Beauceron",
    "lower": "beauceron",
    "nameEn": "Beauceron",
    "fci": {
      "group": 1,
      "number": 44,
      "groupLabel": "Chiens de berger et de bouvier (sauf chiens de bouvier suisses)",
      "origin": "France",
      "url": "https://www.fci.be/Nomenclature/Standards/044g01-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "berger",
      "garde"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        32,
        50
      ],
      "female": [
        32,
        50
      ],
      "kind": "standard",
      "source": "tableau des poids de l’American Kennel Club",
      "url": "https://www.akc.org/expert-advice/nutrition/breed-weight-chart/",
      "note": "Le standard FCI ne fixe pas de poids. L’American Kennel Club donne une même fourchette de 70 à 110 livres pour les deux sexes, convertie ici en kilos."
    },
    "height": {
      "male": [
        65,
        70
      ],
      "female": [
        61,
        68
      ],
      "source": "Standard FCI n° 44",
      "url": "https://www.fci.be/Nomenclature/Standards/044g01-fr.pdf"
    },
    "lifespan": {
      "label": "plus de 10 ans",
      "measure": "categorie",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/beauceron/",
      "others": []
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/beauceron/"
    },
    "temperament": {
      "text": "Le beauceron est un chien d’un abord franc et sans peur, dont l’expression n’est jamais méchante, peureuse ou inquiète. Le standard exige un caractère sage et hardi.",
      "source": "Standard FCI n° 44",
      "url": "https://www.fci.be/Nomenclature/Standards/044g01-fr.pdf"
    },
    "diseases": [
      {
        "name": "Dysplasie de la hanche",
        "text": "Le Royal Kennel Club recommande le dépistage de la dysplasie de la hanche (programme BVA/KC) avant la reproduction des beaucerons, seul test de santé qu’il mentionne pour la race ; l’American beauceron Club exige aussi un certificat OFA pour les reproducteurs.",
        "source": "The Royal Kennel Club, tests de santé recommandés (Beauceron)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/beauceron/"
      },
      {
        "name": "Cardiomyopathie dilatée",
        "text": "L’American beauceron Club cite les maladies cardiaques, dont la cardiomyopathie dilatée, parmi les problèmes de santé de la race et recommande une auscultation et une échocardiographie tous les deux ans chez les reproducteurs.",
        "source": "American Beauceron Club, déclaration de santé publiée par l’AKC",
        "url": "https://cdn.akc.org/Marketplace/Health-Statement/Beauceron.pdf"
      },
      {
        "name": "Dilatation-torsion de l’estomac",
        "text": "La dilatation-torsion de l’estomac fait partie des problèmes de santé de la race listés par l’American beauceron Club.",
        "source": "American Beauceron Club, déclaration de santé publiée par l’AKC",
        "url": "https://cdn.akc.org/Marketplace/Health-Statement/Beauceron.pdf"
      },
      {
        "name": "Hypothyroïdie",
        "text": "L’American beauceron Club cite l’hypothyroïdie parmi les problèmes de santé de la race et encourage le dépistage thyroïdien, sans le rendre obligatoire.",
        "source": "American Beauceron Club, déclaration de santé publiée par l’AKC",
        "url": "https://cdn.akc.org/Marketplace/Health-Statement/Beauceron.pdf"
      }
    ]
  },
  {
    "slug": "dobermann",
    "name": "Dobermann",
    "lower": "dobermann",
    "nameEn": "Dobermann",
    "fci": {
      "group": 2,
      "number": 143,
      "groupLabel": "Pinscher et Schnauzer, Molossoïdes et chiens de montagne et de bouviers suisses",
      "origin": "Allemagne",
      "url": "https://www.fci.be/Nomenclature/Standards/143g02-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "garde"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        40,
        45
      ],
      "female": [
        32,
        35
      ],
      "kind": "standard",
      "source": "Standard FCI n° 143",
      "url": "https://www.fci.be/Nomenclature/Standards/143g02-fr.pdf",
      "note": null
    },
    "height": {
      "male": [
        68,
        72
      ],
      "female": [
        63,
        68
      ],
      "source": "Standard FCI n° 143",
      "url": "https://www.fci.be/Nomenclature/Standards/143g02-fr.pdf"
    },
    "lifespan": {
      "value": 9.2,
      "measure": "mediane",
      "source": "O’Neill et al., 2013, The Veterinary Journal",
      "country": "Angleterre",
      "url": "https://rvc-repository.worktribe.com/OutputFile/1409027",
      "others": [
        {
          "value": 7.7,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/dobermann/"
    },
    "temperament": {
      "text": "Fondamentalement aimable et pacifique, le dobermann est très attaché à sa famille et gentil avec les enfants ; son tempérament et son mordant sont d’intensité moyenne. Facile à éduquer et plein de zèle au travail, il est courageux, sûr de lui et attentif à son environnement.",
      "source": "Standard FCI n° 143",
      "url": "https://www.fci.be/Nomenclature/Standards/143g02-fr.pdf"
    },
    "diseases": [
      {
        "name": "Cardiomyopathie dilatée",
        "text": "Dans une étude allemande sur des dobermanns, la prévalence cumulée de la cardiomyopathie dilatée atteignait 58,2 % ; elle augmente avec l’âge, de 3,3 % entre 1 et 2 ans à 44,1 % à partir de 8 ans.",
        "source": "Wess et al., 2010, Journal of Veterinary Internal Medicine",
        "url": "https://www.tierkardiologie.lmu.de/downloads/studien/Prevalence%20of%20Dilated%20Cardiomyopathy%20in%20Doberman%20Pinschers%20in%20Various%20Age%20Groups%20JVIM%202010.pdf"
      },
      {
        "name": "Syndrome de Wobbler (spondylomyélopathie cervicale)",
        "text": "Le dobermann est, avec le Dogue allemand, la race la plus touchée par le syndrome de Wobbler, une compression de la moelle épinière au niveau du cou ; l’école vétérinaire de l’université d’État de l’Ohio l’estime présent chez 5,5 % des dobermanns, en général à l’âge moyen ou plus tard (6 ans en moyenne).",
        "source": "The Ohio State University, College of Veterinary Medicine",
        "url": "https://vet.osu.edu/wobbler-syndrome"
      },
      {
        "name": "Maladie de von Willebrand de type 1",
        "text": "Le Royal Kennel Club inscrit le test ADN de la maladie de von Willebrand de type 1 (trouble héréditaire de la coagulation) parmi les examens minimaux recommandés avant toute reproduction de dobermanns.",
        "source": "The Royal Kennel Club, tests de santé recommandés (Dobermann)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/dobermann/"
      },
      {
        "name": "Dysplasie de la hanche",
        "text": "Le Royal Kennel Club recommande, au titre des bonnes pratiques, le dépistage de la dysplasie de la hanche (programme BVA/KC) chez les dobermanns destinés à la reproduction.",
        "source": "The Royal Kennel Club, tests de santé recommandés (Dobermann)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/dobermann/"
      }
    ]
  },
  {
    "slug": "shiba-inu",
    "name": "Shiba inu",
    "lower": "shiba inu",
    "nameEn": "Shiba Inu",
    "fci": {
      "group": 5,
      "number": 257,
      "groupLabel": "Chiens de type Spitz et de type primitif",
      "origin": "Japon",
      "url": "https://fci.be/Nomenclature/Standards/257g05-fr.pdf"
    },
    "size": "petit",
    "groups": [
      "nordique"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        10.5,
        10.5
      ],
      "female": [
        7.5,
        7.5
      ],
      "kind": "moyen",
      "source": "standard de l’American Kennel Club",
      "url": "https://images.akc.org/pdf/breeds/standards/ShibaInu.pdf",
      "note": "Le standard américain donne un poids moyen de 23 livres pour le mâle et 17 livres pour la femelle ; le standard FCI ne fixe pas de poids."
    },
    "height": {
      "male": [
        38,
        41
      ],
      "female": [
        35,
        38
      ],
      "source": "Standard FCI n° 257",
      "url": "https://fci.be/Nomenclature/Standards/257g05-fr.pdf"
    },
    "lifespan": {
      "value": 14.6,
      "measure": "mediane",
      "source": "McMillan et al., 2024, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10834484",
      "others": [
        {
          "value": 15.5,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ]
    },
    "exercise": {
      "label": "jusqu’à 1 heure par jour",
      "level": "normale",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/utility/japanese-shiba-inu/"
    },
    "temperament": {
      "text": "Le standard FCI décrit le shiba comme un chien fidèle, très attentif et très éveillé. Il ne détaille pas davantage son caractère.",
      "source": "Standard FCI n° 257",
      "url": "https://fci.be/Nomenclature/Standards/257g05-fr.pdf"
    },
    "diseases": [
      {
        "name": "Glaucome primaire",
        "text": "Dans une étude rétrospective japonaise portant sur 1 244 chiens, le shiba était la race la plus représentée parmi les chiens atteints de glaucome (42 chiens, soit 33 % des cas), tous atteints d’un glaucome primaire associé à une dysplasie de l’angle irido-cornéen ; les auteurs évoquent une prédisposition héréditaire.",
        "source": "Kato et al., 2006, Journal of Veterinary Medical Science",
        "url": "https://www.jstage.jst.go.jp/article/jvms/68/8/68_8_853/_article"
      },
      {
        "name": "Dermatite atopique",
        "text": "Le shiba est décrit comme une race prédisposée à la dermatite atopique canine, très sensible à cette maladie au Japon selon les auteurs, qui s’appuient sur le nombre élevé de cas dans les études publiées dans cette région.",
        "source": "Thomsen et al., 2023, Microbiome",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10590023/"
      },
      {
        "name": "Gangliosidose GM1",
        "text": "La gangliosidose GM1 est une maladie héréditaire récessive, progressive et mortelle, due à l’accumulation d’une molécule grasse ; elle provoque perte de vision, tremblements de la tête, troubles de la marche et amaigrissement avant 6 mois, et entraîne la mort vers 18 mois. Un test ADN permet de dépister les porteurs.",
        "source": "UC Davis Veterinary Genetics Laboratory",
        "url": "https://vgl.ucdavis.edu/test/gm1-shiba-inu"
      },
      {
        "name": "Dysplasie de la hanche",
        "text": "Le Royal Kennel Club recommande, au titre des bonnes pratiques, le dépistage de la dysplasie de la hanche (programme BVA/KC) chez les shibas destinés à la reproduction.",
        "source": "The Royal Kennel Club, tests de santé recommandés (Japanese Shiba Inu)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/utility/japanese-shiba-inu/"
      }
    ]
  },
  {
    "slug": "rottweiler",
    "name": "Rottweiler",
    "lower": "rottweiler",
    "nameEn": "Rottweiler",
    "fci": {
      "group": 2,
      "number": 147,
      "groupLabel": "Chiens de type Pinscher et Schnauzer, Molossoïdes, chiens de montagne et de bouvier suisses",
      "origin": "Allemagne",
      "url": "https://fci.be/Nomenclature/Standards/147g02-fr.pdf"
    },
    "size": "grand",
    "groups": [
      "garde"
    ],
    "calcBreed": "Rottweiler",
    "weight": {
      "male": [
        50,
        50
      ],
      "female": [
        42,
        42
      ],
      "kind": "moyen",
      "source": "Standard FCI n° 147",
      "url": "https://fci.be/Nomenclature/Standards/147g02-fr.pdf",
      "note": "Le standard FCI donne 50 kg pour le mâle et environ 42 kg pour la femelle."
    },
    "height": {
      "male": [
        61,
        68
      ],
      "female": [
        56,
        63
      ],
      "source": "Standard FCI n° 147",
      "url": "https://fci.be/Nomenclature/Standards/147g02-fr.pdf"
    },
    "lifespan": {
      "value": 9.0,
      "measure": "mediane",
      "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
      "country": "Royaume-Uni",
      "url": "https://link.springer.com/10.1186/s40575-017-0051-7",
      "others": [
        {
          "value": 8.0,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 8.4,
          "measure": "mediane",
          "source": "Lewis et al., 2018, Canine Genetics and Epidemiology",
          "country": "Royaume-Uni",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6191922/table/Tab1"
        }
      ]
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/rottweiler/"
    },
    "temperament": {
      "text": "Le standard FCI décrit le rottweiler comme un chien d’humeur aimable et paisible, très attaché, obéissant, docile et qui travaille avec plaisir. Sûr de lui, d’un parfait équilibre nerveux et difficile à impressionner, il reste attentif à son environnement.",
      "source": "Standard FCI n° 147",
      "url": "https://fci.be/Nomenclature/Standards/147g02-fr.pdf"
    },
    "diseases": [
      {
        "name": "Cancers (dont ostéosarcome)",
        "text": "Les tumeurs sont la première cause de décès enregistrée chez les rottweilers suivis en clinique vétérinaire au Royaume-Uni (33,0 % des décès de cause connue) ; l’ostéosarcome des membres touchait 1,14 % des chiens de l’échantillon et les auteurs recommandent d’y penser face à une boiterie chez un rottweiler âgé.",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698930"
      },
      {
        "name": "Rupture du ligament croisé crânial",
        "text": "La maladie du ligament croisé fait partie des prédispositions connues du rottweiler et figure parmi ses affections les plus fréquentes dans l’étude VetCompass, avec une prévalence de 2,32 % sur l’année étudiée.",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698930"
      },
      {
        "name": "Arthrose (maladie articulaire dégénérative)",
        "text": "La maladie articulaire dégénérative fait partie des troubles spécifiques les plus fréquents chez le rottweiler, avec une prévalence de 4,69 % dans l’étude VetCompass ; les troubles musculo-squelettiques sont le groupe d’affections le plus courant de la race (12,01 %).",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698930"
      },
      {
        "name": "Dysplasie de la hanche et du coude",
        "text": "Le Royal Kennel Club recommande, au minimum avant toute reproduction, un dépistage radiographique de la hanche et du coude dans le cadre des programmes BVA/KC, aux côtés d’un test ADN pour la paralysie laryngée juvénile avec polyneuropathie (JLPP).",
        "source": "The Royal Kennel Club, fiche race Rottweiler (tests de santé)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/working/rottweiler/"
      },
      {
        "name": "Otite externe",
        "text": "L’otite externe est l’une des affections les plus souvent enregistrées chez le rottweiler au Royaume-Uni, avec une prévalence de 6,14 % dans l’étude VetCompass.",
        "source": "O’Neill et al., 2017, Canine Genetics and Epidemiology",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5698930"
      }
    ]
  },
  {
    "slug": "chihuahua",
    "name": "Chihuahua",
    "lower": "chihuahua",
    "nameEn": "Chihuahua",
    "fci": {
      "group": 9,
      "number": 218,
      "groupLabel": "Chiens d’agrément et de compagnie",
      "origin": "Mexique",
      "url": "https://www.fci.be/Nomenclature/Standards/218g09-fr.pdf"
    },
    "size": "petit",
    "groups": [
      "compagnie"
    ],
    "calcBreed": "Chihuahua",
    "weight": {
      "male": [
        1.5,
        2.5
      ],
      "female": [
        1.5,
        2.5
      ],
      "kind": "standard",
      "source": "Standard FCI n° 218",
      "url": "https://www.fci.be/Nomenclature/Standards/218g09-fr.pdf",
      "note": "Le standard FCI fixe un poids idéal de 1,5 à 2,5 kg, pour les mâles comme pour les femelles ; il admet de 1 à 3 kg, et un chien hors de cette fourchette est disqualifié."
    },
    "height": null,
    "lifespan": {
      "value": 7.91,
      "measure": "naissance",
      "source": "Teng et al., 2022, Scientific Reports",
      "country": "Royaume-Uni",
      "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9050668/table/Tab3",
      "others": [
        {
          "value": 7.1,
          "measure": "mediane",
          "source": "O’Neill et al., 2013, The Veterinary Journal",
          "country": "Angleterre",
          "url": "https://rvc-repository.worktribe.com/OutputFile/1409027"
        },
        {
          "value": 11.8,
          "measure": "naissance",
          "source": "Inoue et al., 2018, Journal of Veterinary Medical Science",
          "country": "Japon",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6068313"
        }
      ],
      "ci": [
        7.48,
        8.39
      ]
    },
    "exercise": {
      "label": "jusqu’à 30 minutes par jour",
      "level": "faible",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/toy/chihuahua-smooth-coat/"
    },
    "temperament": {
      "text": "Le standard FCI décrit le chihuahua comme un chien vif, vigilant et remuant. Il insiste aussi sur son grand courage.",
      "source": "Standard FCI n° 218",
      "url": "https://www.fci.be/Nomenclature/Standards/218g09-fr.pdf"
    },
    "diseases": [
      {
        "name": "Maladie parodontale",
        "text": "La maladie parodontale est l’affection la plus fréquemment enregistrée chez les chihuahuas suivis en clinique vétérinaire au Royaume-Uni en 2016, avec une prévalence de 13,5 %.",
        "source": "O’Neill et al., 2020, BMC Veterinary Research",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014602"
      },
      {
        "name": "Obésité",
        "text": "L’obésité est le deuxième trouble le plus fréquent chez le chihuahua dans l’étude VetCompass, avec une prévalence de 5,9 %.",
        "source": "O’Neill et al., 2020, BMC Veterinary Research",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014602"
      },
      {
        "name": "Persistance des dents de lait",
        "text": "La persistance des dents de lait (dents déciduales retenues) concernait 5,7 % des chihuahuas de l’étude VetCompass.",
        "source": "O’Neill et al., 2020, BMC Veterinary Research",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014602"
      },
      {
        "name": "Engorgement des sacs anaux",
        "text": "L’engorgement (impaction) des sacs anaux a été enregistré chez 4,9 % des chihuahuas de l’étude VetCompass.",
        "source": "O’Neill et al., 2020, BMC Veterinary Research",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014602"
      },
      {
        "name": "Luxation de la rotule",
        "text": "La luxation de la rotule figure parmi les troubles les plus fréquents de la race, avec une prévalence de 4,0 % chez les chihuahuas de l’étude VetCompass.",
        "source": "O’Neill et al., 2020, BMC Veterinary Research",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7014602"
      }
    ]
  },
  {
    "slug": "samoyede",
    "name": "Samoyède",
    "lower": "samoyède",
    "nameEn": "Samoyed",
    "fci": {
      "group": 5,
      "number": 212,
      "groupLabel": "Chiens de type Spitz et de type primitif",
      "origin": "Russie septentrionale et Sibérie",
      "url": "https://fci.be/Nomenclature/Standards/212g05-fr.pdf"
    },
    "size": "moyen",
    "groups": [
      "nordique"
    ],
    "calcBreed": null,
    "weight": {
      "male": [
        16,
        29.5
      ],
      "female": [
        16,
        29.5
      ],
      "kind": "standard",
      "source": "l’American Kennel Club",
      "url": "https://www.akc.org/expert-advice/dog-breeds/samoyed-right-for-you/",
      "note": "Le standard FCI ne fixe pas de poids. L’American Kennel Club donne une fourchette de 35 à 65 livres pour les deux sexes, convertie ici en kilos."
    },
    "height": {
      "male": [
        54,
        60
      ],
      "female": [
        50,
        56
      ],
      "source": "Standard FCI n° 212",
      "url": "https://fci.be/Nomenclature/Standards/212g05-fr.pdf"
    },
    "lifespan": {
      "label": "plus de 10 ans",
      "measure": "categorie",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/samoyed/",
      "others": []
    },
    "exercise": {
      "label": "plus de 2 heures par jour",
      "level": "elevee",
      "source": "Royal Kennel Club",
      "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/samoyed/"
    },
    "temperament": {
      "text": "Le standard FCI décrit le samoyède comme un chien amical, ouvert, éveillé et vif, dont l’instinct de chasse est très peu marqué. Jamais craintif ni agressif, il ne convient pas comme chien de garde.",
      "source": "Standard FCI n° 212",
      "url": "https://fci.be/Nomenclature/Standards/212g05-fr.pdf"
    },
    "diseases": [
      {
        "name": "Diabète sucré",
        "text": "Une étude portant sur les chiens diabétiques admis dans un hôpital vétérinaire de référence aux États-Unis classe le samoyède parmi les races à risque élevé de diabète sucré, avec le Schnauzer nain, le Caniche nain, le Carlin et le Caniche toy.",
        "source": "Breed distribution of dogs with diabetes mellitus admitted to a tertiary care facility, JAVMA, 2000",
        "url": "https://pubmed.ncbi.nlm.nih.gov/10800511/"
      },
      {
        "name": "Néphropathie héréditaire liée à l’X",
        "text": "Chez le samoyède, cette maladie rénale héréditaire est due à une mutation du gène COL4A5 transmise par le chromosome X ; chez les mâles atteints, elle est habituellement mortelle avant l’âge d’un an, tandis que les femelles porteuses présentent une atteinte rénale variable.",
        "source": "OMIA (Online Mendelian Inheritance in Animals, Université de Sydney), OMIA 001112-9615",
        "url": "https://omia.org/OMIA001112/9615/"
      },
      {
        "name": "Atrophie progressive de la rétine liée à l’X",
        "text": "Le samoyède fait partie des races chez lesquelles l’atrophie progressive de la rétine liée à l’X (type 1) est décrite : la maladie détruit d’abord les bâtonnets puis les cônes de la rétine, de la périphérie vers le centre, et conduit à la perte de la vision.",
        "source": "OMIA (Online Mendelian Inheritance in Animals, Université de Sydney), OMIA 000831-9615",
        "url": "https://omia.org/OMIA000831/9615/"
      },
      {
        "name": "Dysplasie de la hanche et du coude",
        "text": "Le Royal Kennel Club recommande pour le samoyède un dépistage radiographique de la hanche et du coude dans le cadre des programmes BVA/KC, ainsi qu’un examen oculaire et les tests ADN de la néphropathie et de l’atrophie rétinienne liées à l’X.",
        "source": "The Royal Kennel Club, fiche race Samoyed (tests de santé)",
        "url": "https://www.royalkennelclub.com/search/breeds-a-to-z/breeds/pastoral/samoyed/"
      }
    ]
  }
]
