// FILE: foldenew/src/components/EventCard.tsx
import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'

interface EventCardProps {
  title: string
  date: string
  venue: string
  capacity: number
  registered: number
  status: 'upcoming' | 'live' | 'closed'
}

export function EventCard({ title, date, venue, capacity, registered, status }: EventCardProps) {
  const fillPercent = Math.min((registered / capacity) * 100, 100)

  const statusConfig = {
    upcoming: { label: 'Upcoming', pulse: false, color: 'bg-neon-cyan' },
    live: { label: 'Live', pulse: true, color: 'bg-emerald-500' },
    closed: { label: 'Closed', pulse: false, color: 'bg-gray-500' },
  }

  const { label, pulse, color } = statusConfig[status]

  return (
    <motion.div
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
        p-6 shadow-glow-soft dark:shadow-glow-soft-dark overflow-hidden
        hover:shadow-glow-purple hover:border-neon-purple/30 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
          <Calendar className="h-6 w-6 text-white" />
        </div>
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-white ${color}`}
        >
          {pulse && <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />}
          {label}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-neon-purple transition-colors">
        {title}
      </h3>
      <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 flex-shrink-0" />
          {date}
        </div>
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 flex-shrink-0" />
          {venue}
        </div>
      </div>
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-gray-500 dark:text-gray-400">Capacity</span>
          <span className="font-medium text-gray-900 dark:text-white">
            {registered}/{capacity}
          </span>
        </div>
        <div className="h-2 rounded-full bg-white/20 dark:bg-black/20 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${fillPercent}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
          />
        </div>
      </div>
    </motion.div>
  )
}
