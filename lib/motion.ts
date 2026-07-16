import type { Variants, Transition } from 'framer-motion'

/**
 * Shared cinematic motion language.
 * Calm, elegant, purposeful. No bounce, no spin, no flash.
 * Timings follow the Build Guide:
 *  - Scene entrance: 0.6–1.2s
 *  - Element animations: 0.3–0.8s
 *  - Chapter transitions: 1–1.5s
 */

// Smooth cinematic easing (custom cubic-bezier, gentle ease-out)
export const easeCinematic: [number, number, number, number] = [0.22, 1, 0.36, 1]
export const easeSoft: [number, number, number, number] = [0.4, 0, 0.2, 1]

// Scene-level cross-fade + gentle scale (feels like traveling between places)
export const sceneVariants: Variants = {
  initial: { opacity: 0, scale: 1.04 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, ease: easeCinematic },
  },
  exit: {
    opacity: 0,
    scale: 0.99,
    transition: { duration: 0.7, ease: easeSoft },
  },
}

// Staggered content container
export const contentContainer: Variants = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.14, delayChildren: 0.35 },
  },
  exit: {
    transition: { staggerChildren: 0.04, staggerDirection: -1 },
  },
}

// Soft upward reveal for text/elements
export const riseItem: Variants = {
  initial: { opacity: 0, y: 26 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeCinematic },
  },
  exit: {
    opacity: 0,
    y: -14,
    transition: { duration: 0.4, ease: easeSoft },
  },
}

// Gentle fade for secondary elements
export const fadeItem: Variants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { duration: 0.9, ease: easeSoft } },
  exit: { opacity: 0, transition: { duration: 0.4 } },
}

// Horizontal reveal (for image masks / dividers)
export const wipeItem: Variants = {
  initial: { opacity: 0, x: 40 },
  animate: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: easeCinematic },
  },
  exit: { opacity: 0, x: -20, transition: { duration: 0.4 } },
}

export const kenBurns: Transition = {
  duration: 18,
  ease: 'linear',
}
