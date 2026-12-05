'use client'
import { useRef } from 'react'
import Image from 'next/image'
import { m, useScroll, useTransform } from 'motion/react'
import Reveal from '@/components/Motion/Reveal'
import SplitText from '@/components/Motion/SplitText'
import Magnetic from '@/components/Motion/Magnetic'
import { ArrowIcon } from '@/components/Icons/Icons'
import styles from './CTAFinal.module.css'

export default function CTAFinal() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1])
  const radius = useTransform(scrollYProgress, [0, 1], [64, 0])

  return (
    <section ref={ref} className={styles.outer}>
      <m.div className={styles.section} style={{ scale, borderRadius: radius }}>
        <div className={styles.glow} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.seal}>
            <svg viewBox="0 0 120 120" className={styles.sealText} aria-hidden="true">
              <defs>
                <path id="cta-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
              </defs>
              <text>
                <textPath href="#cta-circle" textLength="284" lengthAdjust="spacing">
                  GRATUIT · SANS ENGAGEMENT · GRATUIT · SANS ENGAGEMENT ·
                </textPath>
              </text>
            </svg>
            <span className={styles.sealPhoto}>
              <Image
                src="/images/femme-calin-chien.jpg"
                alt="Femme souriante tenant son chien dans ses bras dans un parc"
                fill
                sizes="110px"
                style={{ objectFit: 'cover', objectPosition: '58% 30%' }}
              />
            </span>
          </div>

          <h2 className={styles.title}>
            <SplitText
              inView
              lines={[
                { text: 'Prêt à offrir le meilleur' },
                { text: 'à ton compagnon ?', className: styles.accent },
              ]}
            />
          </h2>
          <Reveal as="p" className={styles.subtitle} delay={0.3}>
            Essaie Canymo gratuitement. Ton chien te remerciera.
          </Reveal>
          <Reveal className={styles.buttons} delay={0.45}>
            <Magnetic>
              <a href="https://app.canymo.com" className={styles.btnLight}>
                <span>Essayer gratuitement</span>
                <span className={styles.btnArrow}><ArrowIcon size={18} /></span>
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </m.div>
    </section>
  )
}
