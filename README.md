This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Blog : hubs de catégorie

Chaque catégorie d'article a sa page hub, `/blog/categorie/[categorie]`, définie dans `data/categories.js` (`CATEGORY_HUBS`) :

- `category` doit reprendre exactement la valeur du champ `category` des articles ;
- `featured` liste les articles phares (6 au plus) ; la page complète avec les plus récents si besoin ;
- `lede` et `intro` forment l'introduction (tutoiement, liens internes vers les articles de la catégorie).

Un hub sans article n'est pas publié. Une nouvelle catégorie d'article sans entrée dans `CATEGORY_HUBS` reste visible sur `/blog`, mais n'a pas de hub ni de lien dans le fil d'Ariane : ajoute son entrée pour l'intégrer au menu, au pied de page et au sitemap.

Le balisage FAQ des articles est extrait de la section dont le titre H2 commence par « Questions fréquentes » : chaque H3 est une question, et tout ce qui suit jusqu'au H3 suivant (ou au H2 suivant) forme la réponse. Termine donc la section par un nouveau H2 (« Conclusion », « Sources ») avant tout texte qui ne fait pas partie de la dernière réponse.

## Fiches races

Les fiches `/races/[race]` et le hub `/races` sont générés depuis `data/races.js` ; les textes (réponse directe, FAQ, ration type) sont calculés dans `lib/races.js`.

