'use client'

import { motion } from 'framer-motion'
import { SceneContainer } from '@/components/presentation/scene-container'
import { BackgroundLayer } from '@/components/presentation/background-layer'
import { Kicker, Title, Subtitle, Reveal } from '@/components/presentation/typography'
import { riseItem } from '@/lib/motion'

type Tone = 'gold' | 'sky' | 'green' | 'muted'

interface FeatureStat {
  value: string
  label: string
}

interface FeatureSceneProps {
  image: string
  alt: string
  kicker: string
  title: string
  subtitle?: string
  tone?: Tone
  align?: 'left' | 'bottom-left' | 'center'
  overlay?: 'bottom' | 'left' | 'center' | 'full'
  zoom?: 'in' | 'out'
  titleSize?: 'md' | 'lg' | 'xl'
  stats?: FeatureStat[]
  /** Optional short highlight line under the subtitle */
  highlight?: string
}

export function FeatureScene({
  image,
  alt,
  kicker,
  title,
  subtitle,
  tone = 'gold',
  align = 'bottom-left',
  overlay = 'left',
  zoom = 'in',
  titleSize = 'lg',
  stats,
  highlight,
}: FeatureSceneProps) {
  const barColor = {
    gold: 'border-gold/60 text-gold',
    sky: 'border-sky/60 text-sky',
    green: 'border-green/60 text-green',
    muted: 'border-border text-muted-foreground',
  }[tone]

  return (
    <SceneContainer
      align={align}
      background={
        <BackgroundLayer
          src={image}
          alt={alt}
          overlay={overlay}
          zoom={zoom}
          dim={0.12}
        />
      }
    >
      <div className="flex max-w-3xl flex-col gap-5 pb-4">
        <Kicker tone={tone}>{kicker}</Kicker>
        <Title size={titleSize}>{title}</Title>
        {subtitle && <Subtitle>{subtitle}</Subtitle>}

        {highlight && (
          <Reveal>
            <p className={`border-l-2 pl-4 text-lg font-light italic text-foreground/80 ${barColor}`}>
              {highlight}
            </p>
          </Reveal>
        )}

        {stats && stats.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-8">
            {stats.map((s) => (
              <motion.div key={s.label} variants={riseItem} className="flex flex-col">
                <span className="font-display text-3xl font-bold sm:text-4xl">
                  {s.value}
                </span>
                <span className="text-sm uppercase tracking-wider text-foreground/60">
                  {s.label}
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </SceneContainer>
  )
}
