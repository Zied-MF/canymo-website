'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import styles from './Hero.module.css'

/**
 * Decorative looping video, built so it never hurts speed or SEO:
 * - the poster is a normal optimised <Image> (what users and Google see first)
 * - the video file is only requested after the page has fully loaded,
 *   when the browser is idle
 * - never loaded on small screens, with Save-Data / 2G, or when the user
 *   prefers reduced motion (the poster stays)
 * - pauses when off-screen, and has a pause button (accessibility)
 */
export default function HeroVideo({ src, poster, alt, sizes, imgClassName }) {
  const videoRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const conn = navigator.connection
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const slow = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))
    if (reduce || slow || window.innerWidth <= 480) return

    let idleId
    let timeoutId
    const start = () => setShouldLoad(true)
    const onLoad = () => {
      if ('requestIdleCallback' in window) idleId = window.requestIdleCallback(start, { timeout: 2500 })
      else timeoutId = window.setTimeout(start, 1200)
    }

    if (document.readyState === 'complete') onLoad()
    else window.addEventListener('load', onLoad, { once: true })

    return () => {
      window.removeEventListener('load', onLoad)
      if (idleId && 'cancelIdleCallback' in window) window.cancelIdleCallback(idleId)
      if (timeoutId) window.clearTimeout(timeoutId)
    }
  }, [])

  // Only play while visible.
  useEffect(() => {
    const video = videoRef.current
    if (!shouldLoad || !video) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !paused) video.play().catch(() => {})
      else video.pause()
    })
    io.observe(video)
    return () => io.disconnect()
  }, [shouldLoad, paused])

  const togglePause = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setPaused(false)
    } else {
      video.pause()
      setPaused(true)
    }
  }

  return (
    <>
      <Image src={poster} alt={alt} fill priority sizes={sizes} className={imgClassName} />
      {shouldLoad && (
        <>
          <video
            ref={videoRef}
            className={styles.photoVideo}
            style={{ opacity: playing ? 1 : 0 }}
            src={src}
            muted
            loop
            playsInline
            autoPlay
            preload="auto"
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setPlaying(true)}
          />
          <button
            type="button"
            className={styles.videoToggle}
            onClick={togglePause}
            aria-label={paused ? 'Lire la vidéo' : 'Mettre la vidéo en pause'}
          >
            {paused ? (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4l14 8-14 8z" /></svg>
            ) : (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            )}
          </button>
        </>
      )}
    </>
  )
}
