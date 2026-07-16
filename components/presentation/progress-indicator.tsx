'use client'

import { motion } from 'framer-motion'
import { CHAPTERS } from '@/lib/content'
import { cn } from '@/lib/utils'

interface ProgressIndicatorProps {
  /** chapter id for each scene, in order */
  sceneChapters: number[]
  index: number
  hidden?: boolean
}

/**
 * A whisper-quiet progress cue. Four segments (one per chapter) fill as the
 * presentation advances. No labels, no buttons — it never competes with content.
 */
export function ProgressIndicator({
  sceneChapters,
  index,
  hidden,
}: ProgressIndicatorProps) {
  const currentChapter = sceneChapters[index]

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={{ opacity: hidden ? 0 : 1 }}
      transition={{ duration: 0.6 }}
      className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex justify-center pb-6"
    >
      <div className="flex items-center gap-2">
        {CHAPTERS.map((chapter) => {
          const scenesInChapter = sceneChapters.filter((c) => c === chapter.id)
          const total = scenesInChapter.length
          // index of current scene within this chapter (0-based)
          const firstGlobal = sceneChapters.indexOf(chapter.id)
          const localIndex = index - firstGlobal
          let fill = 0
          if (currentChapter > chapter.id) fill = 1
          else if (currentChapter === chapter.id)
            fill = total <= 1 ? 1 : (localIndex + 1) / total

          return (
            <div
              key={chapter.id}
              className="h-[3px] w-10 overflow-hidden rounded-full bg-foreground/15 sm:w-14"
            >
              <motion.div
                className={cn('h-full rounded-full bg-gold')}
                initial={false}
                animate={{ scaleX: fill }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}
