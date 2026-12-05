'use client'
import { Fragment } from 'react'
import { m } from 'motion/react'
import { EASE } from './Reveal'
import styles from './SplitText.module.css'

/**
 * Reveals text word by word, each word sliding up from a clipping mask.
 * `lines` is an array of { text, className } so each line can be styled
 * (e.g. the gold accent line). Full text stays in the DOM for SEO.
 */
export default function SplitText({
  lines,
  delay = 0,
  stagger = 0.06,
  inView = false,
}) {
  let index = 0
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, amount: 0.5 } }
    : { animate: 'show' }

  return (
    <m.span className={styles.root} initial="hidden" {...trigger}>
      {lines.map((line, li) => (
        <span key={li} className={`${styles.line} ${line.className || ''}`}>
          {line.text.split(' ').map((word, wi) => {
            const i = index++
            return (
              <Fragment key={wi}>
              <span className={styles.mask}>
                <m.span
                  className={styles.word}
                  variants={{
                    hidden: { y: '110%', rotate: 4 },
                    show: {
                      y: '0%',
                      rotate: 0,
                      transition: { duration: 0.9, ease: EASE, delay: delay + i * stagger },
                    },
                  }}
                >
                  {word}
                </m.span>
              </span>
              {' '}
              </Fragment>
            )
          })}
        </span>
      ))}
    </m.span>
  )
}
