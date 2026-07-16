'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Title, Subtitle } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { IMAGES, PERSONALITIES } from '@/lib/content'

export function PersonalitiesScene() {
  return (
    <SceneContainer
      align="bottom-left"
      background={
        <BackgroundLayer
          src={IMAGES.artPlaza}
          alt="Plaza de esculturas en Medellín"
          overlay="full"
          zoom="out"
          dim={0.2}
        />
      }
    >
      <div className="flex w-full max-w-4xl flex-col gap-6 pb-4">
        <Kicker tone="sky">Capítulo IV · Antioquia y Colombia</Kicker>
        <Title size="md">Talento que trasciende fronteras</Title>
        <Subtitle>
          Del arte a la música, los antioqueños han llevado el nombre de Colombia
          al mundo entero.
        </Subtitle>

        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          {PERSONALITIES.map((p) => (
            <motion.div
              key={p.name}
              variants={riseItem}
              className="rounded-lg border border-border/60 bg-card/40 p-5 backdrop-blur-sm"
            >
              <h3 className="font-display text-2xl font-bold">{p.name}</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-sky">
                {p.role}
              </p>
              <p className="mt-2 text-base text-foreground/75">{p.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </SceneContainer>
  )
}
