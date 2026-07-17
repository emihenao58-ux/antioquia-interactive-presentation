'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ProgressIndicator } from '@/components/presentation/progress-indicator'
import { NavHint } from '@/components/presentation/nav-hint'
import { ChapterIntro } from '@/components/presentation/chapter-intro'
import { FeatureScene } from '@/components/presentation/feature-scene'
import { HeroScene } from '@/components/scenes/hero-scene'
import { LocationScene } from '@/components/scenes/location-scene'
import { FactsScene } from '@/components/scenes/facts-scene'
import { SubregionsScene } from '@/components/scenes/subregions-scene'
import { FoodScene } from '@/components/scenes/food-scene'
import { PersonalitiesScene } from '@/components/scenes/personalities-scene'
import { ClosingScene } from '@/components/scenes/closing-scene'
import { IMAGES } from '@/lib/content'
import { AudioManager } from '@/lib/audio'
import { AUDIO } from '@/lib/audio/sounds'

interface Scene {
  chapter: number
  render: () => ReactNode
}

const SCENES: Scene[] = [
  // ── Capítulo I ──────────────────────────────────────────
  { chapter: 1, render: () => <HeroScene /> },
  { chapter: 1, render: () => <LocationScene /> },
  { chapter: 1, render: () => <FactsScene /> },

  // ── Capítulo II ─────────────────────────────────────────
  {
    chapter: 2,
    render: () => (
      <ChapterIntro
        label="Capítulo II"
        title="Una tierra llena de vida"
        image={IMAGES.natureRiver}
        alt="Río entre la selva de Antioquia"
      />
    ),
  },
  { chapter: 2, render: () => <SubregionsScene /> },
  {
    chapter: 2,
    render: () => (
      <FeatureScene
        image={IMAGES.guatape}
        alt="El Peñol de Guatapé sobre el embalse"
        kicker="Paisajes · Guatapé"
        title="El Peñón que corona el agua"
        subtitle="740 escalones que regalan una de las vistas más asombrosas de Colombia: un laberinto de islas verdes sobre el embalse."
        tone="sky"
        overlay="left"
        stats={[
          { value: '740', label: 'escalones' },
          { value: '2.135', label: 'metros s.n.m.' },
        ]}
      />
    ),
  },
  {
    chapter: 2,
    render: () => (
      <FeatureScene
        image={IMAGES.medellin}
        alt="Skyline de Medellín en el Valle de Aburrá"
        kicker="Capital · Medellín"
        title="La ciudad de la eterna primavera"
        subtitle="Rodeada de montañas, Medellín combina clima templado, transformación social e innovación reconocida en el mundo."
        tone="gold"
        overlay="full"
        align="bottom-left"
        highlight="Elegida una de las ciudades más innovadoras del planeta."
      />
    ),
  },
  {
    chapter: 2,
    render: () => (
      <FeatureScene
        image={IMAGES.natureRiver}
        alt="Naturaleza y ríos de Antioquia"
        kicker="Naturaleza"
        title="Biodiversidad sin fronteras"
        subtitle="Selvas húmedas, páramos, ríos caudalosos y una fauna exuberante hacen de Antioquia un santuario natural."
        tone="green"
        overlay="left"
        zoom="out"
      />
    ),
  },

  // ── Capítulo III ────────────────────────────────────────
  {
    chapter: 3,
    render: () => (
      <ChapterIntro
        label="Capítulo III"
        title="La identidad paisa"
        image={IMAGES.culturePeople}
        alt="Arriero paisa tradicional"
      />
    ),
  },
  {
    chapter: 3,
    render: () => (
      <FeatureScene
        image={IMAGES.culturePeople}
        alt="Arriero paisa con sombrero y carriel"
        kicker="Cultura · La gente"
        title="El alma arriera"
        subtitle="Trabajadores, cálidos y echados pa'lante. El carácter paisa se forjó en las montañas, a lomo de mula y con las manos."
        tone="gold"
        overlay="left"
        highlight="Berraquera: la fuerza de no rendirse jamás."
      />
    ),
  },
  { chapter: 3, render: () => <FoodScene /> },
  {
    chapter: 3,
    render: () => (
      <FeatureScene
        image={IMAGES.coffeeLandscape}
        alt="Cultivos de café en las montañas de Antioquia"
        kicker="Café"
        title="Tierra del mejor café"
        subtitle="En estas laderas se cultiva uno de los cafés más reconocidos del mundo, grano a grano, con tradición y paciencia."
        tone="gold"
        overlay="full"
        align="bottom-left"
        stats={[
          { value: '#1', label: 'exportación agrícola' },
          { value: '100%', label: 'arábica suave' },
        ]}
      />
    ),
  },
  {
    chapter: 3,
    render: () => (
      <FeatureScene
        image={IMAGES.silleteros}
        alt="Silletero en la Feria de las Flores"
        kicker="Tradición · Feria de las Flores"
        title="Flores que cuentan historias"
        subtitle="Cada agosto, los silleteros cargan a sus espaldas monumentales arreglos florales en el desfile más emblemático de la región."
        tone="sky"
        overlay="left"
      />
    ),
  },
  {
    chapter: 3,
    render: () => (
      <FeatureScene
        image={IMAGES.music}
        alt="Instrumentos tradicionales colombianos"
        kicker="Música y fiesta"
        title="Ritmo que se lleva en la sangre"
        subtitle="Del tiple y la guitarra a la música popular, Antioquia celebra la vida con canto, baile y alegría contagiosa."
        tone="gold"
        overlay="full"
        align="bottom-left"
      />
    ),
  },

  // ── Capítulo IV ─────────────────────────────────────────
  {
    chapter: 4,
    render: () => (
      <ChapterIntro
        label="Capítulo IV"
        title="Antioquia y Colombia"
        image={IMAGES.economyNight}
        alt="Medellín iluminada de noche"
      />
    ),
  },
  {
    chapter: 4,
    render: () => (
      <FeatureScene
        image={IMAGES.economyNight}
        alt="Medellín de noche, motor económico"
        kicker="Economía"
        title="Motor de la economía nacional"
        subtitle="Industria textil, energía, comercio y tecnología: Antioquia es uno de los pilares productivos de Colombia."
        tone="sky"
        overlay="full"
        align="bottom-left"
        stats={[
          { value: '2º', label: 'PIB del país' },
          { value: 'EPM', label: 'empresa insignia' },
        ]}
      />
    ),
  },
  {
    chapter: 4,
    render: () => (
      <FeatureScene
        image={IMAGES.history}
        alt="Plaza colonial histórica de Antioquia"
        kicker="Historia"
        title="Raíces de independencia"
        subtitle="Desde Santa Fe de Antioquia hasta la gesta libertadora, esta tierra ha sido protagonista de la historia de Colombia."
        tone="gold"
        overlay="left"
      />
    ),
  },
  { chapter: 4, render: () => <PersonalitiesScene /> },
  { chapter: 4, render: () => <ClosingScene /> },
]

