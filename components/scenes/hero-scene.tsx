'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Subtitle } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { IMAGES } from '@/lib/content'

export function HeroScene() {
  return (
    <SceneContainer
      align="center"
      background={
        <BackgroundLayer
          src={IMAGES.hero}
          alt="Montañas andinas de Antioquia al amanecer"
          overlay="center"
          zoom="in"
          dim={0.15}
        />
      }
    >
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
        <Kicker tone="gold">Colombia · Día de la Independencia</Kicker>

        <motion.h1
          variants={riseItem}
          className="font-display text-7xl font-extrabold leading-[0.9] tracking-title text-balance text-shadow-cinematic sm:text-8xl md:text-9xl"
        >
          Antioquia
        </motion.h1>

        <motion.div
          variants={riseItem}
          className="h-px w-24 bg-gold/70"
          aria-hidden
        />

        <Subtitle className="text-center font-display text-2xl font-light sm:text-3xl md:text-4xl">
          El corazón de las montañas colombianas
        </Subtitle>

        <Subtitle className="text-center text-base text-foreground/70 sm:text-lg">
          Un recorrido por su historia, cultura, paisajes y legado
        </Subtitle>
      </div>
    </SceneContainer>
  )
}
