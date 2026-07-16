'use client'

import { motion } from 'framer-motion'
import { kenBurns } from '@/lib/motion'

type Overlay = 'bottom' | 'left' | 'center' | 'full' | 'none'

interface BackgroundLayerProps {
  src: string
  alt: string
  /** Direction of the slow Ken Burns zoom */
  zoom?: 'in' | 'out'
  /** Gradient scrim placement to keep text legible */
  overlay?: Overlay
  /** Extra darkening 0–1 */
  dim?: number
  priority?: boolean
}

const OVERLAY_GRADIENT: Record<Overlay, string> = {
  bottom:
    'linear-gradient(to top, rgba(9,17,13,0.92) 0%, rgba(9,17,13,0.55) 32%, rgba(9,17,13,0.15) 60%, rgba(9,17,13,0.05) 100%)',
  left: 'linear-gradient(to right, rgba(9,17,13,0.9) 0%, rgba(9,17,13,0.6) 38%, rgba(9,17,13,0.1) 70%, rgba(9,17,13,0) 100%)',
  center:
    'radial-gradient(ellipse at center, rgba(9,17,13,0.25) 0%, rgba(9,17,13,0.7) 100%)',
  full: 'linear-gradient(to top, rgba(9,17,13,0.85) 0%, rgba(9,17,13,0.6) 100%)',
  none: 'linear-gradient(rgba(9,17,13,0) 0%, rgba(9,17,13,0) 100%)',
}

export function BackgroundLayer({
  src,
  alt,
  zoom = 'in',
  overlay = 'bottom',
  dim = 0,
}: BackgroundLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-background">
      <motion.img
        src={src || '/placeholder.svg'}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: zoom === 'in' ? 1.06 : 1.2 }}
        animate={{ scale: zoom === 'in' ? 1.2 : 1.06 }}
        transition={kenBurns}
      />
      {/* Legibility scrim */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: OVERLAY_GRADIENT[overlay] }}
      />
      {/* Subtle vignette for cinematic framing */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)',
        }}
      />
      {dim > 0 && (
        <div
          className="absolute inset-0"
          style={{ backgroundColor: `rgba(9,17,13,${dim})` }}
        />
      )}
    </div>
  )
}