- Chaque chiffre a sa source (`url`) : poids et taille d'après les standards FCI, AKC ou Royal Kennel Club, espérance de vie d'après des études vétérinaires publiées, exercice d'après le Royal Kennel Club, maladies d'après des études ou des programmes de santé de race. Jamais de blog, d'éleveur, de marque ni d'assureur.
- Une race sans source fiable pour le poids, l'espérance de vie et la santé n'a pas de fiche (Pomsky et chien-loup tchécoslovaque écartés du lot 1).
- `weight.kind` : `standard` (fourchette), `moyen` (valeur unique du standard), `minimum` (poids minimal seulement), `observe` (poids médian relevé dans une étude, quand aucun standard ne fixe de poids).
- `lifespan.measure` : `mediane` (âge médian au décès), `naissance` (espérance de vie à la naissance), `categorie` (catégorie du Royal Kennel Club, faute d'étude publiée).
- La ration type utilise `computeRation` de `lib/ration.js` (chien stérilisé, croquettes à 360 kcal pour 100 g).
- `calcBreed` relie la fiche à une race du calculateur (`BREEDS` de `lib/ration.js`) : le bouton ouvre alors `/calculateur-ration-chien?race=…`, pré-rempli.
- Mets `RACES_UPDATED` à jour quand les données changent (date visible, sitemap, données structurées).

### Liens automatiques vers les fiches races

`lib/raceLinks.js` (moteur commun : `lib/autoLinks.js`) ajoute, au rendu de chaque article, un lien vers la fiche à la **première mention** de chaque race (une fois par race et par article, jamais dans un titre ni dans un lien existant). Les formes reconnues (singulier, pluriel, nom long) sont dans `RACE_TERMS` : ajoute une entrée pour chaque nouvelle fiche. Le contenu des articles n'est pas modifié ; les nouveaux articles en profitent automatiquement.

Sur chaque fiche, le bloc « Articles sur le … » liste jusqu'à 6 articles qui citent la race : d'abord ceux dont le titre la nomme, puis ceux qui la citent le plus.

## Fiches aliments

Les fiches `/aliments/[aliment]` (« Mon chien peut-il manger… ? ») et le hub `/aliments` sont générés depuis `data/aliments.js` ; les textes et calculs sont dans `lib/aliments.js`.

- `verdict` : `oui`, `moderation`, `non` (déconseillé) ou `toxique` (encadré d'urgence avec les centres antipoison vétérinaires).
- Plafond par jour : règle des 10 % (WSAVA, AAHA) appliquée au besoin d'un chien adulte stérilisé d'activité normale (`computeRation` de `lib/ration.js`), divisé par les calories de l'aliment (`kcal`, USDA). Ce plafond ne compte que les calories : la page le dit.
- Chocolat : tableau des quantités dangereuses calculé avec les seuils (20 et 60 mg/kg) et les teneurs en méthylxanthines du Merck Veterinary Manual.
- Chaque information a sa source (`url`) : ASPCA, Merck Veterinary Manual, Pet Poison Helpline, écoles vétérinaires, AKC, USDA. Un aliment sans source vétérinaire n'a pas de fiche.
- Familles : `fruit`, `legume`, `sucrerie`, `oleagineux`, `cereale`, `animal` (`FAMILY_LABELS`) ; le filtre « Oléagineux, céréales, œufs… » du hub regroupe les trois dernières.
- Calories : tables USDA (SR28 pour 100 g ; sinon valeur par portion de la liste NAL « Total Kcal » ou de *Nutritive Value of Foods*, convertie pour 100 g, la portion étant indiquée dans `kcal.food`).
- Dates : `ALIMENTS_UPDATED` vaut pour le lot 1 ; une fiche peut avoir sa propre date (`updated`, lot 2 : 28/12/2026). Le hub et le sitemap prennent la plus récente (`ALIMENTS_LAST_UPDATED`).

### Liens automatiques vers les fiches aliments

`lib/alimentLinks.js` fait de même pour les aliments : première mention de chaque aliment dans un article → lien vers `/aliments/…` (formes reconnues dans `ALIMENT_TERMS` ; « pomme » ne reconnaît pas « pomme de terre »). Chaque fiche aliment affiche le bloc « Articles qui en parlent » (6 au plus, masqué s'il n'y en a aucun). Ajoute une entrée dans `ALIMENT_TERMS` pour chaque nouvelle fiche aliment.

### Outils (/outils)

Le hub `/outils` et les outils `/outils/age-chien-age-humain` et `/outils/poids-adulte-chiot` sont générés depuis `lib/outils.js`, qui contient les données sourcées (`SOURCES`) et les calculs :

- **Âge du chien en âge humain** : formule de Wang et al. (2020, Cell Systems), `16 × ln(âge) + 31`, à partir de 2 mois ; tableau AVMA pour un chien de taille moyenne (1 à 16 ans) ; âge senior selon la taille (AVMA) et étapes de vie (AAHA 2019).
- **Poids adulte du chiot** : courbes logistiques de Hawthorne et al. (2004, Journal of Nutrition) pour 12 races. Poids adulte estimé = poids actuel ÷ part du poids adulte atteinte à l'âge du chiot, de 8 semaines à 18 mois.
- Le calculateur de ration garde son URL `/calculateur-ration-chien` ; il est listé dans le hub et dans le menu « Outils ».

Mets `OUTILS_UPDATED` à jour quand une méthode ou une donnée change (date visible, sitemap, données structurées).

## Comparateur de croquettes

Pages : `/comparateur/croquettes-chien` (catégorie, filtres et tri côté client, toutes les recettes dans le HTML), `/comparateur/croquettes-chien/[slug]` (sélection ou fiche recette, même route), `/comparateur/methodologie`. `/comparateur` redirige (307) vers la page catégorie.

- **Base** : table Supabase `public.croquettes_chien` (projet Canymo), schéma dans `supabase/migrations/20261227120000_croquettes_chien.sql`, lot 1 dans `supabase/seed/croquettes_chien_lot1.sql` (83 recettes : 50 publiées, 33 « incomplet » avec la liste des données manquantes dans `missing`). Lecture publique limitée aux lignes `status = 'publie'` (RLS).
- **Site** : il lit l'instantané `data/croquettes.js` (pas d'appel à Supabase au build, aucune clé sur Vercel). Après une mise à jour de la table : `SUPABASE_URL=… SUPABASE_ANON_KEY=… node scripts/croquettes-export.mjs`, puis PR.
- **Règle de publication** : ingrédients + constituants analytiques + énergie publiés par le fabricant (page citée dans `source_url`, date dans `checked_at`). Aucune donnée inventée ni estimée ; pas d'aliment vétérinaire.
- **Critères calculés** (`lib/croquettes.js`) : sans céréales (aucune céréale dans la composition), sources animales limitées (1 ou 2 espèces nommées, aucune « protéine animale » sans espèce), stérilisé ou light (mention du fabricant).
- **Sélections** : définies dans `SELECTIONS`, publiées à partir de `MIN_SELECTION` (5) recettes. « Hypoallergéniques » attend d'avoir 5 recettes.
- **Ration** : `computeRation` de `lib/ration.js` (entretien, activité normale, stérilisé et non stérilisé) ; pas de ration calculée pour un chiot.
- **Affiliation** : bouton Amazon quand `amazon_asin` est renseigné, avec l'identifiant Partenaires lu dans la variable d'environnement `AMAZON_PARTNER_TAG` (Vercel) ; sans ASIN, lien vers la page de la marque. La variable `AMAZON_PARTNER_TAG` est renseignée dans Vercel depuis le 30/12/2026 ; comme les fiches produits sont générées au build, toute modification de la variable demande un nouveau déploiement de production. Liens `rel="sponsored nofollow"`. Aucun prix tant que l'API Amazon n'est pas ouverte. La commission n'influence ni la liste ni l'ordre (tri par défaut : marque).


## Comparateur de harnais

- Données : `data/harnais.js` (12 harnais, 7 marques), relevées le 30/12/2026 sur les pages produit et guides des tailles officiels. Valeur `null` = non indiquée par le fabricant ; `caveat` = réserve affichée sur la fiche.
- Pages : `/comparateur/harnais-chien` (outil de taille au tour de poitrail, tableau, guide de mesure) et une fiche par modèle (`/comparateur/harnais-chien/[slug]`), générées au build.
- Bouton marchand : même logique que les croquettes (`merchantLink` de `lib/croquettes.js`), Amazon avec `AMAZON_PARTNER_TAG` si l'ASIN est connu, sinon la page du fabricant.
- Modèles écartés tant que leur guide des tailles n'est lisible qu'en image : Halti, Rogz, Hunter (Divo, Maldon), Flamingo.
