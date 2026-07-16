'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { riseItem } from '@/lib/motion'

interface ChapterIntroProps {
  label: string
  title: string
  image: string
  alt: string
}

/**
 * A quiet full-screen title card that marks the passage into a new chapter —
 * the visual equivalent of arriving somewhere new.
 */
export function ChapterIntro({ label, title, image, alt }: ChapterIntroProps) {
  return (
    <SceneContainer
      align="center"
      background={
        <BackgroundLayer
          src={image}
          alt={alt}
          overlay="center"
          zoom="in"
          dim={0.35}
        />
      }
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <motion.span
          variants={riseItem}
          className="text-sm font-semibold uppercase tracking-[0.4em] text-gold"
        >
          {label}
        </motion.span>
        <motion.div variants={riseItem} className="h-px w-16 bg-gold/60" aria-hidden />
        <motion.h2
          variants={riseItem}
          className="font-display text-5xl font-bold leading-[0.98] tracking-title text-balance text-shadow-cinematic sm:text-6xl md:text-7xl"
        >
          {title}
        </motion.h2>
      </div>
    </SceneContainer>
  )
}
