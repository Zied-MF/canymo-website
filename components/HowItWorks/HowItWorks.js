'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { m, useScroll, useSpring } from 'motion/react'
import Reveal, { EASE } from '@/components/Motion/Reveal'
import SplitText from '@/components/Motion/SplitText'
import { ChartIcon, PawIcon, SparkleIcon } from '@/components/Icons/Icons'
import styles from './HowItWorks.module.css'

const steps = [
  {
    Icon: PawIcon,
    number: '01',
    title: 'Crée le profil de ton chien (race, âge, poids)',
    desc: 'Race, âge, poids, niveau d\'activité, allergies... En 2 minutes, Canymo a tout ce qu\'il faut pour calculer son programme.',
    tags: ['Race', 'Âge', 'Poids', 'Activité'],
  },
  {
    Icon: SparkleIcon,
    number: '02',
    title: 'Reçois sa ration et son programme d\'exercice',
    desc: 'Canymo combine la race, l\'âge, le poids, l\'activité et la stérilisation de ton chien pour calculer sa ration et son programme d\'exercice.',
    tags: ['Nutrition', 'Exercice', 'Hydratation'],
  },
  {
    Icon: ChartIcon,
    number: '03',
    title: 'Suis son poids semaine après semaine',
    desc: 'Coche les activités du jour, pèse les repas, vois les progrès semaine après semaine. C\'est simple et même amusant.',
    tags: ['Suivi quotidien', 'Progrès hebdo'],
  },
]

export default function HowItWorks() {
  const stepsRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: stepsRef, offset: ['start 75%', 'end 55%'] })
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="comment-ca-marche" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div className={styles.sticky}>
            <Reveal as="span" className={styles.eyebrow}>Comment ça marche</Reveal>
            <h2 className={styles.title}>
              <SplitText
                inView
                lines={[
                  { text: 'Comment fonctionne' },
                  { text: "l'app Canymo", className: styles.accent },
                ]}
              />
            </h2>
            <Reveal as="p" className={styles.subtitle} delay={0.3}>
              Pas besoin d'être expert. Canymo fait le travail complexe,
              toi tu profites de tes moments avec ton chien.
            </Reveal>
            <Reveal className={styles.photo} delay={0.4} y={40}>
              <Image
                src="/images/golden-retriever-sourire.jpg"
                alt="Gros plan d'un Golden Retriever souriant, la langue sortie, sur fond d'herbe verte"
                fill
                sizes="(max-width: 900px) 90vw, 440px"
                className={styles.photoImg}
              />
              <span className={styles.photoChip}>
                <span className={styles.chipDot} /> 5/7 jours actifs cette semaine
              </span>
            </Reveal>
          </div>
        </div>

        <div ref={stepsRef} className={styles.steps}>
          <div className={styles.line} aria-hidden="true">
            <m.div className={styles.lineFill} style={{ scaleY: lineScale }} />
          </div>

          {steps.map(({ Icon, number, title, desc, tags }) => (
            <m.article
              key={number}
              className={styles.step}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.5 }}
            >
              <m.div
                className={styles.node}
                variants={{
                  hidden: { scale: 0.6, backgroundColor: '#FFFAF4', color: '#2D6444' },
                  show: {
                    scale: 1,
                    backgroundColor: '#1C3D2A',
                    color: '#C9A84C',
                    transition: { duration: 0.6, ease: EASE },
                  },
                }}
              >
                <Icon size={22} />
              </m.div>

              <m.div
                className={styles.card}
                variants={{
                  hidden: { opacity: 0, x: 40 },
                  show: { opacity: 1, x: 0, transition: { duration: 0.9, ease: EASE, delay: 0.1 } },
                }}
              >
                <span className={styles.stepNumber}>{number}</span>
                <h3 className={styles.stepTitle}>{title}</h3>
                <p className={styles.stepDesc}>{desc}</p>
                <ul className={styles.tags}>
                  {tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </m.div>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
