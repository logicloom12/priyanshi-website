// FILE: foldenew/src/components/SocietyCard.tsx
import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface SocietyCardProps {
  name: string
  description: string
  members: number
  category: string
  image?: string
}

export function SocietyCard({ name, description, members, category }: SocietyCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x)
  const mouseYSpring = useSpring(y)

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className="rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
        p-6 shadow-glow-soft dark:shadow-glow-soft-dark
        hover:shadow-glow-cyan transition-shadow duration-300
        perspective-1000"
    >
      <div
        style={{ transform: 'translateZ(20px)' }}
        className="flex flex-col h-full"
      >
        <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center mb-4">
          <span className="text-2xl font-bold text-white">{name.charAt(0)}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">{name}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 flex-1 line-clamp-2 mb-4">
          {description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-neon-cyan/20 text-neon-cyan">
            {category}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">{members} members</span>
        </div>
      </div>
    </motion.div>
  )
}
