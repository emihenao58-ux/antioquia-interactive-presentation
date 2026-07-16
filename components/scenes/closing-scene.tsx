'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Subtitle } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { IMAGES } from '@/lib/content'

export function ClosingScene() {
  return (
    <SceneContainer
      align="center"
      background={
        <BackgroundLayer
          src={IMAGES.closing}
          alt="Amanecer sobre las montañas de Antioquia"
          overlay="center"
          zoom="in"
          dim={0.2}
        />
      }
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Kicker tone="gold" className="justify-center">
          Gracias
        </Kicker>

        <motion.h2
          variants={riseItem}
          className="font-display text-5xl font-bold leading-tight tracking-title text-balance text-shadow-cinematic sm:text-6xl md:text-7xl"
        >
          Antioquia late en el corazón de Colombia
        </motion.h2>

        <motion.div variants={riseItem} className="h-px w-24 bg-gold/70" aria-hidden />

        <Subtitle className="text-center text-foreground/80">
          Su gente, su tierra y su cultura siguen construyendo el futuro del país.
        </Subtitle>

        <motion.p
          variants={riseItem}
          className="mt-2 font-display text-lg italic text-foreground/60"
        >
          &ldquo;Berraquera, trabajo y orgullo paisa.&rdquo;
        </motion.p>
      </div>
    </SceneContainer>
  )
}
