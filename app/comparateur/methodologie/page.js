import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb'
import StructuredData from '@/components/StructuredData/StructuredData'
import PageHero from '@/components/PageHero/PageHero'
import { BRANDS, CROQUETTES, CROQUETTES_UPDATED } from '@/data/croquettes'
import { isoToFrenchDate } from '@/lib/blogHubs'
import { ACTIVITY_LEVELS } from '@/lib/ration'
import { AMAZON_DISCLOSURE, COMPARATEUR_PATH, METHODOLOGIE_PATH, MIN_SELECTION, RATION_PATH, RPC_ARTICLE } from '@/lib/croquettes'
import base from '../../aliments/aliments.module.css'

const BASE_URL = 'https://www.canymo.com'
const URL = `${BASE_URL}${METHODOLOGIE_PATH}`
const TITLE = 'Méthodologie du comparateur de croquettes pour chien'
const DESCRIPTION = 'D’où viennent les données du comparateur de croquettes Canymo, comment les références sont choisies et classées, comment la ration est calculée et comment fonctionnent les liens affiliés.'
const AAHA_2014 = 'https://www.aaha.org/wp-content/uploads/globalassets/02-guidelines/weight-management/2014-AAHA-Weight-Management-Guidelines-for-Dogs-and-Cats'

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'article', title: TITLE, description: DESCRIPTION, url: URL },
}

