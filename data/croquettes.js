// Comparateur de croquettes : instantané des recettes publiées de la table Supabase
// public.croquettes_chien (projet Canymo). Chaque chiffre vient de la page du fabricant (source_url),
// relevée à la date checked_at. Régénérer avec : node scripts/croquettes-export.mjs
// Voir README, section « Comparateur de croquettes ».

export const CROQUETTES_UPDATED = '2026-12-27'

export const CROQUETTES = [
  {
    "slug": "farmina-nd-ancestral-grain-poulet-grenade-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ancestral Grain",
    "name": "Poulet & Grenade Adult Medium & Maxi",
    "source_name": "Ancestral Grain Poulet & Grenade Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ancestral-grain-chiens/594-ancestral-grain-poulet-&-grenade-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiens adultes de taille moyenne et grande. Taille : Medium&Maxi",
    "claims": [
      "plus de 90 % de protéines animales",
      "faible indice glycémique",
      "nutrition holistique : alimentation équilibrée à base de fruits et de céréales"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "épeautre"
    ],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (20%), protéine de poulet déshydratée (18%), épeautre (10%), avoine (10%), graisse de poulet, œufs séchés, hareng, protéine de hareng déshydratée, pulpe de betterave séchée, huile de poisson (hareng), carottes séchées, farine de luzerne, inuline, fructo-oligosaccharides, extraits de levure (source de manno-oligo-saccharides), grenade séchée (0.5%), pomme séchée, épinards séchés, cosse de graine de psyllium (0.3%), orange séchée, myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéines brutes 30.00%; matières grasses brutes 18.00%; cellulose brute 2.90%; humidité 9.00%; cendres brutes 6.80%; calcium 0.90%; phosphore 0.80%; oméga-6 3.30%; oméga-3 0.90%; DHA 0.50%; EPA 0.30%; glucosamine 1200mg/kg; sulfate de chondroïtine 900mg/kg",
    "protein": 30.0,
    "fat": 18.0,
    "fibre": 2.9,
    "ash": 6.8,
    "moisture": 9.0,
    "calcium": 0.9,
    "phosphorus": 0.8,
    "omega3": 0.9,
    "omega6": 3.3,
    "kcal_per_kg": 3997,
    "kcal_raw": "EM Kcal/Kg 3997 - Mj/Kg 16,72",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07T3FPXT5",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-prime-poulet-grenade-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Prime",
    "name": "Poulet & Grenade Adult Medium & Maxi",
    "source_name": "Prime Poulet & Grenade Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-prime-chiens/588-prime-poulet-&-grenade-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiens adultes. Taille : Medium&Maxi",
    "claims": [
      "98 % de protéines animales",
      "sans céréales, grains ni conservateurs artificiels",
      "faible indice glycémique",
      "ingrédients soigneusement sélectionnés"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (26%), protéines de poulet déshydratées (25%), patate douce, graisse de poulet, oeufs séchés, hareng, protéine de hareng déshydratée, huile de poisson (hareng), fibres de pois, carottes séchées, farine de luzerne, inuline, fructo-oligosaccharides, extrait de levure (source de manno-oligosaccharides), grenade séchée (0.5%), pomme séchée, épinard séché, cosses et graines de psyllium (0.3%), orange douce séchée, myrtilles séchées, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 34.00%; matières grasses brutes 18.00%; cellulose brute 2.60%; humidité 9.00%; cendres brutes 7.80%; Calcium 1.00%; Phosphore 0.80%; Oméga-6 3.30%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1200mg/kg; sulfate de chondroïtine 900mg/kg",
    "protein": 34.0,
    "fat": 18.0,
    "fibre": 2.6,
    "ash": 7.8,
    "moisture": 9.0,
    "calcium": 1.0,
    "phosphorus": 0.8,
    "omega3": 0.9,
    "omega6": 3.3,
    "kcal_per_kg": 3999,
    "kcal_raw": "EM Kcal/Kg 3999 - Mj/Kg 16,73",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07TLZJFHX",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-pumpkin-agneau-potiron-myrtille-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Pumpkin",
    "name": "Agneau, Potiron & Myrtille Adult Medium & Maxi",
    "source_name": "Agneau, Potiron & Myrtille Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-pumpkin-chiens/393-agneau,-potiron-&-myrtille-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiens adultes. Taille : Medium&Maxi",
    "claims": [
      "96 % de protéines issues de sources animales",
      "sans céréales ni conservateurs artificiels",
      "enrichi en potiron pour une bonne digestion",
      "faible indice glycémique"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "agneau",
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Agneau (22%), protéine d'agneau déshydratée (20%), amidon de pois, graisse de poulet, potiron séché (5%), œuf séché, hareng, protéine de hareng déshydratée, huile de poisson (hareng), fibre de pois, carotte séchée, farine de luzerne, inuline, fructo-oligosaccharide, extrait de levure (source de manno-oligosaccharide), myrtille séchée (0.5%), pomme séchée, grenade séchée, orange douce séchée, épinard séché, cosse et graine de psyllium (0.3%), chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloe vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 28.00%; matières grasses brutes 18.00%; cellulose brute 2.90%; humidité 9.00%; cendres brutes 8.60%; Calcium 1.10%; Phosphore 0.80%; Oméga-6 3.30%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1200mg/kg; Sulfate de chondroïtine 900mg/kg",
    "protein": 28.0,
    "fat": 18.0,
    "fibre": 2.9,
    "ash": 8.6,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.8,
    "omega3": 0.9,
    "omega6": 3.3,
    "kcal_per_kg": 3926,
    "kcal_raw": "EM Kcal/Kg 3926 - Mj/Kg 16,42",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B01N4DGRXU",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ocean-hareng-orange-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ocean",
    "name": "Hareng & Orange Adult Medium & Maxi",
    "source_name": "Hareng & Orange Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ocean-chiens/485-hareng-&-orange-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Recette Hareng & orange. Alimentation complète pour chiens adultes. Taille : Medium&Maxi",
    "claims": [],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "hareng",
      "œuf"
    ],
    "ingredients": "Hareng (26%), protéine de hareng déshydratée (25%), patate douce, huile de poisson (hareng), œuf séché, fibres de pois, carotte séchée, farine de luzerne, inuline, fructo-oligosaccharide, extrait de levure (source de manno-oligosaccharide), orange douce séchée (0.5%), pomme séchée, grenade séchée, épinard séché, cosse et graine de psyllium (0.3%), myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d’aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 34.00%; Matières grasses brutes 18.00%; Cellulose brute 2.60%; humidité 9.00%; Cendres brutes 7.80%; Calcium 0.90%; Phosphore 0.80%; Oméga-6 3.00%; Oméga-3 1.20%; DHA 0.70%; EPA 0.40%; Glucosamine 1200mg/kg; Sulfate de Sulfate de chondroïtine 900mg/kg",
    "protein": 34.0,
    "fat": 18.0,
    "fibre": 2.6,
    "ash": 7.8,
    "moisture": 9.0,
    "calcium": 0.9,
    "phosphorus": 0.8,
    "omega3": 1.2,
    "omega6": 3.0,
    "kcal_per_kg": 3999,
    "kcal_raw": "EM Kcal/Kg 3999 - Mj/Kg 16,73",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07TN2FMP2",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ancestral-grain-poulet-grenade-puppy-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ancestral Grain",
    "name": "Poulet & Grenade Puppy Medium & Maxi",
    "source_name": "Ancestral Grain Poulet & Grenade Chiot Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ancestral-grain-canine/593-ancestral-grain-poulet-&-grenade-chiot-medium/maxi.html",
    "age": "chiot",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiots et chiennes gestantes ou allaitantes. Chiot Medium/Maxi",
    "claims": [
      "plus de 90 % de protéines animales",
      "faible indice glycémique",
      "nutrition holistique"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "épeautre"
    ],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (20%), protéine de poulet déshydratée (18%), épeautre (10%), avoine (10%), graisse de poulet, œuf séché, hareng, protéine de hareng déshydratée, pulpe de betterave séchée, huile de poisson (hareng), carotte séchée, farine de luzerne, cartilage de poulet (source de glucosamine et sulfate de chondroïtine), inuline, fructo-oligosaccharide, extraits de levure (source de manno-oligo-saccharide), grenade séchée (0.5%), pomme séchée, épinard séché, cosse et graine de psyllium (0.3%), orange douce séchée, myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera",
    "analytical_raw": "Protéine brute 30.00%; Matières grasses brutes 20.00%; Cellulose brute 2.50%; humidité 9.00%; Cendres brutes 8.00%; Calcium 1.10%; Phosphore 0.91%; Oméga-6 3.40%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1400mg/kg; Sulfate de chondroïtine 1100mg/kg",
    "protein": 30.0,
    "fat": 20.0,
    "fibre": 2.5,
    "ash": 8.0,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.91,
    "omega3": 0.9,
    "omega6": 3.4,
    "kcal_per_kg": 4184,
    "kcal_raw": "EM Kcal/Kg 4184 - Mj/Kg 17,50",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07VV1YDJP",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-quinoa-weight-management-agneau-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Quinoa",
    "name": "Weight Management Agneau Medium & Maxi",
    "source_name": "Weight Management Agneau Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-quinoa-chiens/1026-weight-management-agneau-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Taille : Medium&Maxi",
    "claims": [
      "faible teneur en matières grasses",
      "riche en fibres",
      "faible indice glycémique",
      "aliment diététique complet pour chiens destiné à la réduction du poids corporel excessif"
    ],
    "sterilised": false,
    "light": true,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "agneau",
      "hareng",
      "poulet"
    ],
    "ingredients": "Agneau (20%), protéines d'agneau déshydratées (20%), amidon de pois, fibre de pois, extrait de graines de quinoa (8%), graisse de poulet, graines de lin, protéines de hareng déshydratées, huile de poisson (de hareng), brocoli séché (2,5%), asperges séchées (2,5%), phosphate dicalcique, farine de luzerne, enveloppes et graines de psyllium, chlorure de potassium, carbonate de calcium, chlorure de sodium, extrait d'aloe vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 28,00 %; Matières grasses brutes 8,00 %; Fibres brutes 8,20 %; Humidité 9,00 %; Cendres brutes 7,90 %; calcium 0,90 %; Phosphore 0,80 %; sodium 0,30%; potassium 0,65%; Magnésium 0,12 %; Acides gras oméga-6 1,20 %; Acides gras oméga-3 0,25 %; DHA 0,12 %; AEP 0,10 %; Glucosamine 1200mg/kg; Sulfate de chondroïtine 900mg/kg",
    "protein": 28.0,
    "fat": 8.0,
    "fibre": 8.2,
    "ash": 7.9,
    "moisture": 9.0,
    "calcium": 0.9,
    "phosphorus": 0.8,
    "omega3": 0.25,
    "omega6": 1.2,
    "kcal_per_kg": 3136,
    "kcal_raw": "EM Kcal/Kg 3136 - Mj/Kg 13,12",
    "pack_sizes_kg": [
      2.5,
      7
    ],
    "amazon_asin": "B0CS6SG7VM",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-quinoa-skin-coat-hareng-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Quinoa",
    "name": "Skin & Coat Hareng Medium & Maxi",
    "source_name": "Skin & Coat Hareng Medium & Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-quinoa-chiens/1030-skin-&-coat-hareng-medium-&-maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Taille : Medium&Maxi",
    "claims": [
      "aliment diététique complet pour chiens, conçu pour réduire les intolérances aux ingrédients et aux nutriments",
      "recette à base de hareng, quinoa, noix de coco et curcuma"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "hareng"
    ],
    "ingredients": "Hareng (20 %), protéines de hareng déshydratées (20 %), amidon de pois, huile de poisson (de hareng), extrait de graines de quinoa (8 %), graines de lin, noix de coco séchée (2,5 %), curcuma (2,5 %), inuline, fructo-oligosaccharides, extrait de levure (source de manno-oligosaccharides), carbonate de calcium, phosphate dicalcique, téguments et graines de psyllium, chlorure de potassium, chlorure de sodium, levure de bière séchée, extrait d'aloe vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéines brutes 23,00 %; Matières grasses brutes 12,00 %; Fibres brutes 2,80 %; Humidité 9,00 %; Cendres brutes 7,90 %; Calcium 1,00 %; Phosphore 0,80 %; Acides gras oméga-6 1,50 %; Acides gras oméga-3 1,80 %; DHA 0,70 %; EPA 0,50 %; Glucosamine 1200 mg/kg; Sulfate de chondroïtine 900 mg/kg",
    "protein": 23.0,
    "fat": 12.0,
    "fibre": 2.8,
    "ash": 7.9,
    "moisture": 9.0,
    "calcium": 1.0,
    "phosphorus": 0.8,
    "omega3": 1.8,
    "omega6": 1.5,
    "kcal_per_kg": 3665,
    "kcal_raw": "EM Kcal/Kg 3665 - Mj/Kg 15,33",
    "pack_sizes_kg": [
      7
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-quinoa-digestion-agneau-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Quinoa",
    "name": "Digestion Agneau Medium & Maxi",
    "source_name": "Digestion Agneau Medium & Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-quinoa-chiens/1029-digestion-agneau-medium-&-maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Taille : Medium&Maxi",
    "claims": [
      "digestibilité supérieure à 90 %",
      "formule hautement digestible",
      "faible teneur en matières grasses",
      "complémenté en prébiotiques (fibres solubles)"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "agneau",
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Agneau (22%), amidon de pois, protéines d'agneau déshydratées (12%), graisse de poulet, œufs en poudre, extrait de graines de quinoa (8%), protéines de hareng déshydratées, huile de poisson (de hareng), fenouil séché (2,0%), séché menthe (2,0 %), artichaut séché (2,0 %), inuline (0,6 %), fructo-oligosaccharides (0,4 %), extrait de levure (source de manno-oligosaccharides) (0,4 %), carbonate de calcium, enveloppes et graines de psyllium, chlorure de potassium, chlorure de sodium, extrait d'aloe vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 25,00 %; Matières grasses brutes 12,00%; Fibres brutes 1,90 %; Humidité 9,00%; Cendres brutes 7,50 %; Calcium 0,90 %; Phosphore 0,60%; Sodium 0,40 %; Potassium 0,60%; Magnésium 0,09%; Acides gras oméga-6 1,90 %; Acides gras oméga-3 0,40 %; DHA 0,20 %; EPA 0,15 %; Glucosamine 1200 mg/kg; Sulfate de chondroïtine 900 mg/kg",
    "protein": 25.0,
    "fat": 12.0,
    "fibre": 1.9,
    "ash": 7.5,
    "moisture": 9.0,
    "calcium": 0.9,
    "phosphorus": 0.6,
    "omega3": 0.4,
    "omega6": 1.9,
    "kcal_per_kg": 3749,
    "kcal_raw": "EM Kcal/Kg 3749 - Mj/Kg 15,68",
    "pack_sizes_kg": [
      2.5,
      7
    ],
    "amazon_asin": "B0CKZ1CSNL",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-prime-agneau-myrtille-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Prime",
    "name": "Agneau & Myrtille Adult Medium & Maxi",
    "source_name": "Prime Agneau & Myrtille Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-prime-chiens/592-prime-agneau-&-myrtille-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiens adultes. Taille : Medium&Maxi",
    "claims": [
      "98 % de protéines animales",
      "sans céréales, grains ni conservateurs artificiels",
      "faible indice glycémique"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "agneau",
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Agneau (26%), protéine d’agneau déshydratée (25%), patate douce, oeufs séchés, hareng, protéine de hareng déshydratée, graisse de poulet, huile de poisson (hareng), fibres de pois, carottes séchées, farine de luzerne, inuline, fructo-oligosaccharides, extrait de levure (source de manno-oligosaccharides), myrtilles séchées (0.5%), pomme séchée, grenade séchée, orange douce séchée, épinard séché, cosses et graines de psyllium (0.3%), chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 34.00%; matières grasses brutes 18.00%; cellulose brute 2.60%; humidité 9.00%; cendres brutes 8.30%; Calcium 1.10%; Phosphore 0.80%; Oméga-6 3.30%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1200mg/kg; sulfate de chondroïtine 900mg/kg",
    "protein": 34.0,
    "fat": 18.0,
    "fibre": 2.6,
    "ash": 8.3,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.8,
    "omega3": 0.9,
    "omega6": 3.3,
    "kcal_per_kg": 3981,
    "kcal_raw": "EM Kcal/Kg 3981 - Mj/Kg 16,65",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ancestral-grain-poulet-grenade-adult-mini",
    "brand": "Farmina",
    "range": "N&D Ancestral Grain",
    "name": "Poulet & Grenade Adult Mini",
    "source_name": "Ancestral Grain Poulet & Grenade Adulte Mini",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ancestral-grain-chiens/109-ancestral-grain-poulet-&-grenade-adulte-mini.html",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Recette Épeautre, avoine, poulet & grenade, alimentation complète pour chiens adultes de petite taille. Taille : Mini",
    "claims": [
      "plus de 90 % de protéines animales",
      "faible indice glycémique",
      "nutrition holistique : alimentation équilibrée à base de fruits et de céréales"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "épeautre"
    ],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (20%), protéine de poulet déshydratée (18%), épeautre (10%), avoine (10%), graisse de poulet, œufs séchés, hareng, protéine de hareng déshydratée, pulpe de betterave séchée, huile de poisson (hareng), carottes séchées, farine de luzerne, inuline, fructo-oligosaccharides, extraits de levure (source de manno-oligo-saccharides), grenade séchée (0.5%), pomme séchée, épinards séchés, cosse de graine de psyllium (0.3%), orange séchée, myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéines brute 30.00%; matières grasses brutes 18.00%; cellulose brute 2.90%; humidité 9.00%; cendres brutes 6.80%; Calcium 0.90%; Phosphore 0.80%; Oméga-6 3.30%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1200mg/kg; sulfate de chondroïtine 900mg/kg",
    "protein": 30.0,
    "fat": 18.0,
    "fibre": 2.9,
    "ash": 6.8,
    "moisture": 9.0,
    "calcium": 0.9,
    "phosphorus": 0.8,
    "omega3": 0.9,
    "omega6": 3.3,
    "kcal_per_kg": 3997,
    "kcal_raw": "EM Kcal/Kg 3997 - Mj/Kg 16,72",
    "pack_sizes_kg": [
      0.8,
      2.5,
      7
    ],
    "amazon_asin": "B07D46F9M2",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-pumpkin-agneau-potiron-myrtille-puppy-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Pumpkin",
    "name": "Agneau, Potiron & Myrtille Puppy Medium & Maxi",
    "source_name": "Agneau, Potiron & Myrtille Chiot Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-pumpkin-chiens/389-agneau,-potiron-&-myrtille-chiot-medium/maxi.html",
    "age": "chiot",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiots et chiennes en gestation ou allaitement. Taille : Medium&Maxi",
    "claims": [
      "96 % de protéines issues de sources animales de haute qualité",
      "enrichi en potiron pour une bonne digestion",
      "faible indice glycémique pour une énergie durable"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "agneau",
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Agneau (24%), protéine d’agneau déshydratée (22%), amidon de pois, graisse de poulet, protéine de hareng déshydratée, potiron séché (5%), hareng, œuf séché, huile de poisson (hareng), fibre de pois, carotte séchée, farine de luzerne, cartilage de poulet (source de glucosamine et sulfate de chondroïtine), inuline, fructo-oligosaccharide, extrait de levure (source de manno-oligosaccharide), myrtille séchée (0.5%), épinard séché, cosse et graine de psyllium (0.3%), pomme séchée, orange douce séchée, grenade séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloe vera",
    "analytical_raw": "Protéine brute 30.00%; Matières grasses brutes 20.00%; Cellulose brute 2.50%; humidité 9.00%; Cendres brutes 8.10%; Calcium 1.10%; Phosphore 0.91%; Oméga-6 3.40%; Oméga-3 0.90%; DHA 0.50%; EPA 0.30%; Glucosamine 1400mg/kg; Sulfate de chondroïtine 1100mg/kg",
    "protein": 30.0,
    "fat": 20.0,
    "fibre": 2.5,
    "ash": 8.1,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.91,
    "omega3": 0.9,
    "omega6": 3.4,
    "kcal_per_kg": 4139,
    "kcal_raw": "EM Kcal/Kg 4139 - Mj/Kg 17,31",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B01NBJZU1S",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ancestral-grain-poulet-grenade-senior-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ancestral Grain",
    "name": "Poulet & Grenade Senior Medium & Maxi",
    "source_name": "Ancestral Grain Poulet & Grenade Senior Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ancestral-grain-chiens/115-ancestral-grain-poulet-&-grenade-senior-medium/maxi.html",
    "age": "senior",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Recette Épeautre, avoine, poulet, grenade, alimentation complète pour chiens seniors. Taille : Medium&Maxi",
    "claims": [
      "plus de 90 % de protéines animales",
      "faible indice glycémique",
      "nutrition holistique"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "épeautre"
    ],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (20%), protéine de poulet déshydratée (18%), épeautre (10%), avoine (10%), graisse de poulet, hareng, protéine de hareng déshydratée, œufs séchés, pulpe de betterave séchée, huile de poisson (hareng), carotte séchée, farine de luzerne, inuline, fructo-oligosaccharides, extraits de levure (source de manno-oligo-saccharides), grenade séchée (0.5%), pomme séchée, épinars séchés, cosse de graine de psyllium (0.3%), orange séchée, myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéines brute 27.00%; matières grasses brutes 15.00%; cellulose brute 5.00%; humidité 9.00%; cendres brutes 7.70%; Calcium 1.10%; Phosphore 0.80%; Oméga-6 3.00%; Oméga-3 0.70%; DHA 0.40%; EPA 0.25%; Glucosamine 1200mg/kg; Sulfate de chondroïtine 1000mg/kg",
    "protein": 27.0,
    "fat": 15.0,
    "fibre": 5.0,
    "ash": 7.7,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.8,
    "omega3": 0.7,
    "omega6": 3.0,
    "kcal_per_kg": 3701,
    "kcal_raw": "EM Kcal/Kg 3701 - Mj/Kg 15,48",
    "pack_sizes_kg": [
      12
    ],
    "amazon_asin": "B01BSLPRXE",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ancestral-grain-poulet-grenade-adult-light-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ancestral Grain",
    "name": "Poulet & Grenade Adult Light Medium & Maxi",
    "source_name": "Ancestral Grain Poulet & Grenade Adulte Light Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ancestral-grain-chiens/113-ancestral-grain-poulet-&-grenade-adulte-light-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Recette Épeautre, avoine, poulet, grenade, alimentation complète et équilibrée pour chiens adultes. (titre : Adulte Light Medium/Maxi)",
    "claims": [
      "light",
      "plus de 90 % de protéines animales",
      "faible indice glycémique",
      "nutrition holistique"
    ],
    "sterilised": false,
    "light": true,
    "grain_free": false,
    "cereals": [
      "avoine",
      "épeautre"
    ],
    "animal_sources": [
      "hareng",
      "poulet",
      "œuf"
    ],
    "ingredients": "Poulet désossé (20%), protéine de poulet déshydratée (18%), épeautre (10%), avoine (10%), hareng, protéine de hareng déshydratée, œufs séchés, pulpe de betterave séchée, farine de luzerne, graisse de poulet, huile de poisson (hareng), carottes séchées, inuline, fructo-oligosaccharides, extraits de levure (source de manno-oligo-saccharides), grenade séchée (0.5%), pomme séchée, épinards séchés, cosse de graine de psyllium (0.3%), orange séchée, myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d'aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 34.00%; matières grasses brutes 11.00%; cellulose brute 6.40%; humidité 9.00%; cendres brutes 8.70%; Calcium 1.10%; Phosphore 0.80%; Oméga-6 2.10%; Oméga-3 0.55%; DHA 0.30%; EPA 0.20%; Glucosamine 1200mg/kg; Sulfate de chondroïtine 1000mg/kg",
    "protein": 34.0,
    "fat": 11.0,
    "fibre": 6.4,
    "ash": 8.7,
    "moisture": 9.0,
    "calcium": 1.1,
    "phosphorus": 0.8,
    "omega3": 0.55,
    "omega6": 2.1,
    "kcal_per_kg": 3375,
    "kcal_raw": "EM Kcal/Kg 3375 - Mj/Kg 14,12",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B01BSM83ZC",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "farmina-nd-ocean-morue-potiron-orange-adult-medium-maxi",
    "brand": "Farmina",
    "range": "N&D Ocean",
    "name": "Morue, Potiron & Orange Adult Medium & Maxi",
    "source_name": "Morue, Potiron & Orange Adulte Medium/Maxi",
    "source_url": "https://www.farmina.com/fr/eshop/alimentation-pour-chien/n&d-ocean-chiens/582-morue,-potiron-&-orange-adulte-medium/maxi.html",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Alimentation complète pour chiens adultes. Taille : Medium&Maxi",
    "claims": [],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "hareng",
      "morue"
    ],
    "ingredients": "Morue (25%), protéine de morue déshydratée (25%), amidon de pois, huile de poisson (hareng), potiron séchée (5%), fibres de pois, carotte séchée, farine de luzerne, inuline, fructo-oligosaccharide, extrait de levure (source de manno-oligosaccharide), orange douce séchée (0.5%), pomme séchée, grenade séchée, épinard séchée, cosse et graine de psyllium (0.3%), myrtille séchée, chlorure de sodium, levure de bière séchée, curcuma (0.2%), extrait d’aloé vera, glucosamine, sulfate de chondroïtine",
    "analytical_raw": "Protéine brute 30.00%; Matières grasses brutes 18.00%; Cellulose brute 2.90%; humidité 9.00%; Cendres brutes 7.30%; calcium 0.80%; phosphore 0.70%; Omega-6 1.60%; Omega-3 2.30%; DHA 1.00%; EPA 0.70%; Glucosamine 1200mg/kg; Sulfate de chondroïtine 900mg/kg",
    "protein": 30.0,
    "fat": 18.0,
    "fibre": 2.9,
    "ash": 7.3,
    "moisture": 9.0,
    "calcium": 0.8,
    "phosphorus": 0.7,
    "omega3": 2.3,
    "omega6": 1.6,
    "kcal_per_kg": 3980,
    "kcal_raw": "EM Kcal/Kg 3980 - Mj/Kg 16,65",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07Q5YD7NL",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-adult-medium-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Adult Medium Poulet",
    "source_name": "Adult - Croquettes pour Chien Adulte - Moyenne Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-medium-chicken-dry",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chien adulte de moyenne race de 1 à 6 ans",
    "claims": [
      "peau et pelage en bonne santé",
      "protéines de haute qualité",
      "ingrédients faciles à digérer",
      "digestion",
      "technologie ActivBiome+ Multi-Benefit",
      "immunité"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille"
    ],
    "ingredients": "Froment, maïs, protéines déshydratées de poulet et de dinde (poulet 9%; total volaille 14%), brisures de riz, graisses animales, hydrolysat, protéines déshydratées de maïs, huile végétale, matières minérales, pulpe de betterave séchée, graines de lin, son d'avoine, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): Son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 84,5 mg, 3b202 (Iode) 2,8 mg, 3b405 (Cuivre) 9,1 mg, 3b502 (Manganèse) 8,7 mg, 3b603 (Zinc) 140 mg, 3b801 (Sélénium) 0,1 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 21,5 % ; Teneur en matières grasses 14,9 % ; Cellulose brute 1,5 % ; Cendres brutes 4,6 % ; Acides gras Oméga-6 3,4 % ; Calcium 0,69 % ; Phosphore 0,61 % ; Sodium 0,26 % ; Potassium 0,69 % ; Magnésium 0,08 % ; Par kg : Vitamine A 10 411 UI, Vitamine D3 729 UI, Vitamine E 587 mg, Vitamine C 99 mg, Bêta-carotène 1,3 mg",
    "protein": 21.5,
    "fat": 14.9,
    "fibre": 1.5,
    "ash": 4.6,
    "moisture": 8,
    "calcium": 0.69,
    "phosphorus": 0.61,
    "omega3": 0.45,
    "omega6": 3.4,
    "kcal_per_kg": 3724,
    "kcal_raw": "Teneur calorique : 3724 kcal/kg, 372 kcal/100g",
    "pack_sizes_kg": [
      2.5,
      6,
      12,
      14
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-adult-large-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Adult Large Poulet",
    "source_name": "Adult - Croquettes pour Chien Adulte - Grande Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-large-breed-chicken-dry",
    "age": "adulte",
    "sizes": [
      "grand",
      "géant"
    ],
    "size_text": "chiens adultes de grande race et de race géante (+25 kg) âgés de 1 à 5 ans",
    "claims": [
      "santé articulaire optimale",
      "peau et pelage en bonne santé",
      "protéines de haute qualité",
      "ingrédients faciles à digérer",
      "technologie ActivBiome+ Multi-Benefit"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "crustacé",
      "dinde",
      "porc",
      "poulet",
      "volaille"
    ],
    "ingredients": "Maïs, froment, protéines déshydratées de poulet et de dinde (poulet 10%; total volaille 15%), graisses animales, brisures de riz, hydrolysat, protéines déshydratées de maïs, farine de soja, huile végétale, pulpe de betterave séchée, matières minérales, graines de lin, son d'avoine, fructo-oligosaccharides, cartilage de porc (source de sulfate de chondroïtine), hydrolysat de coquille de crustacé (source de glucosamine). Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 83,6 mg, 3b202 (Iode) 2,1 mg, 3b405 (Cuivre) 8,2 mg, 3b502 (Manganèse) 8,6 mg, 3b603 (Zinc) 146 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 22,8 % ; Teneur en matières grasses 14,3 % ; Cellulose brute 1,6 % ; Cendres brutes 5,2 % ; Acides gras Oméga-6 3,5 % ; Calcium 0,88 % ; Phosphore 0,72 % ; Sodium 0,28 % ; Potassium 0,67 % ; Magnésium 0,10 % ; Par kg : Vitamine A 8 407 UI, Vitamine D3 714 UI, Vitamine E 629 mg, Vitamine C 146 mg, Bêta-carotène 1,3 mg, Glucosamine 555 mg, Sulfate de chondroïtine 678 mg",
    "protein": 22.8,
    "fat": 14.3,
    "fibre": 1.6,
    "ash": 5.2,
    "moisture": 8,
    "calcium": 0.88,
    "phosphorus": 0.72,
    "omega3": 0.46,
    "omega6": 3.5,
    "kcal_per_kg": 3682,
    "kcal_raw": "3682 kcal/kg, 368 kcal/100g",
    "pack_sizes_kg": [
      6,
      12,
      14,
      18
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-adult-small-mini-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Adult Small & Mini Poulet",
    "source_name": "Small & Mini - Croquettes pour Chien Adulte - Petite et très Petite Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-small-mini-chicken-dry",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Petite et très Petite Race ; chien adulte de 1 à 6 ans (aucune fourchette de poids indiquée)",
    "claims": [
      "protéines de haute qualité",
      "peau et pelage en bonne santé",
      "ingrédients faciles à digérer",
      "croquettes spécialement conçues pour petite taille",
      "technologie ActivBiome+ Multi-Benefit"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 13%; total volaille 21%), maïs, froment, brisures de riz, graisses animales, hydrolysat, huile végétale, graines de lin, matières minérales, son d'avoine, poudre d'épinard, pulpe d'agrumes séchée, marc de tomate séché, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 75,1 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,4 mg, 3b502 (Manganèse) 7,8 mg, 3b603 (Zinc) 132 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 23,0 % ; Teneur en matières grasses 14,3 % ; Cellulose brute 1,3 % ; Cendres brutes 4,8 % ; Acides gras Oméga-6 3,3 % ; Calcium 0,77 % ; Phosphore 0,66 % ; Sodium 0,29 % ; Potassium 0,71 % ; Magnésium 0,08 % ; Par kg : Vitamine A 9 909 UI, Vitamine D3 693 UI, Vitamine E 967 mg, Vitamine C 117 mg, Bêta-carotène 1,5 mg",
    "protein": 23.0,
    "fat": 14.3,
    "fibre": 1.3,
    "ash": 4.8,
    "moisture": 8,
    "calcium": 0.77,
    "phosphorus": 0.66,
    "omega3": 0.56,
    "omega6": 3.3,
    "kcal_per_kg": 3721,
    "kcal_raw": "3721 kcal/kg, 372 kcal/100g",
    "pack_sizes_kg": [
      1.5,
      3,
      6
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-puppy-medium-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Puppy Medium Poulet",
    "source_name": "Puppy - Croquettes pour Chiot - Moyenne Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-puppy-medium-chicken-dry",
    "age": "chiot",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chiot de moyenne race de moins de 1 an",
    "claims": [
      "développement du cerveau et des yeux (DHA)",
      "protéines de haute qualité",
      "bonne digestion",
      "minéraux équilibrés pour des os et des dents solides",
      "système immunitaire",
      "technologie ActivBiome+ Multi-Benefit",
      "chiennes en gestation ou en lactation"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "maïs",
      "orge",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poisson",
      "poulet",
      "volaille"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 19%; total volaille 29%), brisures de riz, riz complet, graisses animales, maïs, hydrolysat, orge, avoine, pulpe de betterave séchée, matières minérales, protéines déshydratées de maïs, graines de lin, huile végétale, huile de poisson (0,5%), son d'avoine, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 84,8 mg, 3b202 (Iode) 2,8 mg, 3b405 (Cuivre) 9,1 mg, 3b502 (Manganèse) 8,8 mg, 3b603 (Zinc) 141 mg, 3b801 (Sélénium) 0,1 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 27,4 % ; Teneur en matières grasses 17,9 % ; Cellulose brute 1,7 % ; Cendres brutes 7,7 % ; DHA 0,06 % ; Calcium 1,4 % ; Phosphore 1,1 % ; Sodium 0,48 % ; Potassium 0,85 % ; Magnésium 0,09 % ; Par kg : Vitamine A 9 920 UI, Vitamine D3 702 UI, Vitamine E 1 019 mg, Vitamine C 116 mg, Bêta-carotène 2,4 mg",
    "protein": 27.4,
    "fat": 17.9,
    "fibre": 1.7,
    "ash": 7.7,
    "moisture": 8,
    "calcium": 1.4,
    "phosphorus": 1.1,
    "omega3": 0.56,
    "omega6": 2.99,
    "kcal_per_kg": 3749,
    "kcal_raw": "3749 kcal/kg, 375 kcal/100g",
    "pack_sizes_kg": [
      2.5,
      6,
      12,
      14,
      18
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-perfect-weight-adult-medium-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Perfect Weight Adult Medium Poulet",
    "source_name": "Perfect Weight - Croquettes pour Chien Adulte (1+) - Moyenne Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-perfect-weight-medium-chicken-dry",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chien adulte de 1 an et plus ; Moyenne Race ; chien moins actif, stérilisé ou sujet à la prise de poids",
    "claims": [
      "contrôle du poids",
      "cliniquement prouvé pour aider le chien à atteindre et maintenir un poids sain",
      "perte de poids",
      "stérilisé",
      "fibres prébiotiques pour une bonne digestion"
    ],
    "sterilised": true,
    "light": true,
    "grain_free": false,
    "cereals": [
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 10%; total volaille 15%), maïs, protéines déshydratées de maïs, farine de son de pois, froment, brisures de riz, cellulose, hydrolysat, marc de tomate séché, graines de lin, graisses animales, pulpe de betterave séchée, huile de coco (2,2%), matières minérales, carottes séchées. Additifs par kg : 3b103 (Fer) 74,8 mg, 3b202 (Iode) 1,8 mg, 3b405 (Cuivre) 7,4 mg, 3b502 (Manganèse) 7,7 mg, 3b603 (Zinc) 131 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 25,1 % ; Teneur en matières grasses 11,0 % ; Cellulose brute 11,9 % ; Cendres brutes 5,5 % ; Calcium 0,90 % ; Phosphore 0,68 % ; Sodium 0,29 % ; Potassium 0,77 % ; Magnésium 0,12 % ; Par kg : Vitamine A 10 013 UI, Vitamine D3 711 UI, Vitamine E 562 mg, Vitamine C 111 mg, Bêta-carotène 3,1 mg, L-carnitine 345 mg",
    "protein": 25.1,
    "fat": 11.0,
    "fibre": 11.9,
    "ash": 5.5,
    "moisture": 8,
    "calcium": 0.9,
    "phosphorus": 0.68,
    "omega3": 0.66,
    "omega6": 1.97,
    "kcal_per_kg": 3166,
    "kcal_raw": "3166 kcal/kg, 317 kcal/100g",
    "pack_sizes_kg": [
      2,
      12
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-sensitive-stomach-skin-adult-medium-large-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Sensitive Stomach & Skin Adult Medium & Large Poulet",
    "source_name": "Sensitive Stomach & Skin - Croquettes pour Chien Adulte - Moyenne et Grande Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-sensitive-stomach-skin-chicken-dry",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Chien adulte âgé de 1 an et plus ; Moyenne et Grande Race",
    "claims": [
      "digestion sensible",
      "peau sensible",
      "santé digestive et cutanée",
      "aliment hautement digestible",
      "fibre prébiotique (pulpe de betterave)",
      "œufs issus d'élevages hors-cage"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "maïs",
      "orge",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 9%; total volaille 15%), brisures de riz, maïs, riz complet, farine de protéines de maïs, orge, avoine, graisses animales, hydrolysat, huile végétale, pulpe de betterave séchée (2,5%), graines de lin, matières minérales, œufs en poudre. Additifs par kg : 3b103 (Fer) 76,0 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,5 mg, 3b502 (Manganèse) 7,9 mg, 3b603 (Zinc) 133 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 22,3 % ; Teneur en matières grasses 14,0 % ; Cellulose brute 1,7 % ; Cendres brutes 5,0 % ; Acides gras Oméga-6 3,4 % ; Calcium 0,80 % ; Phosphore 0,68 % ; Sodium 0,25 % ; Potassium 0,66 % ; Magnésium 0,09 % ; Par kg : Vitamine A 7 725 UI, Vitamine D3 651 UI, Vitamine E 550 mg, Vitamine C 91 mg, Bêta-carotène 1,6 mg",
    "protein": 22.3,
    "fat": 14.0,
    "fibre": 1.7,
    "ash": 5.0,
    "moisture": 8,
    "calcium": 0.8,
    "phosphorus": 0.68,
    "omega3": 0.55,
    "omega6": 3.4,
    "kcal_per_kg": 3695,
    "kcal_raw": "3695 kcal/kg, 370 kcal/100g",
    "pack_sizes_kg": [
      2.5,
      12,
      14
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-mature-adult-7-plus-medium-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Mature Adult 7+ Medium Poulet",
    "source_name": "Mature - Croquettes pour Chien Mature - Moyenne Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-mature-adult-7-medium-chicken-dry",
    "age": "senior",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chien mature de moyenne race de 7 ans et plus",
    "claims": [
      "technologie ActivBiome+ Multi-Benefit",
      "peau et pelage en bonne santé",
      "protéines de haute qualité",
      "santé optimale du cœur et des reins",
      "aliment facile à digérer"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs"
    ],
    "animal_sources": [
      "animal non précisé",
      "crustacé",
      "dinde",
      "porc",
      "poulet",
      "volaille"
    ],
    "ingredients": "Maïs, froment, protéines déshydratées de poulet et de dinde (poulet 7%; total volaille 12%), graisses animales, hydrolysat, huile végétale, graines de lin, pulpe de betterave séchée, matières minérales, son d'avoine, fructo-oligosaccharides, cartilage de porc (source de sulfate de chondroïtine), hydrolysat de coquille de crustacé (source de glucosamine). Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): Son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 76,4 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,5 mg, 3b502 (Manganèse) 7,9 mg, 3b603 (Zinc) 134 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 17,5 % ; Teneur en matières grasses 13,3 % ; Cellulose brute 1,9 % ; Cendres brutes 4,7 % ; Acides gras Oméga-6 3,9 % ; Calcium 0,77 % ; Phosphore 0,57 % ; Sodium 0,23 % ; Potassium 0,69 % ; Magnésium 0,10 % ; Par kg : Vitamine A 9 562 UI, Vitamine D3 704 UI, Vitamine E 553 mg, Vitamine C 95 mg, Bêta-carotène 1,5 mg",
    "protein": 17.5,
    "fat": 13.3,
    "fibre": 1.9,
    "ash": 4.7,
    "moisture": 8,
    "calcium": 0.77,
    "phosphorus": 0.57,
    "omega3": 0.74,
    "omega6": 3.9,
    "kcal_per_kg": 3638,
    "kcal_raw": "3638 kcal/kg, 364 kcal/100g",
    "pack_sizes_kg": [
      2.5,
      12,
      14,
      18
    ],
    "amazon_asin": "B087D6DWK4",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-mature-adult-6-plus-large-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Mature Adult 6+ Large Poulet",
    "source_name": "Mature - Croquettes pour Chien Mature - Grande Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-mature-adult-6-large-breed-chicken-dry",
    "age": "senior",
    "sizes": [
      "grand",
      "géant"
    ],
    "size_text": "Chien mature de grande race de 6 ans et plus ; races grandes/géantes (25 kg+)",
    "claims": [
      "santé articulaire",
      "peau et pelage",
      "santé du cœur et des reins",
      "digestion facile",
      "technologie ActivBiome+ Multi-Benefit"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs"
    ],
    "animal_sources": [
      "animal non précisé",
      "crustacé",
      "dinde",
      "porc",
      "poulet",
      "volaille"
    ],
    "ingredients": "Froment, maïs, protéines déshydratées de poulet et de dinde (poulet 6%; total volaille 9%), graisses animales, hydrolysat, protéines déshydratées de maïs, huile végétale, farine de son de pois, graines de lin, matières minérales, son d'avoine, fructo-oligosaccharides, cartilage de porc (source de sulfate de chondroïtine), hydrolysat de coquille de crustacé (source de glucosamine). Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %) : son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 88,1 mg, 3b202 (Iode) 2,2 mg, 3b405 (Cuivre) 8,7 mg, 3b502 (Manganèse) 9,1 mg, 3b603 (Zinc) 154 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 17,4 % ; Teneur en matières grasses 13,9 % ; Cellulose brute 3,1 % ; Acides gras Oméga-6 3,8 % ; Cendres brutes 4,6 % ; Calcium 0,71 % ; Phosphore 0,56 % ; Sodium 0,23 % ; Potassium 0,69 % ; Magnésium 0,10 % ; Par kg : Vitamine A 9 871 UI, Vitamine D3 702 UI, Vitamine E 618 mg, Vitamine C 100 mg, Bêta-carotène 1,6 mg, Glucosamine 400 mg, Sulfate de chondroïtine 431 mg",
    "protein": 17.4,
    "fat": 13.9,
    "fibre": 3.1,
    "ash": 4.6,
    "moisture": 8,
    "calcium": 0.71,
    "phosphorus": 0.56,
    "omega3": 0.73,
    "omega6": 3.8,
    "kcal_per_kg": 3627,
    "kcal_raw": "3627 kcal/kg, 363 kcal/100 g",
    "pack_sizes_kg": [
      12,
      14,
      18
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-perfect-weight-adult-small-mini-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Perfect Weight Adult Small & Mini Poulet",
    "source_name": "Perfect Weight - Croquettes pour Chien Adulte (1+) - Petite Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/sp-canine-science-plan-adult-perfect-weight-mini-with-chicken-dry",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Chien adulte de 1 an et plus pesant jusqu'à 10 kg à l'âge adulte et étant légèrement en surpoids ou ayant tendance à prendre du poids",
    "claims": [
      "contrôle du poids",
      "cliniquement prouvé pour aider à atteindre et maintenir un poids sain",
      "perte de poids",
      "fibres prébiotiques pour une bonne digestion",
      "L-carnitine et huile de coco pour favoriser le métabolisme"
    ],
    "sterilised": false,
    "light": true,
    "grain_free": false,
    "cereals": [
      "froment",
      "maïs"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille"
    ],
    "ingredients": "Froment, farine de protéines de maïs, protéines déshydratées de poulet et de dinde (poulet 9%; total volaille 14%), farine de son de pois, maïs, hydrolysat, marc de tomate déshydraté, cellulose, graines de lin, graisses animales, pulpe de betterave séchée, huile de noix de coco, matières minérales, carottes déshydratées. Additifs par kg : 3b103 (Fer) 75,2 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,4 mg, 3b502 (Manganèse) 7,8 mg, 3b603 (Zinc) 132 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 26,2 % ; Teneur en matières grasses 11,0 % ; Cellulose brute 12,2 % ; Cendres brutes 5,3 % ; Calcium 0,79 % ; Phosphore 0,64 % ; Sodium 0,27 % ; Potassium 0,80 % ; Magnésium 0,13 % ; Par kg : Vitamine A 10 014 UI, Vitamine D3 714 UI, Vitamine E 730 mg, Vitamine C 121 mg, Bêta-carotène 1,6 mg",
    "protein": 26.2,
    "fat": 11.0,
    "fibre": 12.2,
    "ash": 5.3,
    "moisture": 8,
    "calcium": 0.79,
    "phosphorus": 0.64,
    "omega3": 0.67,
    "omega6": 2.11,
    "kcal_per_kg": 3159,
    "kcal_raw": "3159 kcal/kg, 316 kcal/100g",
    "pack_sizes_kg": [
      1.5,
      6
    ],
    "amazon_asin": "B083SPG49X",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-sensitive-stomach-skin-adult-small-mini-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Sensitive Stomach & Skin Adult Small & Mini Poulet",
    "source_name": "Sensitive Stomach & Skin - Croquettes pour Chien Adulte - Petite et très Petite Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/sp-canine-science-plan-adult-small-and-miniature-sensitive-stomach-skin-with-chicken-dry",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Petite et très Petite Race ; chien adulte âgé de 1 an et plus, notamment en cas d'estomac ou de peau sensible",
    "claims": [
      "digestion sensible",
      "peau sensible",
      "aliment hautement digestible",
      "fibre prébiotique (pulpe de betterave)"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "maïs",
      "orge",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 9%; total volaille 15%), brisures de riz, maïs, riz complet, protéines déshydratées de maïs, orge, avoine, graisses animales, hydrolysat, huile végétale, pulpe de betterave séchée (2,5%), graines de lin, matières minérales, œufs en poudre. Additifs par kg : 3b103 (Fer) 76,4 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,5 mg, 3b502 (Manganèse) 7,9 mg, 3b603 (Zinc) 134 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 22,5% ; Teneur en matières grasses 14,2% ; Cellulose brute 1,7% ; Cendres brutes 5,0% ; Acides gras Oméga-6 3,6% ; Calcium 0,80% ; Phosphore 0,68% ; Sodium 0,26% ; Potassium 0,66% ; Magnésium 0,09% ; par kg: Vitamine A 7 766UI, Vitamine D3 655UI, Vitamine E 842mg, Vitamine C 143mg, Bêta-carotène 2,0mg",
    "protein": 22.5,
    "fat": 14.2,
    "fibre": 1.7,
    "ash": 5.0,
    "moisture": 8,
    "calcium": 0.8,
    "phosphorus": 0.68,
    "omega3": 0.58,
    "omega6": 3.6,
    "kcal_per_kg": 3695,
    "kcal_raw": "3695 kcal/kg, 370 kcal/100g",
    "pack_sizes_kg": [
      1.5
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-puppy-large-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Puppy Large Poulet",
    "source_name": "Puppy - Croquettes pour Chiot - Grande Race",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-puppy-large-breed-chicken-dry",
    "age": "chiot",
    "sizes": [
      "grand",
      "géant"
    ],
    "size_text": "Chiot de grande race de moins de 1 an ; plus de 25 kg à l'âge adulte",
    "claims": [
      "développement du cerveau et des yeux (DHA)",
      "protéines de haute qualité",
      "bonne digestion",
      "teneur optimale en calcium pour une croissance osseuse contrôlée",
      "technologie ActivBiome+ Multi-Benefit",
      "système immunitaire",
      "œufs issus d'élevages hors cage"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 19% ; total volaille 29%), brisures de riz, maïs, hydrolysat, graisses animales, œufs en poudre, cellulose, graines de lin, matières minérales, pulpe de betterave séchée, huile de poisson (1,3%), huile végétale, son d'avoine, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %) : son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 82,2 mg, 3b202 (Iode) 2,9 mg, 3b405 (Cuivre) 8,9 mg, 3b502 (Manganèse) 8,5 mg, 3b603 (Zinc) 135 mg, 3b801 (Sélénium) 0,1 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 29,2 % ; Teneur en matières grasses 14,4 % ; Cellulose brute 2,7 % ; Cendres brutes 6,4 % ; DHA 0,14 % ; Calcium 1,1 % ; Phosphore 0,95 % ; Sodium 0,48 % ; Potassium 0,71 % ; Magnésium 0,08 % ; Par kg : Vitamine A 10 203 UI, Vitamine D3 724 UI, Vitamine E 609 mg, Vitamine C 126 mg, Bêta-carotène 1,5 mg",
    "protein": 29.2,
    "fat": 14.4,
    "fibre": 2.7,
    "ash": 6.4,
    "moisture": 8,
    "calcium": 1.1,
    "phosphorus": 0.95,
    "omega3": 0.95,
    "omega6": 2.22,
    "kcal_per_kg": 3953,
    "kcal_raw": "3953 kcal/kg, 395 kcal/100 g",
    "pack_sizes_kg": [
      6,
      12,
      16
    ],
    "amazon_asin": "B087Z83XC6",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-puppy-small-mini-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Puppy Small & Mini Poulet",
    "source_name": "Puppy Small & Mini - Croquettes pour Chiot - Petite et très Petite Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-puppy-small-mini-chicken-dry",
    "age": "chiot",
    "sizes": [
      "mini"
    ],
    "size_text": "Chiot de petite et très petite race de moins de 1 an",
    "claims": [
      "développement du cerveau et des yeux (DHA)",
      "protéines de haute qualité",
      "bonne digestion",
      "minéraux équilibrés pour des os et des dents solides",
      "petites croquettes adaptées aux petites races",
      "système immunitaire"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poisson",
      "poulet",
      "volaille"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 19%; total volaille 29%), brisures de riz, froment, graisses animales, maïs, hydrolysat, pulpe de betterave séchée, protéines déshydratées de maïs, matières minérales, graines de lin, huile de poisson (1,5%), huile végétale, son d'avoine, fructo-oligosaccharides, marc de tomate séché, pulpe d'agrumes séchée, poudre d'épinard. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %) : Son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 86,7 mg, 3b202 (Iode) 3,1 mg, 3b405 (Cuivre) 9,4 mg, 3b502 (Manganèse) 9,0 mg, 3b603 (Zinc) 142 mg, 3b801 (Sélénium) 0,1 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 27,7% ; Teneur en matières grasses 18,1% ; Cellulose brute 1,3% ; Cendres brutes 7,0% ; DHA 0,16% ; Calcium 1,3% ; Phosphore 1,0% ; Sodium 0,48% ; Potassium 0,73% ; Magnésium 0,08% ; Par kg : Vitamine A 9 708UI, Vitamine D3 670UI, Vitamine E 703mg, Vitamine C 116mg, Bêta-carotène 1,5mg",
    "protein": 27.7,
    "fat": 18.1,
    "fibre": 1.3,
    "ash": 7.0,
    "moisture": 8,
    "calcium": 1.3,
    "phosphorus": 1.0,
    "omega3": 0.98,
    "omega6": 2.64,
    "kcal_per_kg": 3830,
    "kcal_raw": "3830 kcal/kg, 383 kcal/100g",
    "pack_sizes_kg": [
      1.5,
      3,
      6
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-adult-medium-agneau-riz",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Adult Medium Agneau & Riz",
    "source_name": "Adult - Croquettes pour Chien Adulte - Moyenne Race - à l'Agneau + Riz",
    "source_url": "https://www.hillspet.fr/dog-food/sp-canine-science-plan-adult-advanced-fitness-medium-lamb-and-rice-dry",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chien adulte de moyenne race de 1 à 6 ans",
    "claims": [
      "peau et pelage en bonne santé",
      "agneau et riz de haute qualité pour une bonne digestion",
      "protéines de haute qualité",
      "technologie ActivBiome+ Multi-Benefit"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "agneau",
      "animal non précisé"
    ],
    "ingredients": "Brisures de riz (20%), froment, maïs, farine de soja, protéines d'agneau déshydratées (9%), graisses animales, protéines déshydratées de maïs, huile végétale, hydrolysat, graines de lin, matières minérales, son d'avoine, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %) : Son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 83,8 mg, 3b202 (Iode) 2,1 mg, 3b405 (Cuivre) 8,3 mg, 3b502 (Manganèse) 8,7 mg, 3b603 (Zinc) 147 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 21,5 % ; Teneur en matières grasses 14 % ; Cellulose brute 1,4 % ; Cendres brutes 4,8 % ; Acides gras Oméga-6 3,5 % ; Calcium 0,71 % ; Phosphore 0,64 % ; Sodium 0,23 % ; Potassium 0,72 % ; Magnésium 0,11 % ; Par kg : Vitamine A 9 039 UI, Vitamine D3 732 UI, Vitamine E 731 mg, Vitamine C 105 mg, Bêta-carotène 1,5 mg",
    "protein": 21.5,
    "fat": 14,
    "fibre": 1.4,
    "ash": 4.8,
    "moisture": 8,
    "calcium": 0.71,
    "phosphorus": 0.64,
    "omega3": 0.55,
    "omega6": 3.5,
    "kcal_per_kg": 3718,
    "kcal_raw": "3718 kcal/kg, 372 kcal/100 g",
    "pack_sizes_kg": [
      2.5,
      12,
      14,
      18
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "hills-light-adult-medium-poulet",
    "brand": "Hill's",
    "range": "Science Plan",
    "name": "Light Adult Medium Poulet",
    "source_name": "Light - Croquettes pour Chien Adulte - Moyenne Race - au Poulet",
    "source_url": "https://www.hillspet.fr/dog-food/science-plan-adult-light-chicken-dry",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Chien adulte de moyenne race de 1 à 6 ans",
    "claims": [
      "light",
      "faible teneur en calories",
      "L-carnitine",
      "contrôle de la satiété",
      "peau et pelage en bonne santé",
      "technologie ActivBiome+ Multi-Benefit"
    ],
    "sterilised": false,
    "light": true,
    "grain_free": false,
    "cereals": [
      "avoine",
      "froment",
      "maïs"
    ],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poulet",
      "volaille"
    ],
    "ingredients": "Protéines déshydratées de poulet et de dinde (poulet 12%; total volaille 19%), maïs, farine de son de pois, froment, protéines déshydratées de maïs, hydrolysat, cellulose, pulpe de betterave séchée, graisses animales, huile végétale, matières minérales, graines de lin, son d'avoine, fructo-oligosaccharides. Mélange prébiotique ActivBiome+ Multi Benefit (0,6 %): Son d'avoine, fructo-oligosaccharides. Additifs par kg : 3b103 (Fer) 75,4 mg, 3b202 (Iode) 1,9 mg, 3b405 (Cuivre) 7,4 mg, 3b502 (Manganèse) 7,8 mg, 3b603 (Zinc) 132 mg, 3b801 (Sélénium) 0,2 mg ; avec un antioxydant naturel.",
    "analytical_raw": "CONSTITUANTS ANALYTIQUES : Protéines 25,0 % ; Teneur en matières grasses 10,7 % ; Cellulose brute 12,4 % ; Cendres brutes 5,3 % ; Calcium 0,85 % ; Phosphore 0,60 % ; Sodium 0,27 % ; Potassium 0,77 % ; Magnésium 0,13 % ; Vitamine A 8 829 UI ; Vitamine D3 731 UI ; Vitamine E 586 mg ; Vitamine C 109 mg ; Bêta-carotène 1,5 mg ; L-carnitine 335 mg ; Énergie métabolisable 3 120 kcal/kg",
    "protein": 25.0,
    "fat": 10.7,
    "fibre": 12.4,
    "ash": 5.3,
    "moisture": 8,
    "calcium": 0.85,
    "phosphorus": 0.6,
    "omega3": 0.39,
    "omega6": 2.88,
    "kcal_per_kg": 3128,
    "kcal_raw": "Teneur calorique : 3128 kcal/kg, 313 kcal/100 g (la liste des constituants analytiques indique aussi « Énergie métabolisable : 3 120 kcal/kg »)",
    "pack_sizes_kg": [
      2.5,
      12,
      14
    ],
    "amazon_asin": "B085PH6S81",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "nath-adult-toy",
    "brand": "Nath",
    "range": "Nath",
    "name": "Adult Toy",
    "source_name": "Nath - Croquettes pour Chien Adulte Toy - 2Kg",
    "source_url": "https://www.animalis.com/nath-croquettes-pour-chien-adulte-toy-2kg-862176_M.html",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Croquettes hautement appétissantes pour chiens adultes de race toy (rations données pour 2-3 kg, 3-4 kg, 4-5 kg)",
    "claims": [
      "Facile à digérer",
      "Aide au maintien optimal des articulations",
      "Prend soin de la peau et contribue au maintien d'un pelage brillant et soyeux",
      "Contribue au maintien de la fonction immunitaire"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poulet",
      "saumon",
      "volaille"
    ],
    "ingredients": "Poulet déshydraté (24%), riz brun (23%), pois (16%), riz (13%), graisse de volaille (9%), protéines animales hydrolysées (6%), pulpe de betterave déshydratée, substances minérales, huile de saumon (1%), chicorée déshydratée (1%), levure de bière déshydratée, parois de levures (0,5%) (source de MOS (mannane-oligosaccharides) et bêta-glucanes), herbes et fruits déshydratés (0,03%) (thé vert déshydraté (0,01%), cannelle de Ceylan déshydratée, thym déshydraté, raisin déshydraté, mélisse officinale déshydratée, eugénol déshydraté, curcuma longa déshydraté, agrumes déshydratés), glucosamine (200 mg/kg), sulfate de chondroïtine (150 mg/kg), airelles déshydratées. Additifs nutritionnels : Vitamine A 20 000 UI, Vitamine D3 1 000 UI, Vitamine E 350 mg, Fer (sulfate de fer (II), monohydraté) 60,0 mg, Fer (chélate de fer (II) avec des acides aminés) 30,0 mg, Cuivre (sulfate de cuivre (II) pentahydraté) 10,0 mg, Cuivre (chélate de cuivre (II) d'acides aminés hydraté) 3,0 mg, Zinc (sulfate de zinc monohydraté) 70,0 mg, Zinc (chélate de zinc d'acides aminés hydraté) 30,0 mg, Manganèse (sulfate manganeux, monohydraté) 30,0 mg, Manganèse (chélate de manganèse d'acides aminés, hydraté) 10,0 mg, Iode (iodate de calcium anhydre) 1,5 mg, Sélénium (sélénite de sodium) 0,2 mg.",
    "analytical_raw": "Protéine : 28,0% ; Teneur en matières grasses : 16,0% ; Fibre brute : 2,3% ; Matière inorganique : 6,5% ; Calcium : 1,0% ; Phosphore : 0,8% ; Énergie métabolisable : 3 860 kcal/kg",
    "protein": 28.0,
    "fat": 16.0,
    "fibre": 2.3,
    "ash": 6.5,
    "moisture": null,
    "calcium": 1.0,
    "phosphorus": 0.8,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3860,
    "kcal_raw": "Énergie métabolisable : 3 860 kcal/kg",
    "pack_sizes_kg": [
      2
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "nath-senior-mini",
    "brand": "Nath",
    "range": "Nath",
    "name": "Senior Mini",
    "source_name": "Nath - Croquettes pour Chien Senior Mini - 3Kg",
    "source_url": "https://www.animalis.com/nath-croquettes-pour-chien-senior-mini-3kg-862178_M.html",
    "age": "senior",
    "sizes": [
      "mini"
    ],
    "size_text": "Croquettes pour chiens seniors de petite race (rations données pour 2-3 kg et 3-4 kg)",
    "claims": [
      "sans céréales",
      "Faciles à digérer",
      "Contribue à l'entretien des articulations",
      "Aide à renforcer le système immunitaire"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "animal non précisé",
      "poulet",
      "volaille"
    ],
    "ingredients": "Poulet 36% (21% poulet déshydraté, 15% de poulet frais), pomme de terre déshydratée (15%), pois, patate douce, pois cassés, fibres végétales, pulpe de betterave déshydratée, protéines animales hydrolysées, graisse de volaille, chicorée déshydratée (0,8%), substances minérales, levure de bière déshydratée, parois de levures (0,5%) (source de MOS (mannane-oligosaccharides) et bêta-glucanes), fibre de psyllium, herbes et fruits déshydratés (0,03%) (thé vert déshydraté (0,01%), cinnamomum verum déshydraté, thym déshydraté, vitis vinifera déshydratée, melissa officinalis déshydratée, eugenol déshydraté, curcuma longa déshydratée, agrumes déshydratés), airelles déshydratées, glucosamine (300 mg/kg), sulfate de chondroïtine (200 mg/kg). Additifs nutritionnels : Vitamine A 20 000 UI, Vitamine D3 1 000 UI, Vitamine E 350 mg, Taurine 1 000 mg, L-carnitine 50 mg, Fer (sulfate de fer (II), monohydraté) 60,0 mg, Fer (chélate de fer (II) avec des acides aminés) 30,0 mg, Cuivre (sulfate de cuivre (II) pentahydraté) 10,0 mg, Cuivre (chélate de cuivre (II) d'acides aminés hydraté) 3,0 mg, Zinc (sulfate de zinc monohydraté) 70,0 mg, Zinc (chélate de zinc d'acides aminés hydraté) 30,0 mg, Manganèse (sulfate manganeux, monohydraté) 30,0 mg, Manganèse (chélate de manganèse d'acides aminés, hydraté) 10,0 mg, Iode (iodate de calcium anhydre) 1,5 mg, Sélénium (sélénite de sodium) 0,2 mg.",
    "analytical_raw": "Protéine : 28,0% ; Teneur en matières grasses : 8,0% ; Fibre brute : 5,5% ; Matière inorganique : 7,5% ; Calcium : 1,3% ; Phosphore : 1,0% ; Énergie métabolisable : 3 240 kcal/kg",
    "protein": 28.0,
    "fat": 8.0,
    "fibre": 5.5,
    "ash": 7.5,
    "moisture": null,
    "calcium": 1.3,
    "phosphorus": 1.0,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3240,
    "kcal_raw": "Énergie métabolisable : 3 240 kcal/kg",
    "pack_sizes_kg": [
      3
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-mini-adult",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Mini Adult",
    "source_name": "Mini Adult",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/mini-adult-3001",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Cet aliment convient aux chiens de petite taille pesant jusqu’à 10 kg et âgés de plus de 10 mois.",
    "claims": [
      "MAINTIEN DU POIDS",
      "DES OS FORTS ET SAINS",
      "SOUTIEN OPTIMAL DE LA SANTÉ",
      "APPÉTENCE RENFORCÉE"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "orge"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "porc",
      "volaille"
    ],
    "ingredients": "farine de blé, protéines de volaille déshydratées, farine de maïs, graisses animales, protéines animales hydrolysées, protéines de porc déshydratées, maïs, orge, blé, gluten de maïs, protéine de pois, substances minérales, pulpe de betterave, huile de soja, produits de levures, fructo-oligosaccharides, huile de poissons, huile d’algues Schizochytrium sp.",
    "analytical_raw": "Protéine : 27,0 % - Cellulose brute : 1,4 % - Teneur en matières grasses : 16,0 % - Cendres brutes : 6,7 % - Énergie métabolisable : 3916 kcal/kg",
    "protein": 27.0,
    "fat": 16.0,
    "fibre": 1.4,
    "ash": 6.7,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3916,
    "kcal_raw": "Énergie métabolisable : 3916 kcal/kg",
    "pack_sizes_kg": [
      2,
      4,
      8
    ],
    "amazon_asin": "B0CYH5M876",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-maxi-adult",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Maxi Adult",
    "source_name": "Maxi Adult",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/maxi-adult-3007",
    "age": "adulte",
    "sizes": [
      "grand"
    ],
    "size_text": "Aliment complet pour chiens - Pour chiens adultes de grandes races (de 26 à 44 kg) - À partir de 15 mois",
    "claims": [
      "SANTÉ DIGESTIVE",
      "SOUTIEN DES OS ET DES ARTICULATIONS",
      "SOUTIEN OPTIMAL DE LA SANTÉ",
      "TAILLE DE CROQUETTE ADAPTÉE"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "orge"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "porc",
      "volaille"
    ],
    "ingredients": "protéines de volaille déshydratées, farine de blé, maïs, graisses animales, blé, protéines animales hydrolysées, farine de maïs, protéines de porc déshydratées, orge, gluten de maïs, pulpe de betterave, protéine de pois, substances minérales, huile de soja, produits de levures, huile de poissons, huile d'algues Schizochytrium sp., glucosamine issue de la fermentation, cartilage hydrolysé (source de chondroïtine)",
    "analytical_raw": "Protéine : 26,0 % - Cellulose brute : 1,3 % - Teneur en matières grasses : 17,0 % - Cendres brutes : 7,5 % - Énergie métabolisable : 3937 kcal/kg",
    "protein": 26.0,
    "fat": 17.0,
    "fibre": 1.3,
    "ash": 7.5,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3937,
    "kcal_raw": "Énergie métabolisable : 3937 kcal/kg",
    "pack_sizes_kg": [
      4,
      10,
      15
    ],
    "amazon_asin": "B01KWC04KG",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-mini-puppy",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Mini Puppy",
    "source_name": "Mini Puppy",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/mini-puppy-3000",
    "age": "chiot",
    "sizes": [
      "mini"
    ],
    "size_text": "Cette formule convient aux chiots âgés de 2 à 10 mois qui devraient atteindre un poids adulte compris entre 1 et 10 kg.",
    "claims": [
      "Développement cérébral",
      "Teneur en énergie optimale",
      "Système immunitaire fort",
      "Soutien du microbiome"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "volaille"
    ],
    "ingredients": "protéines de volaille déshydratées, riz, graisses animales, gluten de blé*, maïs, pulpe de betterave, farine de maïs, protéines animales hydrolysées, gluten de maïs, sels minéraux, huile de soja, huile de poisson, fructo-oligosaccharides, levures hydrolysées (source de mannan-oligosaccharides et de bêta-glucanes) (0,30 %), huile d'algues Schizochytrium sp. (source de DHA), jus de Yucca schidigera, farine de tagète",
    "analytical_raw": "Protéine : 31,0 % - Teneur en matières grasses : 20,0% - Cendres brutes : 8,0 % - Cellulose brute : 1,4 % - Acide gras oméga-3 (DHA) : 0,17 % - Vitamine E : 500 mg/kg - Vitamine C : 400 mg/kg",
    "protein": 31.0,
    "fat": 20.0,
    "fibre": 1.4,
    "ash": 8.0,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": 0.17,
    "omega6": null,
    "kcal_per_kg": 4072,
    "kcal_raw": "Energie métabolisable : 4072 kcal/kg",
    "pack_sizes_kg": [
      2,
      4,
      8
    ],
    "amazon_asin": "B007RBDHA0",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-medium-puppy",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Medium Puppy",
    "source_name": "Medium Puppy",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/medium-puppy-3003",
    "age": "chiot",
    "sizes": [
      "moyen"
    ],
    "size_text": "Cette formule convient aux chiots âgés de 2 à 12 mois qui devraient atteindre un poids adulte compris entre 11 et 25 kg.",
    "claims": [
      "Teneur en énergie optimale",
      "Soutien du microbiome",
      "Développement cérébral",
      "Système immunitaire fort"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "porc",
      "volaille"
    ],
    "ingredients": "protéines de volaille déshydratées, graisses animales, maïs, gluten de blé*, pulpe de betterave, protéines de porc déshydratées*, gluten de maïs, riz, farine de blé, protéines animales hydrolysées, blé, farine de maïs, sels minéraux, huile de soja, produits de levures, huile de poisson, fructo-oligosaccharides, levures hydrolysées (source de mannan-oligosaccharides et de bêta-glucanes) (0,30 %), huile d'algues Schizochytrium sp. (source de DHA), jus de Yucca schidigera, farine de tagète. * L.I.P. : protéine sélectionnée pour sa très haute digestibilité",
    "analytical_raw": "Protéine : 32,0 % - Teneur en matières grasses : 20,4 % - Cendres brutes : 8,3 % - Cellulose brute : 1,6 % - Acide gras oméga-3 (DHA) : 0,18 % - Vitamine E : 510 mg/kg - Vitamine C : 400 mg/kg",
    "protein": 32.0,
    "fat": 20.4,
    "fibre": 1.6,
    "ash": 8.3,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": 0.18,
    "omega6": null,
    "kcal_per_kg": 4125,
    "kcal_raw": "4125 kcal/kg (énergie métabolisable)",
    "pack_sizes_kg": [
      4,
      10,
      15
    ],
    "amazon_asin": "B000VJU2P8",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-maxi-puppy",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Maxi Puppy",
    "source_name": "Maxi Puppy",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/maxi-puppy-3006",
    "age": "chiot",
    "sizes": [
      "grand"
    ],
    "size_text": "Aliment complet pour chiens - Pour chiots de grandes races (poids adulte de 26 à 44 kg) - Jusqu'à 15 mois",
    "claims": [
      "Système immunitaire fort",
      "Développement cérébral",
      "Soutien du microbiome",
      "Teneur en énergie optimale"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "porc",
      "volaille"
    ],
    "ingredients": "protéines de volaille déshydratées, farine de maïs, riz, protéines de porc déshydratées*, graisses animales, maïs, gluten de blé*, farine de blé, protéines animales hydrolysées, sels minéraux, pulpe de betterave, gluten de maïs, fibres végétales, huile de soja, huile de poisson, fructo-oligosaccharides, téguments et graines de psyllium, levures hydrolysées (source de mannan-oligosaccharides et de bêta-glucanes) (0,30 %), huile d'algues Schizochytrium sp. (source de DHA), jus de Yucca schidigera, farine de tagète, glucosamine issue de la fermentation, cartilage hydrolysé (source de chondroïtine). * L.I.P. : protéine sélectionnée pour sa très haute digestibilité",
    "analytical_raw": "Protéine : 30,0 % - Teneur en matières grasses : 16,0 % - Cendres brutes : 8,2 % - Cellulose brute : 2,5 % - Acide gras oméga-3 (DHA) : 0,16 % - Vitamine E : 480 mg/kg - Vitamine C : 390 mg/kg",
    "protein": 30.0,
    "fat": 16.0,
    "fibre": 2.5,
    "ash": 8.2,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": 0.16,
    "omega6": null,
    "kcal_per_kg": 3791,
    "kcal_raw": "3791 kcal/kg (énergie métabolisable)",
    "pack_sizes_kg": [
      4,
      10,
      15
    ],
    "amazon_asin": "B0BXF9JXPN",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-labrador-retriever-adult",
    "brand": "Royal Canin",
    "range": "Breed Health Nutrition",
    "name": "Labrador Retriever Adult",
    "source_name": "Labrador Retriever Adulte",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/labrador-retriever-adult-2487",
    "age": "adulte",
    "sizes": [
      "grand"
    ],
    "size_text": null,
    "claims": [
      "POIDS DE FORME",
      "SOUTIEN DES OS ET DES ARTICULATIONS",
      "SANTE DE LA PEAU ET DU PELAGE",
      "CROQUETTE DE CONCEPTION EXCLUSIVE"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "volaille"
    ],
    "ingredients": "protéines de volaille déshydratées, riz, blé, maïs, graisses animales, gluten de blé*, protéines animales hydrolysées, gluten de maïs, protéine de pois, pulpe de betterave, fibres végétales, produits de levures, huile de poissons, substances minérales, huile de soja, téguments et graines de psyllium, fructo-oligosaccharides, glucosamine issue de la fermentation, huile de bourrache (0,1 %), farine de tagète, cartilage hydrolysé (source de chondroïtine)",
    "analytical_raw": "Protéine : 30,0 % - Cellulose brute : 3,4 % - Teneur en matières grasses : 13,0 % - Cendres brutes : 6,7 % - EPA+DHA : 0,4 %",
    "protein": 30.0,
    "fat": 13.0,
    "fibre": 3.4,
    "ash": 6.7,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3640,
    "kcal_raw": "Énergie métabolisable : 3640 kcal/kg",
    "pack_sizes_kg": [
      3,
      12
    ],
    "amazon_asin": "B00KHU0ZBW",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-medium-adult-poulet",
    "brand": "Purina Pro Plan",
    "range": "Everyday Nutrition",
    "name": "Medium Adult Poulet",
    "source_name": "PRO PLAN® MEDIUM ADULT EVERYDAY NUTRITION - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-adulte-medium-poulet",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Aliment complet pour chiens adultes de taille moyenne.",
    "claims": [
      "Favorise le maintien de la bonne santé au quotidien.",
      "Absorption supérieure des nutriments pour satisfaire les besoins de votre chien.",
      "Aide à garder le pelage de votre chien brillant des racines jusqu'aux pointes.",
      "Une combinaison de nutriments essentiels pour aider à soutenir la bonne santé des articulations.",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (20%) (dont dos et coffre), Blé, Protéines de volaille déshydratées, Maïs, Riz (9%), Graisses animales, Pulpe de betterave déshydratée, Hydrolysat, Farine de soja, Farine de protéines de maïs, Gluten de blé, Substances minérales, Œufs déshydratés, Huile de poisson",
    "analytical_raw": "Protéine: 26,0% - Teneur en matières grasses: 16,0% - Cendres brutes: 7,5% - Cellulose brute: 2,0%",
    "protein": 26.0,
    "fat": 16.0,
    "fibre": 2.0,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.32,
    "phosphorus": 0.87,
    "omega3": 0.3,
    "omega6": 2.1,
    "kcal_per_kg": 3890,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 389 kcal / 100g",
    "pack_sizes_kg": [
      3
    ],
    "amazon_asin": "B00Y9SSYJS",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-large-robust-adult-poulet",
    "brand": "Purina Pro Plan",
    "range": "Everyday Nutrition",
    "name": "Large Robust Adult Poulet",
    "source_name": "PRO PLAN® LARGE ROBUST ADULT EVERYDAY NUTRITION - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-adulte-large-robuste",
    "age": "adulte",
    "sizes": [
      "grand"
    ],
    "size_text": "Aliment complet pour chiens adultes de grande taille de morphotype robuste.",
    "claims": [
      "Favorise le maintien de la bonne santé au quotidien.",
      "Absorption supérieure des nutriments pour satisfaire les besoins de votre chien.",
      "Aide à garder le pelage de votre chien brillant des racines jusqu'aux pointes.",
      "Formulé pour les chiens de grande taille de morphotype robuste.",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (19%) (dont dos et coffre), Riz (15%), Protéines de volaille déshydratées, Blé, Maïs, Farine basse de blé, Hydrolysat, Pulpe de betterave déshydratée, Farine de soja, Gluten de blé, Graisses animales, Farine de protéines de maïs, Huile de poisson, Substances minérales, Œufs déshydratés",
    "analytical_raw": "Protéine: 27,0% - Teneur en matières grasses: 12,0% - Cendres brutes: 7,5% - Cellulose brute: 2,5% - Taurine: 0,1% - L-Carnitine: 0.02%",
    "protein": 27.0,
    "fat": 12.0,
    "fibre": 2.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.49,
    "phosphorus": 0.99,
    "omega3": 0.3,
    "omega6": 1.7,
    "kcal_per_kg": 3680,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 368 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      14
    ],
    "amazon_asin": "B00Y9SSX4Y",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-small-mini-adult-poulet",
    "brand": "Purina Pro Plan",
    "range": "Everyday Nutrition",
    "name": "Small & Mini Adult Poulet",
    "source_name": "PRO PLAN® SMALL & MINI ADULT EVERYDAY NUTRITION - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-adulte-mini-poulet",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Aliment complet pour chiens adultes de petite et très petite taille.",
    "claims": [
      "Favorise le maintien de la bonne santé au quotidien.",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (20%) (dont dos et coffre), Blé, Protéines de volaille déshydratées, Maïs, Riz (7%), Graisses animales, Farine de soja, Pulpe de betterave déshydratée, Farine de protéines de maïs, Gluten de blé, Substances minérales, Œufs déshydratés, Huile de poisson, Hydrolysat, Levures",
    "analytical_raw": "Protéine: 28,0% - Teneur en matières grasses: 17,0% - Cendres brutes: 7,5% - Cellulose brute: 2,0%",
    "protein": 28.0,
    "fat": 17.0,
    "fibre": 2.0,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.43,
    "phosphorus": 0.98,
    "omega3": 0.3,
    "omega6": 2.2,
    "kcal_per_kg": 3950,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 395 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      7,
      14
    ],
    "amazon_asin": "B0117E8OW8",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-medium-puppy-poulet",
    "brand": "Purina Pro Plan",
    "range": "Healthy Start",
    "name": "Medium Puppy Poulet",
    "source_name": "PRO PLAN® MEDIUM PUPPY HEALTHY START - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-chiot-medium",
    "age": "chiot",
    "sizes": [
      "moyen"
    ],
    "size_text": "Aliment complet pour chiots de taille moyenne.",
    "claims": [
      "Enrichi en colostrum",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (20%) (dont dos et coffre), Protéines de volaille déshydratées, Blé, Farine de soja, Graisses animales, Riz (8%), Maïs, Hydrolysat, Pulpe de betterave déshydratée, Farine de protéines de maïs, Substances minérales, Huile de poisson, Œufs déshydratés, Colostrum déshydraté (0,1%)",
    "analytical_raw": "Protéine: 30,0% - Teneur en matières grasses: 19,0% - Cendres brutes: 7,5% - Cellulose brute: 2,0%",
    "protein": 30.0,
    "fat": 19.0,
    "fibre": 2.0,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.5,
    "phosphorus": 1.02,
    "omega3": 0.3,
    "omega6": 2.3,
    "kcal_per_kg": 4050,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 405 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      12
    ],
    "amazon_asin": "B09KCGDJ79",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-sensitive-digestion-medium-adult-agneau",
    "brand": "Purina Pro Plan",
    "range": "Sensitive Digestion",
    "name": "Medium Adult Agneau",
    "source_name": "PRO PLAN® MEDIUM ADULT SENSITIVE DIGESTION - RICHE EN AGNEAU",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-adulte-medium-digestion-agneau",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Aliment complet pour chiens adultes de taille moyenne ayant une digestion sensible.",
    "claims": [
      "digestion sensible",
      "Hautement digestible pour les chiens ayant une digestion sensible.",
      "Contient des prébiotiques scientifiquement prouvés",
      "Avec des ingrédients spécifiques pour favoriser la bonne santé intestinale et la bonne consistance des selles.",
      "Une combinaison de nutriments essentiels pour aider à soutenir la bonne santé des articulations.",
      "Agneau de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "agneau",
      "animal non précisé",
      "poisson",
      "volaille",
      "œuf"
    ],
    "ingredients": "Agneau de haute qualité (19%) (dont poumons et foie), Riz (18%), Protéines de volaille déshydratées, Maïs, Graisses animales, Pulpe de betterave déshydratée* (5%), Hydrolysat, Farine de soja, Gruau de maïs, Farine de protéines de maïs, Œufs déshydratés, Substances minérales, Huile de poisson. *Source de prébiotiques.",
    "analytical_raw": "Protéine: 26,0% - Teneur en matières grasses: 16,0% - Cendres brutes: 7,5% - Cellulose brute: 2,5%",
    "protein": 26.0,
    "fat": 16.0,
    "fibre": 2.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.35,
    "phosphorus": 0.81,
    "omega3": 0.2,
    "omega6": 1.6,
    "kcal_per_kg": 3860,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 386 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      14
    ],
    "amazon_asin": "B01MU14ZBY",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-sensitive-skin-medium-adult-saumon",
    "brand": "Purina Pro Plan",
    "range": "Sensitive Skin",
    "name": "Medium Adult Saumon",
    "source_name": "PRO PLAN® MEDIUM ADULT SENSITIVE SKIN - RICHE EN SAUMON",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-adulte-medium-peau-sensible",
    "age": "adulte",
    "sizes": [
      "moyen"
    ],
    "size_text": "Formulé pour les chiens adultes de taille moyenne ayant une peau sensible.",
    "claims": [
      "peau sensible",
      "Scientifiquement formulé pour favoriser une peau saine et un pelage brillant.",
      "Sources de protéines sélectionnées pour les chiens sensibles, formulé sans blé*.",
      "Saumon de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "saumon",
      "œuf"
    ],
    "ingredients": "Saumon de haute qualité* (17%) (dont tête, arête, chair), Riz* (14%), Protéines de saumon déshydratées*, Farine de protéines de maïs*, Graisses animales, Farine de soja*, Maïs*, Gruau de maïs*, Pulpe de betterave déshydratée*, Amidon de maïs, Hydrolysat, Fibres végétales séchées, Substances minérales, Œufs déshydratés*, Huile de soja, Huile de poisson. *Sources de protéines.",
    "analytical_raw": "Protéine: 29,0% - Teneur en matières grasses: 18,0% - Cendres brutes: 7,0% - Cellulose brute: 3,0%",
    "protein": 29.0,
    "fat": 18.0,
    "fibre": 3.0,
    "ash": 7.0,
    "moisture": 8.0,
    "calcium": 1.05,
    "phosphorus": 0.83,
    "omega3": 0.8,
    "omega6": 1.7,
    "kcal_per_kg": 3940,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 394 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      7,
      14
    ],
    "amazon_asin": "B00Y9SSXBM",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-light-sterilised-all-size-adult-poulet",
    "brand": "Purina Pro Plan",
    "range": "Light / Sterilised",
    "name": "All Size Adult Poulet",
    "source_name": "PRO PLAN® ALL SIZE ADULT LIGHT / STERILISED - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-adulte-sterilise-poulet",
    "age": "adulte",
    "sizes": [
      "tous"
    ],
    "size_text": "Aliment complet pour chiens adultes de toutes tailles en surpoids ou stérilisés.",
    "claims": [
      "light",
      "stérilisé",
      "Faible teneur en matières grasses - Favorise une perte de poids saine",
      "Aide à réduire la sensation de faim grâce à une teneur élevée en protéines",
      "Une combinaison de nutriments essentiels pour aider à soutenir la bonne santé des articulations.",
      "Contient des morceaux de poulet de haute qualité."
    ],
    "sterilised": true,
    "light": true,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille"
    ],
    "ingredients": "Poulet de haute qualité (15%) (dont dos et coffre), Blé, Protéines de volaille déshydratées, Maïs, Riz (9%), Pulpe de betterave déshydratée, Farine de soja, Hydrolysat, Farine de protéines de maïs, Gruau de maïs, Gluten de blé, Substances minérales, Huile de poisson, Graisses animales",
    "analytical_raw": "Protéine: 27,0% - Teneur en matières grasses: 9,0% - Cendres brutes: 7,5% - Cellulose brute: 3,5% - Taurine: 0,1%",
    "protein": 27.0,
    "fat": 9.0,
    "fibre": 3.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.36,
    "phosphorus": 0.91,
    "omega3": 0.3,
    "omega6": 1.5,
    "kcal_per_kg": 3470,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 347 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      7,
      14
    ],
    "amazon_asin": "B00Y9STLVS",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-age-defence-medium-large-adult-7-plus-poulet",
    "brand": "Purina Pro Plan",
    "range": "Age Defence",
    "name": "Medium & Large Adult 7+ Poulet",
    "source_name": "PRO PLAN® MEDIUM & LARGE ADULT 7+ AGE DEFENCE - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-senior-medium-large",
    "age": "senior",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Aliment complet pour chiens de moyenne ou grande taille de plus de 7 ans.",
    "claims": [
      "Prouvé pour améliorer la curiosité et la réactivité.",
      "Contient des morceaux de poulet de haute qualité."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille"
    ],
    "ingredients": "Poulet de haute qualité (16%) (dont dos et coffre), Protéines de volaille déshydratées, Blé, Riz (12%), Maïs, Farine de protéines de maïs, Fractions d'huile végétale (5,5%), Pulpe de betterave déshydratée, Farine de soja, Substances minérales, Gluten de blé, Graisses animales, Hydrolysat, Huile de poisson",
    "analytical_raw": "Protéine: 29,0% - Teneur en matières grasses: 15,0% - Cendres brutes: 7,5% - Cellulose brute: 2,0% - EPA (acide eicosapentaénoïque): 0,1% - Glucosamine: 400mg/kg",
    "protein": 29.0,
    "fat": 15.0,
    "fibre": 2.0,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.4,
    "phosphorus": 0.93,
    "omega3": 0.3,
    "omega6": 1.5,
    "kcal_per_kg": 3860,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 386 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      14
    ],
    "amazon_asin": "B00Y9SU022",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-small-mini-puppy-poulet",
    "brand": "Purina Pro Plan",
    "range": "Healthy Start",
    "name": "Small & Mini Puppy Poulet",
    "source_name": "PRO PLAN® SMALL & MINI PUPPY HEALTHY START - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-chiot-mini-poulet",
    "age": "chiot",
    "sizes": [
      "mini"
    ],
    "size_text": "Aliment complet pour chiots de petite et très petite taille.",
    "claims": [
      "Enrichi en colostrum pour aider à renforcer la réponse immunitaire des chiots jusqu'à 50 %",
      "Energie adaptée au métabolisme plus actif de votre chiot.",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (20%) (dont dos et coffre), Protéines de volaille déshydratées, Blé, Graisses animales, Farine de soja, Riz (7%), Farine de protéines de maïs, Pulpe de betterave déshydratée, Maïs, Gluten de blé, Substances minérales, Huile de poisson, Œufs déshydratés, Hydrolysat, Colostrum déshydraté (0,1%)",
    "analytical_raw": "Protéine: 32,0% - Teneur en matières grasses: 21,0% - Cendres brutes: 8,0% - Cellulose brute: 2,0%",
    "protein": 32.0,
    "fat": 21.0,
    "fibre": 2.0,
    "ash": 8.0,
    "moisture": 8.0,
    "calcium": 1.53,
    "phosphorus": 1.12,
    "omega3": 0.4,
    "omega6": 2.4,
    "kcal_per_kg": 4130,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 413 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3
    ],
    "amazon_asin": "B00Y9SU1DA",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-large-robust-puppy-poulet",
    "brand": "Purina Pro Plan",
    "range": "Healthy Start",
    "name": "Large Robust Puppy Poulet",
    "source_name": "PRO PLAN® LARGE ROBUST PUPPY HEALTHY START - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-croquettes-chiot-large-robuste",
    "age": "chiot",
    "sizes": [
      "grand"
    ],
    "size_text": "Aliment complet pour chiots de grande taille de morphotype robuste ayant une digestion sensible.",
    "claims": [
      "Enrichi en colostrum pour aider à renforcer la réponse immunitaire des chiots jusqu'à 50 %",
      "Energie adaptée au métabolisme plus actif de votre chiot.",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Poulet de haute qualité (18%) (dont dos et coffre), Protéines de volaille déshydratées, Riz (15%), Blé, Farine de soja, Maïs, Graisses animales, Farine basse de blé, Hydrolysat, Pulpe de betterave déshydratée, Farine de protéines de maïs, Gluten de blé, Substances minérales, Œufs déshydratés, Huile de poisson, Colostrum déshydraté (0,10%)",
    "analytical_raw": "Protéine: 29,0% - Teneur en matières grasses: 15,0% - Cendres brutes: 7,5% - Cellulose brute: 2,5% - Taurine: 0,1% - L-Carnitine: 0,02%",
    "protein": 29.0,
    "fat": 15.0,
    "fibre": 2.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.44,
    "phosphorus": 1.02,
    "omega3": 0.3,
    "omega6": 1.9,
    "kcal_per_kg": 3820,
    "kcal_raw": "Apports caloriques moyens dans l’aliment : 382 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      12
    ],
    "amazon_asin": null,
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-sensitive-digestion-grain-free-medium-large-adult-dinde",
    "brand": "Purina Pro Plan",
    "range": "Sensitive Digestion Grain Free",
    "name": "Medium & Large Adult Dinde",
    "source_name": "PRO PLAN®MEDIUM & LARGE ADULT SENSITIVE DIGESTION GRAIN FREE - RICHE EN DINDE",
    "source_url": "https://www.purina.fr/proplan/produits/alimentation-pour-chien/croquettes/adulte/medium-large/digestion-sensible/grain-free/dinde",
    "age": "adulte",
    "sizes": [
      "moyen",
      "grand"
    ],
    "size_text": "Aliment complet formulé sans céréales pour chiens adultes de moyenne et grande taille ayant une digestion sensible.",
    "claims": [
      "sans céréales",
      "digestion sensible",
      "Améliore l'équilibre de la microflore intestinale, formulé sans céréales.",
      "Recette sans céréales, soigneusement formulée sans blé ni maïs*.",
      "Dinde de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": true,
    "cereals": [],
    "animal_sources": [
      "animal non précisé",
      "dinde",
      "poisson",
      "poulet",
      "volaille",
      "œuf"
    ],
    "ingredients": "Dinde (16%), Protéines de poulet déshydratées, Manioc séché (12%), Amidon de pois, Farine de soja, Graisses animales, Protéines de volaille déshydratées, Pulpe de betterave déshydratée, Pois déshydratés, Hydrolysat, Poudre de protéines de soja, Œufs déshydratés, Substances minérales, Huile de poisson",
    "analytical_raw": "Protéine: 28,0% - Teneur en matières grasses: 16,0% - Cendres brutes: 8,0% - Cellulose brute: 3,0%",
    "protein": 28.0,
    "fat": 16.0,
    "fibre": 3.0,
    "ash": 8.0,
    "moisture": 8.0,
    "calcium": 1.39,
    "phosphorus": 0.82,
    "omega3": 0.3,
    "omega6": 1.8,
    "kcal_per_kg": 3810,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 381 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      2.5,
      12
    ],
    "amazon_asin": "B07ND6618M",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-light-sterilised-small-mini-adult-poulet",
    "brand": "Purina Pro Plan",
    "range": "Light / Sterilised",
    "name": "Small & Mini Adult Poulet",
    "source_name": "PRO PLAN® SMALL & MINI ADULT LIGHT / STERILISED - RICHE EN POULET",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-adulte-mini-light-poulet",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Aliment complet pour chiens adultes de petite taille en surpoids ou stérilisés.",
    "claims": [
      "light",
      "stérilisé",
      "Prouvé pour favoriser la gestion du poids, faible en matières grasses.",
      "Faible teneur en Matières grasses : - Favorise une perte de poids saine",
      "Poulet de haute qualité en ingrédient N°1."
    ],
    "sterilised": true,
    "light": true,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "poulet",
      "volaille"
    ],
    "ingredients": "Poulet (15%), Blé, Protéines de volaille déshydratées, Maïs, Riz (9%), Pulpe de betterave déshydratée, Farine de soja, Gluten de maïs, Gruaux de maïs, Hydrolysat, Substances minérales, Gluten de blé, Huile de poisson, Graisse animale",
    "analytical_raw": "Protéine: 29% - Teneur en matières grasses: 9% - Cendres brutes: 7,5% - Cellulose brute: 3,5%",
    "protein": 29.0,
    "fat": 9.0,
    "fibre": 3.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.36,
    "phosphorus": 0.92,
    "omega3": 0.3,
    "omega6": 1.5,
    "kcal_per_kg": 3480,
    "kcal_raw": "348 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      7
    ],
    "amazon_asin": "B07SJ83CCM",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "pro-plan-sensitive-digestion-small-mini-adult-agneau",
    "brand": "Purina Pro Plan",
    "range": "Sensitive Digestion",
    "name": "Small & Mini Adult Agneau",
    "source_name": "PRO PLAN® SMALL & MINI ADULT SENSITIVE DIGESTION - RICHE EN AGNEAU",
    "source_url": "https://www.purina.fr/chien/alimentation/proplan-adulte-mini-digestion-sensible",
    "age": "adulte",
    "sizes": [
      "mini"
    ],
    "size_text": "Aliment complet pour chiens adultes de petite et très petite taille ayant une digestion sensible.",
    "claims": [
      "digestion sensible",
      "Hautement digestible pour les chiens ayant une digestion sensible.",
      "Avec des ingrédients spécifiques pour favoriser la bonne santé intestinale et la bonne consistance des selles.",
      "Une combinaison de nutriments essentiels pour aider à soutenir la bonne santé des articulations.",
      "Agneau de haute qualité en ingrédient N°1."
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "maïs",
      "riz"
    ],
    "animal_sources": [
      "agneau",
      "animal non précisé",
      "poisson",
      "volaille",
      "œuf"
    ],
    "ingredients": "Agneau de haute qualité (20%) (dont poumons et foie), Protéines de volaille déshydratées, Riz (16%), Maïs, Graisses animales, Farine de protéines de maïs, Pulpe de betterave déshydratée* (5%), Farine de soja, Gruau de maïs, Substances minérales, Œufs déshydratés, Huile de poisson, Hydrolysat, Levures. *Source de prébiotiques.",
    "analytical_raw": "Protéine: 28,0% - Teneur en matières grasses: 17,0% - Cendres brutes: 7,5% - Cellulose brute: 2,5%",
    "protein": 28.0,
    "fat": 17.0,
    "fibre": 2.5,
    "ash": 7.5,
    "moisture": 8.0,
    "calcium": 1.28,
    "phosphorus": 0.93,
    "omega3": 0.3,
    "omega6": 1.7,
    "kcal_per_kg": 3910,
    "kcal_raw": "Apports caloriques moyens dans l'aliment : 391 kcal / 100g calculated with CEN equation",
    "pack_sizes_kg": [
      3,
      7
    ],
    "amazon_asin": "B07MRLYV3R",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  },
  {
    "slug": "royal-canin-mini-ageing-12-plus",
    "brand": "Royal Canin",
    "range": "Size Health Nutrition",
    "name": "Mini Ageing 12+",
    "source_name": "Mini Ageing 12+",
    "source_url": "https://www.royalcanin.com/fr/dogs/products/retail-products/mini-ageing-12+-1007",
    "age": "senior",
    "sizes": [
      "mini"
    ],
    "size_text": "Aliment complet pour chiens - Pour chiens seniors de petites races (jusqu’à 10 kg) - À partir de 12 ans",
    "claims": [
      "MAINTIEN DU POIDS",
      "DES OS FORTS ET SAINS",
      "SOUTIEN DE LA VITALITÉ TOUT AU LONG DE LA VIE",
      "APPÉTENCE RENFORCÉE"
    ],
    "sterilised": false,
    "light": false,
    "grain_free": false,
    "cereals": [
      "blé",
      "maïs",
      "orge",
      "riz"
    ],
    "animal_sources": [
      "animal non précisé",
      "poisson",
      "volaille"
    ],
    "ingredients": "maïs, protéines de volaille déshydratées, riz, farine de blé, graisses animales, gluten de blé, gluten de maïs, protéines animales hydrolysées, blé, orge, pulpe de betterave, substances minérales, huile de poissons, huile de soja, produits de levures, fructo-oligosaccharides, huile d’algues Schizochytrium sp. (source d’EPA et de DHA), levures (source de mannan-oligosaccharides), farine de tagète",
    "analytical_raw": "Protéine : 26,0 % - Cellulose brute : 1,5 % - Teneur en matières grasses : 14,0 % - Cendres brutes : 5,5 % - EPA/DHA : 0,43 % - Énergie métabolisable : 3854 kcal/kg",
    "protein": 26.0,
    "fat": 14.0,
    "fibre": 1.5,
    "ash": 5.5,
    "moisture": null,
    "calcium": null,
    "phosphorus": null,
    "omega3": null,
    "omega6": null,
    "kcal_per_kg": 3854,
    "kcal_raw": "Énergie métabolisable : 3854 kcal/kg",
    "pack_sizes_kg": [
      1.5,
      3.5
    ],
    "amazon_asin": "B0074FPB30",
    "veterinary_diet": false,
    "checked_at": "2026-12-27"
  }
]
