// FILE: foldenew/src/components/StatCard.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { type LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: number
  icon: LucideIcon
  trend?: { value: number; positive: boolean }
  delay?: number
}

export function StatCard({ title, value, icon: Icon, trend, delay = 0 }: StatCardProps) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    const duration = 1500
    const steps = 60
    const increment = value / steps
    let current = 0
    const timer = setInterval(() => {
      current += increment
      if (current >= value) {
        setDisplayValue(value)
        clearInterval(timer)
      } else {
        setDisplayValue(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
        p-6 shadow-glow-soft dark:shadow-glow-soft-dark
        hover:scale-[1.03] hover:-translate-y-1 hover:shadow-glow-cyan transition-all duration-300"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{title}</p>
          <p className="text-3xl font-bold mt-1 bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
            {displayValue}
          </p>
          {trend && (
            <p
              className={`text-sm mt-1 ${trend.positive ? 'text-emerald-500' : 'text-red-500'}`}
            >
              {trend.positive ? '+' : ''}{trend.value}% from last month
            </p>
          )}
        </div>
        <div className="h-12 w-12 rounded-2xl bg-neon-cyan/20 flex items-center justify-center">
          <Icon className="h-6 w-6 text-neon-cyan" />
        </div>
      </div>
    </motion.div>
  )
}
