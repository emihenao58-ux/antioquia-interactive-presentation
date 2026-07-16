'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'

/**
 * A gentle, one-time hint shown at the very start so presenters know how to
 * advance. It fades away after the first interaction.
 */
export function NavHint({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          className="pointer-events-none absolute inset-x-0 bottom-16 z-30 flex justify-center"
        >
          <motion.div
            animate={{ x: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="flex items-center gap-2 rounded-full border border-foreground/15 bg-background/30 px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-foreground/70 backdrop-blur-sm"
          >
            <span>Avanza</span>
            <ChevronRight className="h-4 w-4" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
