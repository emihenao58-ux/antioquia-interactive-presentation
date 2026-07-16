'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { sceneVariants, contentContainer } from '@/lib/motion'
import { cn } from '@/lib/utils'

type Align = 'center' | 'left' | 'bottom-left' | 'bottom' | 'bottom-center'

interface SceneContainerProps {
  children: ReactNode
  /** Background layer (image, map, etc.) rendered behind the content */
  background?: ReactNode
  className?: string
  align?: Align
}

const ALIGN_CLASSES: Record<Align, string> = {
  center: 'items-center justify-center text-center',
  left: 'items-center justify-start text-left',
  'bottom-left': 'items-end justify-start text-left',
  bottom: 'items-end justify-center text-center',
  'bottom-center': 'items-end justify-center text-center',
}

/**
 * Every scene is an absolutely positioned full-screen layer.
 * Layers overlap during transitions to create a seamless "travel" cross-fade.
 */
export function SceneContainer({
  children,
  background,
  className,
  align = 'center',
}: SceneContainerProps) {
  return (
    <motion.section
      variants={sceneVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="absolute inset-0 h-full w-full overflow-hidden"
    >
      {background}
      <div className={cn('relative z-10 flex h-full w-full', ALIGN_CLASSES[align])}>
        <motion.div
          variants={contentContainer}
          initial="initial"
          animate="animate"
          exit="exit"
          className={cn('w-full max-w-[1600px] px-8 sm:px-14 md:px-20 lg:px-28', className)}
        >
          {children}
        </motion.div>
      </div>
    </motion.section>
  )
}
