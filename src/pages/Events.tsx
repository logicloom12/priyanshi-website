// FILE: foldenew/src/pages/Events.tsx
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { EventCard } from '../components/EventCard'

const events = [
  {
    id: '1',
    title: 'Code Jam Finals 2025',
    date: 'Feb 15, 2025 • 2:00 PM',
    venue: 'Tech Auditorium',
    capacity: 100,
    registered: 87,
    status: 'live' as const,
  },
  {
    id: '2',
    title: 'Annual Cultural Fest',
    date: 'Feb 20, 2025 • 10:00 AM',
    venue: 'Main Ground',
    capacity: 500,
    registered: 432,
    status: 'upcoming' as const,
  },
  {
    id: '3',
    title: 'Photography Workshop',
    date: 'Feb 18, 2025 • 4:00 PM',
    venue: 'Art Block Room 101',
    capacity: 30,
    registered: 30,
    status: 'closed' as const,
  },
  {
    id: '4',
    title: 'Sports Day Opening',
    date: 'Feb 25, 2025 • 8:00 AM',
    venue: 'Sports Complex',
    capacity: 200,
    registered: 156,
    status: 'upcoming' as const,
  },
  {
    id: '5',
    title: 'Startup Pitch Night',
    date: 'Feb 22, 2025 • 6:00 PM',
    venue: 'Innovation Hub',
    capacity: 80,
    registered: 45,
    status: 'upcoming' as const,
  },
  {
    id: '6',
    title: 'Drama Society Show',
    date: 'Feb 28, 2025 • 7:00 PM',
    venue: 'Auditorium',
    capacity: 150,
    registered: 112,
    status: 'upcoming' as const,
  },
]

export function Events() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 py-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Events</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Discover and register for upcoming events
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-3xl px-4 py-2 bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 w-full sm:w-80">
          <Search className="h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
          <input
            type="search"
            placeholder="Search events..."
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
          >
            <EventCard
              title={event.title}
              date={event.date}
              venue={event.venue}
              capacity={event.capacity}
              registered={event.registered}
              status={event.status}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
