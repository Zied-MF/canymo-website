'use client'
import { m } from 'motion/react'

export const EASE = [0.16, 1, 0.3, 1]

// Generic scroll-triggered reveal.
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  y = 32,
  duration = 0.9,
  amount = 0.25,
  className,
  style,
}) {
  const Tag = m[as]
  return (
    <Tag
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}
