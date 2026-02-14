// FILE: foldenew/src/components/ThemeToggle.tsx
import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 transition-shadow hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative h-5 w-5">
        <motion.div
          initial={false}
          animate={{
            rotate: isDark ? 0 : 180,
            y: isDark ? 0 : 20,
            opacity: isDark ? 1 : 0,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Sun className="h-5 w-5 text-amber-400" />
        </motion.div>
        <motion.div
          initial={false}
          animate={{
            y: isDark ? -20 : 0,
            opacity: isDark ? 0 : 1,
          }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <Moon className="h-5 w-5 text-indigo-300" />
        </motion.div>
      </div>
    </motion.button>
  )
}
