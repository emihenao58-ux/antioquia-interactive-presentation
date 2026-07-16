'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Title, Subtitle } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { IMAGES, DISHES } from '@/lib/content'

export function FoodScene() {
  return (
    <SceneContainer
      align="bottom-left"
      background={
        <BackgroundLayer
          src={IMAGES.bandejaPaisa}
          alt="Bandeja paisa tradicional"
          overlay="full"
          zoom="in"
          dim={0.25}
        />
      }
    >
      <div className="flex w-full max-w-6xl flex-col gap-6 pb-4">
        <Kicker tone="gold">Capítulo III · La identidad paisa</Kicker>
        <Title size="md">Sabor que sabe a hogar</Title>
        <Subtitle>
          La cocina antioqueña es abundante, honesta y llena de tradición.
        </Subtitle>

        <div className="mt-2 grid gap-4 sm:grid-cols-3">
          {DISHES.map((dish) => (
            <motion.div
              key={dish.name}
              variants={riseItem}
              className="overflow-hidden rounded-lg border border-border/60 bg-card/40 backdrop-blur-sm"
            >
              <div className="relative h-32 w-full overflow-hidden sm:h-36">
                <img
                  src={dish.image || '/placeholder.svg'}
                  alt={dish.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="font-display text-xl font-semibold text-gold">
                  {dish.name}
                </h3>
                <p className="mt-1 text-sm text-foreground/70">{dish.note}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SceneContainer>
  )
}