export default function MethodologiePage() {
  const brands = BRANDS.filter((b) => CROQUETTES.some((p) => p.brand === b.key))
  const fmt = (n) => String(n).replace('.', ',')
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
    <div className={base.page}>
      <StructuredData data={schema} />
      <Breadcrumb items={[
        { label: 'Accueil', href: '/' },
        { label: 'Comparateur de croquettes', href: COMPARATEUR_PATH },
        { label: 'Méthodologie', href: METHODOLOGIE_PATH },
      ]} />

      <PageHero eyebrow="Comparateur de croquettes" title="Notre méthode," accent="sans zone d’ombre." h1={TITLE} size="compact" />

      <section className={base.answerSection}>
        <div className={base.narrow}>
          <p className={base.answer}>
            Le comparateur ne note pas les croquettes et ne les teste pas : il met côte à côte les données que chaque fabricant publie sur sa fiche officielle, calcule la ration en grammes pour ton chien et classe les références sur un critère public. Les liens commerciaux ne changent jamais ce classement.
          </p>
          <p className={base.meta}>Mis à jour le {isoToFrenchDate(CROQUETTES_UPDATED)} · Par l’équipe Canymo</p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="donnees">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="donnees">D’où viennent les données</h2>
          <p>
            Pour chaque référence, nous relevons sur la fiche officielle de la marque la composition, les constituants analytiques (protéines, matières grasses, cellulose, cendres, et humidité, calcium et phosphore quand ils sont indiqués) et l’énergie métabolisable. Chaque fiche du comparateur donne le lien vers cette page et la date de relevé. Nous n’utilisons ni les fiches des revendeurs, ni les avis de clients.
          </p>
          <p>
            Les valeurs sont celles de l’étiquette, sur le produit tel quel. Quand une marque calcule l’énergie avec une méthode qu’elle précise (par exemple l’équation CEN), la fiche le mentionne. Une composition publiée seulement en anglais est reprise telle quelle, sans traduction.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="choix">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="choix">Quelles références sont publiées</h2>
          <ul>
            <li>Une référence n’est publiée que si sa fiche officielle donne la composition, les quatre constituants principaux et l’énergie : sans énergie, impossible de calculer une ration juste.</li>
            <li>Les aliments vétérinaires sur prescription et les aliments humides ne sont pas comparés.</li>
            <li>Une sélection (sans céréales, chiot, marque…) n’a sa propre page qu’à partir de {MIN_SELECTION} références. En dessous, le filtre reste disponible dans le comparateur.</li>
            <li>Les mentions « stérilisé », « light », « sans céréales » ou « peau sensible » reprennent ce que la marque écrit sur sa fiche : nous n’ajoutons aucune revendication.</li>
          </ul>
          <p>
            Le premier lot compte {CROQUETTES.length} références de {brands.length} marques ({brands.map((b) => b.name).join(', ')}). Il s’étend lot par lot, en commençant par les marques les plus recherchées.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="classement">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="classement">Comment les croquettes sont classées</h2>
          <p>
            L’ordre par défaut suit le rapport protido-calorique (RPC) : les grammes de protéines pour 1 000 kcal, calculés ainsi : protéines en % × 10 000 ÷ énergie en kcal/kg. Ce critère compare mieux deux croquettes que le pourcentage de protéines seul, parce qu’un chien mange selon l’énergie de son aliment ; notre article sur le <Link href={RPC_ARTICLE}>RPC des croquettes</Link> détaille le calcul.
          </p>
          <p>
            Un RPC élevé n’est pas une note de qualité : un chien âgé ou malade peut avoir besoin d’autre chose, et ton vétérinaire reste le mieux placé pour choisir. C’est pourquoi tu peux trier le tableau sur chaque colonne. Aucune référence n’est ajoutée, retirée ou déplacée en fonction d’une commission.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="ration">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="ration">Comment la ration est calculée</h2>
          <p>
            La ration utilise la même formule que notre <Link href={RATION_PATH}>calculateur de ration</Link> : le besoin énergétique au repos (70 × poids en kg puissance 0,75, en kcal par jour, d’après les <a href={AAHA_2014} target="_blank" rel="noopener noreferrer">lignes directrices AAHA 2014 sur la gestion du poids</a>) multiplié par un facteur d’entretien, puis divisé par l’énergie déclarée de la croquette.
          </p>
          <ul>
            {Object.values(ACTIVITY_LEVELS).map((l) => (
              <li key={l.label}>Activité {l.label.toLowerCase()} ({l.hint.charAt(0).toLowerCase() + l.hint.slice(1)}) : facteur {fmt(l.intact)} si le chien n’est pas stérilisé, {fmt(l.neutered)} s’il l’est.</li>
            ))}
          </ul>
          <p>
            Le résultat est arrondi à 5 g et vaut pour un chien adulte à son poids idéal, sans friandises. Pour un chiot, les besoins changent avec l’âge : les fiches renvoient alors au tableau du fabricant.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="limites">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="limites">Ce que le comparateur ne dit pas</h2>
          <ul>
            <li>Les prix : ils changent souvent et varient selon le vendeur. Ils arriveront quand ils pourront être mis à jour automatiquement, avec le coût par jour pour ton chien.</li>
            <li>L’appétence, la digestibilité ou la tolérance d’une croquette par ton chien : aucune étiquette ne les donne, et nous ne publions pas de test.</li>
            <li>Les changements de recette après la date de relevé : le sac fait foi. Signale-nous un écart, la fiche est corrigée après vérification.</li>
          </ul>
        </div>
      </section>

      <section className={base.section} aria-labelledby="affiliation">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="affiliation">Liens affiliés</h2>
          <p>
            Quand un produit est disponible sur Amazon et que son identifiant a été vérifié, le bouton de sa fiche renvoie vers Amazon avec un lien affilié : si tu achètes après avoir cliqué, Canymo touche une commission, sans surcoût pour toi. {AMAZON_DISCLOSURE} Sinon, le bouton renvoie vers la fiche officielle de la marque, sans aucun identifiant.
          </p>
          <p>
            Ces liens n’apparaissent que dans le comparateur, jamais sur les pages santé, et ils n’influencent ni la présence d’une référence ni son rang.
          </p>
        </div>
      </section>

      <section className={base.section} aria-labelledby="contact">
        <div className={`${base.narrow} ${base.prose}`}>
          <h2 id="contact">Une erreur ?</h2>
          <p>
            Si une valeur ne correspond plus à la fiche officielle ou au sac, <Link href="/contact">écris-nous</Link> avec le nom du produit : nous vérifions sur le site du fabricant et corrigeons la fiche. Retour au <Link href={COMPARATEUR_PATH}>comparatif des croquettes pour chien</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
