import { PawIcon } from '@/components/Icons/Icons'
import styles from './Marquee.module.css'

const breeds = [
  'Golden Retriever', 'Border Collie', 'Carlin', 'Berger Australien', 'Labrador',
  'Bouledogue Français', 'Jack Russell', 'Husky', 'Cavalier King Charles', 'Teckel',
  'Berger Allemand', 'Shiba Inu', 'Beagle', 'Cocker',
]

// Pure CSS marquee — no JS cost.
export default function Marquee() {
  const row = (hidden) => (
    <ul className={styles.track} aria-hidden={hidden || undefined}>
      {breeds.map((b) => (
        <li key={b} className={styles.item}>
          <span>{b}</span>
          <PawIcon size={18} className={styles.icon} />
        </li>
      ))}
    </ul>
  )

  return (
    <section className={styles.section} aria-label="Races supportées">
      <p className={styles.caption}>Un programme adapté à toutes les races, y compris les croisés</p>
      <div className={styles.viewport}>
        {row(false)}
        {row(true)}
      </div>
    </section>
  )
}
