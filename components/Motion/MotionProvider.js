'use client'
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'

// LazyMotion + `m` components keep the initial bundle small (~5kb).
// reducedMotion="user" respects the OS "reduce motion" setting automatically.
export default function MotionProvider({ children }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
