'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Title } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'
import { FACTS, IMAGES } from '@/lib/content'

export function FactsScene() {
  return (
    <SceneContainer
      align="bottom-left"
      className="pb-24"
      background={
        <BackgroundLayer
          src={IMAGES.medellin}
          alt="Medellín, capital de Antioquia, en el Valle de Aburrá al atardecer"
          overlay="bottom"
          zoom="out"
        />
      }
    >
      <div className="flex max-w-5xl flex-col gap-8">
        <div className="flex flex-col gap-3">
          <Kicker tone="gold">La capital de la montaña</Kicker>
          <Title size="md">Medellín</Title>
        </div>

        <div className="grid grid-cols-2 gap-x-10 gap-y-8 sm:flex sm:flex-wrap sm:gap-x-16">
          {FACTS.map((fact) => (
            <motion.div
              key={fact.label}
              variants={riseItem}
              className="flex flex-col"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold/90">
                {fact.label}
              </span>
              <span className="mt-1 font-display text-4xl font-bold tracking-title sm:text-5xl">
                {fact.value}
              </span>
              {fact.hint && (
                <span className="mt-0.5 text-sm font-light text-foreground/60">
                  {fact.hint}
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </SceneContainer>
  )
}