const SCENE_CHAPTERS = SCENES.map((s) => s.chapter)

export function Deck() {
  const [index, setIndex] = useState(0)
  const [interacted, setInteracted] = useState(false)
  const touchStartX = useRef<number | null>(null)

  const audioManager = useRef(AudioManager.getInstance()).current

  const go = useCallback((dir: 1 | -1) => {
    setInteracted(true)
    setIndex((i) => {
      const next = i + dir
      if (next < 0) return 0
      if (next > SCENES.length - 1) return SCENES.length - 1
      return next
    })
  }, [])

  const jumpTo = useCallback((i: number) => {
    setInteracted(true)
    setIndex(Math.max(0, Math.min(SCENES.length - 1, i)))
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case ' ':
        case 'PageDown':
          e.preventDefault()
          go(1)
          break
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault()
          go(-1)
          break
        case 'Home':
          e.preventDefault()
          jumpTo(0)
          break
        case 'End':
          e.preventDefault()
          jumpTo(SCENES.length - 1)
          break

          case 'm':
case 'M':
  e.preventDefault()
  audioManager.toggleMute()
  break

case '+':
case '=':
  e.preventDefault()
  audioManager.volumeUp()
  break

case '-':
case '_':
  e.preventDefault()
  audioManager.volumeDown()
  break

  case '9':
  e.preventDefault()
  audioManager.backgroundVolumeDown()
  break

case '0':
  e.preventDefault()
  audioManager.backgroundVolumeUp()
  break
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, jumpTo])

  useEffect(() => {
  if (!interacted) return

  audioManager.init()
  audioManager.playBackgroundMusic()
}, [interacted])

useEffect(() => {
  if (!interacted) return

switch (index) {
  case 0:
  case 1:
  case 2:
  case 3:
    audioManager.playAmbience(AUDIO.ambience.nature)
    break

  case 4:
    audioManager.playAmbience(AUDIO.ambience.forest)
    break

  case 5:
    audioManager.playAmbience(AUDIO.ambience.guatape)
    break

  case 6:
    audioManager.playAmbience(AUDIO.ambience.medellín)
    break

  case 7:
  case 8:
    audioManager.playAmbience(AUDIO.ambience.nature2)
    break

  case 9:
    audioManager.playAmbience(AUDIO.ambience.coffee)
    break

case 10:
  audioManager.playAmbience(AUDIO.ambience.food)
  break

case 11:
  audioManager.playAmbience(AUDIO.ambience.coffee)
  break

case 12:
  audioManager.playAmbience(AUDIO.ambience.flowers)
  break

case 13:
  audioManager.playAmbience(AUDIO.ambience.music)
  break

case 14:
  audioManager.playAmbience(AUDIO.ambience.medellin1)
  break

case 15:
  audioManager.playAmbience(AUDIO.ambience.medellin1)
  break

case 16:
  audioManager.playAmbience(AUDIO.ambience.history)
  break

case 17:
  audioManager.playAmbience(AUDIO.ambience.medellin2)
  break

case 18:
  audioManager.playAmbience(AUDIO.ambience.nature)
  break
}
}, [index, interacted])

  const onClick = (e: React.MouseEvent) => {
    // Advance on right side, go back on left third
    const ratio = e.clientX / window.innerWidth
    go(ratio < 0.28 ? -1 : 1)
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1)
    touchStartX.current = null
  }

  return (
    <main
      onClick={onClick}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative h-[100dvh] w-full cursor-pointer select-none overflow-hidden bg-background"
      aria-label="Presentación sobre Antioquia"
    >
      <AnimatePresence mode="sync">
        <div key={index} className="absolute inset-0">
          {SCENES[index].render()}
        </div>
      </AnimatePresence>

      <ProgressIndicator sceneChapters={SCENE_CHAPTERS} index={index} />
      <NavHint visible={!interacted} />

      {/* Scene counter — subtle, top right */}
      <div className="pointer-events-none absolute right-6 top-6 z-30 font-mono text-xs tracking-widest text-foreground/40">
        {String(index + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}
      </div>
    </main>
  )
}
