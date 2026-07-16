'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Title, Subtitle } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { IMAGES, SUBREGIONS } from '@/lib/content'

export function SubregionsScene() {
  return (
    <SceneContainer
      align="bottom-left"
      background={
        <BackgroundLayer
          src={IMAGES.subregions}
          alt="Vista aérea de los diversos paisajes de Antioquia"
          overlay="full"
          zoom="out"
          dim={0.2}
        />
      }
    >
      <div className="flex max-w-5xl flex-col gap-6 pb-4">
        <Kicker tone="green">Capítulo II · Una tierra llena de vida</Kicker>
        <Title size="md">Nueve subregiones, un solo territorio</Title>
        <Subtitle>
          De los valles cafeteros a las selvas del Urabá, Antioquia es un mosaico
          de climas, paisajes y gentes.
        </Subtitle>

        <div className="mt-2 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3 lg:grid-cols-3">
          {SUBREGIONS.map((region, i) => (
            <motion.div
              key={region}
              variants={riseItem}
              className="flex items-center gap-3 border-l-2 border-gold/50 pl-3"
            >
              <span className="font-mono text-xs text-gold/80">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-base font-medium text-foreground/90 sm:text-lg">
                {region}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </SceneContainer>
  )
}
