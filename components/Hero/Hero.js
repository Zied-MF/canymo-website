'use client'
import { useRef } from 'react'
import HeroVideo from './HeroVideo'
import { m, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react'
import SplitText from '@/components/Motion/SplitText'
import Magnetic from '@/components/Motion/Magnetic'
import { EASE } from '@/components/Motion/Reveal'
import {
  ArrowIcon, BowlIcon, BulbIcon, CheckIcon, DropIcon, MedalIcon, PawIcon, PinIcon, RunIcon,
} from '@/components/Icons/Icons'
import styles from './Hero.module.css'

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, ease: EASE, delay },
})

const screenItem = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: EASE } },
}

export default function Hero() {
  const sectionRef = useRef(null)

  // Scroll parallax: the mockup drifts up and the content fades as you leave the hero.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const phoneY = useTransform(scrollYProgress, [0, 1], [0, -140])
  const photoY = useTransform(scrollYProgress, [0, 1], [0, -40])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80])

  // Mouse tilt on the phone (desktop only).
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 })
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <section ref={sectionRef} className={styles.hero}>
      <div className={styles.mesh} aria-hidden="true">
        <span className={styles.meshGold} />
        <span className={styles.meshGreen} />
      </div>

      <div className={styles.container}>
        <m.div className={styles.content} style={{ opacity: contentOpacity, y: contentY }}>
          <m.div className={styles.badge} {...fadeUp(0)}>
            <span className={styles.pulse} />
            Early Access — Rejoins les premiers
          </m.div>

          {/* Brand slogan: same look as before, but a paragraph (not the H1) */}
          <p className={styles.title}>
            <SplitText
              delay={0.15}
              lines={[
                { text: 'Ton chien mérite' },
                { text: "d'être au top.", className: styles.accent },
              ]}
            />
          </p>

          <h1 className={styles.h1}>L'app qui aide ton chien à retrouver son poids idéal</h1>

          <m.p className={styles.subtitle} {...fadeUp(0.55)}>
            Ton chien a pris quelques kilos ? Canymo calcule sa ration de croquettes au gramme près,
            lui propose des sorties adaptées à sa race, à son âge et à la météo, et suit sa perte de
            poids semaine après semaine. En complément du suivi de ton vétérinaire.
          </m.p>

          <m.div className={styles.buttons} {...fadeUp(0.7)}>
            <Magnetic>
              <a href="https://app.canymo.com" className={styles.btnPrimary}>
                <span>Essayer gratuitement</span>
                <span className={styles.btnArrow}><ArrowIcon size={18} /></span>
              </a>
            </Magnetic>
            <a href="/comment-ca-marche" className={styles.btnSecondary}>
              Comment ça marche
            </a>
          </m.div>

          <m.p className={styles.trust} {...fadeUp(0.85)}>
            <CheckIcon size={16} strokeWidth={2.2} /> Gratuit pour commencer
            <span className={styles.dot} />
            <CheckIcon size={16} strokeWidth={2.2} /> Sans engagement
          </m.p>
        </m.div>

        <div className={styles.mockupArea} onPointerMove={onMove} onPointerLeave={onLeave}>
          <m.div className={styles.photoArch} style={{ y: photoY }}>
            <m.div
              className={styles.photoInner}
              initial={{ opacity: 0, scale: 0.92, rotate: -2 }}
              animate={{ opacity: 1, scale: 1, rotate: -4 }}
              transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
            >
              <HeroVideo
                src="/videos/golden-retriever-herbe.mp4"
                poster="/images/golden-retriever-herbe-poster.jpg"
                alt="Golden Retriever souriant, la langue sortie, debout dans l'herbe d'un jardin"
                sizes="(max-width: 480px) 0px, (max-width: 960px) 240px, 280px"
                imgClassName={styles.photoImg}
              />
            </m.div>
            <m.span
              className={styles.floatBadge1}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.6 }}
            >
              <span className={styles.floatInner}>
                <span className={styles.floatIconGold}><MedalIcon size={16} /></span>
                Plan personnalisé
              </span>
            </m.span>
          </m.div>

          <m.div style={{ y: phoneY }} className={styles.phoneWrap}>
            <m.div
              className={styles.phone}
              style={{ rotateX, rotateY, transformPerspective: 1200 }}
              initial={{ opacity: 0, y: 60, rotate: -4 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.3 }}
            >
              <div className={styles.phoneNotch} />
              <m.div
                className={styles.phoneScreen}
                initial="hidden"
                animate="show"
                variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.8 } } }}
              >
                <m.div className={styles.appHeader} variants={screenItem}>
                  <div>
                    <div className={styles.appGreeting}>Bonjour !</div>
                    <div className={styles.appSub}>Voici le plan de Max aujourd'hui</div>
                  </div>
                  <div className={styles.avatar}>M</div>
                </m.div>

                <m.div className={styles.dogCard} variants={screenItem}>
                  <div className={styles.dogAvatar}><PawIcon size={18} /></div>
                  <div className={styles.dogDetails}>
                    <strong>Max</strong>
                    <span>Golden Retriever · 3 ans · 28 kg</span>
                  </div>
                  <div className={styles.healthTag}><CheckIcon size={10} strokeWidth={3} /> En forme</div>
                </m.div>

                <m.div className={styles.statsRow} variants={screenItem}>
                  {[
                    { Icon: RunIcon, num: '45 min', lbl: 'Exercice' },
                    { Icon: BowlIcon, num: '280 g', lbl: 'Ration' },
                    { Icon: DropIcon, num: '600 ml', lbl: 'Eau' },
                  ].map(({ Icon, num, lbl }) => (
                    <div key={lbl} className={styles.stat}>
                      <span className={styles.statIcon}><Icon size={15} /></span>
                      <span className={styles.statNum}>{num}</span>
                      <span className={styles.statLbl}>{lbl}</span>
                    </div>
                  ))}
                </m.div>

                <m.div className={styles.progressCard} variants={screenItem}>
                  <div className={styles.progressTop}>
                    <span>Objectif semaine</span>
                    <span className={styles.progressCount}>5/7 jours</span>
                  </div>
                  <div className={styles.bar}>
                    <m.div
                      className={styles.barFill}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 0.71 }}
                      transition={{ duration: 1.4, ease: EASE, delay: 1.5 }}
                    />
                  </div>
                  <div className={styles.week}>
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                      <span key={i} className={i < 5 ? styles.dayDone : styles.day}>{d}</span>
                    ))}
                  </div>
                </m.div>

                <m.div className={styles.aiCard} variants={screenItem}>
                  <div className={styles.aiIcon}><BulbIcon size={15} /></div>
                  <div className={styles.aiText}>
                    <strong>Conseil du jour</strong>
                    <p>Promenade légère 30 min + séance sniffing en herbe</p>
                  </div>
                </m.div>
              </m.div>
            </m.div>
            <m.span
              className={styles.floatBadge2}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: EASE, delay: 1.8 }}
            >
              <span className={styles.floatInner}>
                <span className={styles.floatIconGreen}><PinIcon size={16} /></span>
                Météo intégrée
              </span>
            </m.span>
          </m.div>

        </div>
      </div>

      <m.a
        href="#comment-ca-marche"
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
      >
        <span className={styles.mouse}><span className={styles.wheel} /></span>
        <span>Découvre comment ça marche</span>
      </m.a>
    </section>
  )
}
