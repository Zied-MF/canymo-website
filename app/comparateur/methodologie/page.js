import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { COMPARATEUR_PATH, COMPARATEUR_SOURCES, METHODOLOGIE_PATH, MIN_SELECTION, activeSelections, brands, selectionPath } from '@/lib/croquettes'
import styles from '../comparateur.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${METHODOLOGIE_PATH}`
const TITLE = 'Méthodologie du comparateur de croquettes Canymo'
const DESCRIPTION = 'D’où viennent les chiffres du comparateur de croquettes pour chien, comment les recettes sont choisies, filtrées et classées, et comment fonctionnent les liens affiliés.'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: URL },
}

function Src({ href, children }) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
}

export default function MethodologiePage() {
  const S = COMPARATEUR_SOURCES
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: TITLE,
    description: DESCRIPTION,
    author: { '@type': 'Organization', name: 'Canymo' },
    publisher: { '@type': 'Organization', name: 'Canymo', url: BASE_URL },
    datePublished: CROQUETTES_UPDATED,
    dateModified: CROQUETTES_UPDATED,
    url: URL,
    inLanguage: 'fr-FR',
  }

  return (
    <div className={styles.page}>
      <StructuredData data={schema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        { label: 'Méthodologie', href: METHODOLOGIE_PATH },
      ]} />

      <PageHero eyebrow="Comparateur" title="Notre" accent="méthodologie." h1="Méthodologie du comparateur de croquettes" size="compact" />

      <section className={styles.answerSection}>
        <div className={styles.narrow}>
          <p className={styles.answer}>
            Le comparateur reprend les chiffres publiés par chaque fabricant, sans note ni classement payant. Les recettes sont affichées par marque ou triées selon le critère que tu choisis, et aucune commission ne change leur place.
          </p>
          <p className={styles.meta}>{CROQUETTES.length} recettes · Mis à jour le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo</p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.narrow} ${styles.prose}`}>
          <h2>D’où viennent les données</h2>
          <p>
            Pour chaque recette, l’équipe Canymo relève sur le site officiel de la marque la composition (liste des ingrédients), les constituants analytiques et l’énergie. Chaque fiche cite la page lue et la date du relevé. Pour Nath, marque propre de l’enseigne Animalis, la fiche officielle est celle d’animalis.com. Quand une marque publie des valeurs différentes selon le pays, on retient la page française.
          </p>
          <p>
            Les pourcentages sont reportés tels qu’écrits, pour le produit tel quel. Les quatre constituants obligatoires pour un aliment complet pour chien (protéine brute, matières grasses brutes, cellulose brute, cendres brutes) sont ceux du <Src href={S.reglement.url}>règlement (CE) n° 767/2009</Src>. L’humidité, le calcium, le phosphore et les oméga-3 et 6 sont affichés quand la marque les publie. Pour Purina Pro Plan, ces valeurs complémentaires viennent du site de Purina pour les vétérinaires.
          </p>
          <p>
            Les données sont stockées dans une base (une ligne par recette) et le site est régénéré à chaque mise à jour. Canymo ne teste pas les produits et n’invente aucune donnée : un chiffre absent chez le fabricant reste absent.
          </p>

          <h2>Quelles recettes sont publiées</h2>
          <ul>
            <li>Croquettes complètes pour chien des marques les plus recherchées en France : {brands().join(', ')}.</li>
            <li>Une recette n’est publiée que si la marque publie à la fois ses ingrédients, ses constituants analytiques et son énergie. L’énergie n’est obligatoire sur l’étiquette qu’aux États-Unis ; ailleurs, le <Src href={S.wsava.url}>WSAVA</Src> recommande de la demander au fabricant. Sans elle, on ne peut pas calculer de ration : la recette attend que la donnée soit disponible.</li>
            <li>Les aliments vétérinaires (vendus sur prescription ou conseil d’un vétérinaire) ne sont pas comparés.</li>
          </ul>

          <h2>Les critères des filtres et des sélections</h2>
          <ul>
            <li><strong>Âge et taille :</strong> ceux que la marque indique pour la recette. Petite taille : jusqu’à 10 kg environ ; moyenne : 11 à 25 kg ; grande : 26 kg et plus.</li>
            <li><strong>Stérilisé ou light :</strong> la marque présente la recette pour chien stérilisé, light ou contrôle du poids.</li>
            <li><strong>Sans céréales :</strong> calculé par Canymo à partir de la composition publiée : aucun blé, froment, maïs, riz, orge, avoine, seigle, épeautre, sorgho, millet ni triticale. Le quinoa, pseudo-céréale, n’est pas compté.</li>
            <li><strong>1 ou 2 sources animales :</strong> calculé à partir de la composition : une ou deux espèces animales nommées (viande, poisson, œuf, y compris graisses et huiles), et aucune « protéine » ou « graisse animale » sans espèce. « Hypoallergénique » n’est pas une mention encadrée par la réglementation ; pour une allergie alimentaire diagnostiquée, ton vétérinaire peut prescrire un régime d’éviction.</li>
            <li><strong>Sélections :</strong> une page de sélection n’est publiée qu’à partir de {MIN_SELECTION} recettes. Pages actuelles : {activeSelections().map((s, i) => <span key={s.slug}>{i > 0 && ', '}<Link href={selectionPath(s)}>{s.label.toLowerCase()}</Link></span>)}.</li>
          </ul>

          <h2>Comment les recettes sont classées</h2>
          <p>
            Il n’y a pas de note globale : protéines, graisses ou fibres n’ont pas de « bonne » valeur dans l’absolu, elles dépendent du chien. Par défaut, les recettes sont rangées par marque, dans l’ordre alphabétique ; tu peux les trier par protéines, matières grasses, énergie ou fibres. Les médianes affichées sont calculées sur les recettes du comparateur, à âge égal (chiot, adulte, senior).
          </p>

          <h2>Le calcul de la ration</h2>
          <p>
            La ration en grammes utilise la formule de notre <Link href="/calculateur-ration-chien">calculateur de ration</Link> : besoin au repos de 70 × poids<sup>0,75</sup> kcal, multiplié par 1,6 pour un chien stérilisé ou 1,8 pour un chien entier d’activité normale, divisé par l’énergie de la recette. Pour un chiot, on renvoie au tableau du fabricant : son besoin change avec l’âge.
          </p>

          <h2>Liens affiliés et prix</h2>
          <p>
            Quand une recette est vendue sur Amazon, le bouton « Voir sur Amazon » peut être un lien affilié du programme Partenaires d’Amazon : si tu achètes après avoir cliqué, Canymo touche une commission, sans surcoût pour toi. Sinon, le bouton mène au site de la marque, sans commission. La commission ne change ni la liste des recettes, ni leur ordre, ni les sélections. Les prix ne sont pas affichés pour l’instant : ils changent tous les jours et nous préférons ne pas montrer un prix périmé.
          </p>

          <h2>Signaler une erreur</h2>
          <p>
            Une composition a changé, une recette manque ? Écris-nous depuis la page <Link href="/contact">contact</Link> : nous vérifions sur le site du fabricant et corrigeons la fiche.
          </p>

          <h2>Sources</h2>
          <ul className={styles.sources}>
            {Object.values(S).map((s) => <li key={s.url}><Src href={s.url}>{s.label}</Src></li>)}
          </ul>
        </div>
      </section>
    </div>
  )
}
