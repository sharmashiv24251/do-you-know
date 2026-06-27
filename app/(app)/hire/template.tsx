'use client'
import { motion } from 'framer-motion'

export default function HireTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.38, ease: [0.32, 0, 0.67, 0] }}
      className="absolute inset-0 h-full"
    >
      {children}
    </motion.div>
  )
}
