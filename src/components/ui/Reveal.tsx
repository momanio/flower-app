import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useMotionPreference } from '../../hooks/useMotionPreference'

export function Reveal({ children, className }: { children: ReactNode; className: string }) {
  const reduced = useMotionPreference()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0.88, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.52, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
