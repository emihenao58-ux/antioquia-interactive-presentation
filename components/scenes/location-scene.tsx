'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { ColombiaMap } from '@/components/presentation/colombia-map'
import { Kicker, Title } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'

export function LocationScene() {
  return (
    <SceneContainer
      align="center"
      background={
        <div className="absolute inset-0">
          <ColombiaMap zoom zoomDelay={2.6} />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(9,17,13,0) 40%, rgba(9,17,13,0.65) 100%)',
            }}
          />
        </div>
      }
    >
      <div className="pointer-events-none flex h-full flex-col items-center justify-between py-16 text-center">
        <div className="flex flex-col items-center gap-4">
          <Kicker tone="sky">Ubicación</Kicker>
          <Title size="md">En el noroccidente de Colombia</Title>
        </div>

        <motion.p
          variants={riseItem}
          className="max-w-md text-base font-light text-foreground/75 text-pretty sm:text-lg"
        >
          Un departamento entre cordilleras, ríos y dos mares
        </motion.p>
      </div>
    </SceneContainer>
  )
}
