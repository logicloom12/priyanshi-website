// FILE: foldenew/src/pages/Societies.tsx
import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { SocietyCard } from '../components/SocietyCard'

const societies = [
  {
    id: '1',
    name: 'Tech Club',
    description: 'Code, build, and innovate. Join us for hackathons, workshops, and tech talks.',
    members: 245,
    category: 'Tech',
  },
  {
    id: '2',
    name: 'Drama Society',
    description: 'Express yourself on stage. Theater, improv, and performance arts.',
    members: 89,
    category: 'Cultural',
  },
  {
    id: '3',
    name: 'Photography Club',
    description: 'Capture moments. Learn composition, editing, and studio photography.',
    members: 156,
    category: 'Arts',
  },
  {
    id: '4',
    name: 'Sports Committee',
    description: 'Stay active. Football, basketball, cricket, and more.',
    members: 312,
    category: 'Sports',
  },
  {
    id: '5',
    name: 'Literary Society',
    description: 'Poetry, creative writing, and book clubs for literature lovers.',
    members: 78,
    category: 'Academic',
  },
  {
    id: '6',
    name: 'Music & Dance',
    description: 'From classical to hip-hop. Bands, choirs, and dance crews.',
    members: 198,
    category: 'Cultural',
  },
]

export function Societies() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 py-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Societies</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Explore and join college societies
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-3xl px-4 py-2 bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10 w-full sm:w-80">
          <Search className="h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
          <input
            type="search"
            placeholder="Search societies..."
            className="flex-1 bg-transparent border-none outline-none text-sm placeholder:text-gray-500 dark:placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" style={{ perspective: '1000px' }}>
        {societies.map((society, i) => (
          <motion.div
            key={society.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 * i }}
          >
            <SocietyCard
              name={society.name}
              description={society.description}
              members={society.members}
              category={society.category}
            />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
