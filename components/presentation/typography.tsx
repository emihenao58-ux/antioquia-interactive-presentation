'use client'

import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { riseItem, fadeItem } from '@/lib/motion'
import { cn } from '@/lib/utils'

/** Small uppercase label above a title — sets the chapter/context */
export function Kicker({
  children,
  className,
  tone = 'gold',
}: {
  children: ReactNode
  className?: string
  tone?: 'gold' | 'sky' | 'green' | 'muted'
}) {
  const toneClass = {
    gold: 'text-gold',
    sky: 'text-sky',
    green: 'text-green',
    muted: 'text-muted-foreground',
  }[tone]

  return (
    <motion.div
      variants={riseItem}
      className={cn(
        'flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.32em] sm:text-sm',
        toneClass,
        className,
      )}
    >
      <span className="h-px w-8 bg-current opacity-60" aria-hidden />
      <span>{children}</span>
    </motion.div>
  )
}

export function Title({
  children,
  className,
  size = 'lg',
}: {
  children: ReactNode
  className?: string
  size?: 'md' | 'lg' | 'xl'
}) {
  const sizeClass = {
    md: 'text-4xl sm:text-5xl md:text-6xl',
    lg: 'text-5xl sm:text-6xl md:text-7xl lg:text-8xl',
    xl: 'text-6xl sm:text-7xl md:text-8xl lg:text-9xl',
  }[size]

  return (
    <motion.h2
      variants={riseItem}
      className={cn(
        'font-display font-bold leading-[0.95] tracking-title text-balance text-shadow-cinematic',
        sizeClass,
        className,
      )}
    >
      {children}
    </motion.h2>
  )
}

export function Subtitle({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <motion.p
      variants={riseItem}
      className={cn(
        'max-w-2xl text-lg font-light leading-relaxed text-foreground/85 text-pretty sm:text-xl md:text-2xl text-shadow-cinematic',
        className,
      )}
    >
      {children}
    </motion.p>
  )
}

/** Generic fade-in wrapper for any element that should join the stagger */
export function Reveal({
  children,
  className,
  variant = 'rise',
}: {
  children: ReactNode
  className?: string
  variant?: 'rise' | 'fade'
}) {
  return (
    <motion.div
      variants={variant === 'rise' ? riseItem : fadeItem}
      className={className}
    >
      {children}
    </motion.div>
  )
}
