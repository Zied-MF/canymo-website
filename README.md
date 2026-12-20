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
