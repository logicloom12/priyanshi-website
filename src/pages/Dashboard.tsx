// FILE: foldenew/src/pages/Dashboard.tsx
import { motion } from 'framer-motion'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import { Users, Calendar, TrendingUp, Activity } from 'lucide-react'
import { StatCard } from '../components/StatCard'
import { GlassCard } from '../components/GlassCard'

const lineData = [
  { name: 'Jan', members: 120, events: 8 },
  { name: 'Feb', members: 180, events: 12 },
  { name: 'Mar', members: 240, events: 15 },
  { name: 'Apr', members: 320, events: 18 },
  { name: 'May', members: 410, events: 22 },
  { name: 'Jun', members: 520, events: 28 },
]

const pieData = [
  { name: 'Tech', value: 35, color: '#00f5ff' },
  { name: 'Cultural', value: 25, color: '#a855f7' },
  { name: 'Sports', value: 20, color: '#22c55e' },
  { name: 'Academic', value: 15, color: '#f59e0b' },
  { name: 'Other', value: 5, color: '#64748b' },
]

const recentActivity = [
  { action: 'New member joined', society: 'Tech Club', time: '2 min ago' },
  { action: 'Event created', society: 'Drama Society', time: '15 min ago' },
  { action: 'Society updated', society: 'Photography Club', time: '1 hr ago' },
  { action: 'Registration closed', society: 'Hackathon 2025', time: '2 hrs ago' },
]

const upcomingEvents = [
  { title: 'Code Jam Finals', date: 'Feb 15', society: 'Tech Club' },
  { title: 'Annual Fest', date: 'Feb 20', society: 'Cultural Council' },
  { title: 'Sports Day', date: 'Feb 25', society: 'Sports Committee' },
]

export function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 py-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Welcome back! Here's what's happening.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Societies"
          value={24}
          icon={Users}
          trend={{ value: 12, positive: true }}
          delay={0}
        />
        <StatCard
          title="Upcoming Events"
          value={18}
          icon={Calendar}
          trend={{ value: 8, positive: true }}
          delay={0.1}
        />
        <StatCard
          title="Active Members"
          value={1250}
          icon={TrendingUp}
          trend={{ value: 23, positive: true }}
          delay={0.2}
        />
        <StatCard
          title="This Month"
          value={32}
          icon={Activity}
          trend={{ value: 5, positive: false }}
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Growth Overview
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="members"
                    stroke="#00f5ff"
                    strokeWidth={2}
                    dot={{ fill: '#00f5ff' }}
                    name="Members"
                  />
                  <Line
                    type="monotone"
                    dataKey="events"
                    stroke="#a855f7"
                    strokeWidth={2}
                    dot={{ fill: '#a855f7' }}
                    name="Events"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Society Distribution
            </h2>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: '16px',
                      backdropFilter: 'blur(12px)',
                      border: '1px solid rgba(255,255,255,0.2)',
                    }}
                  />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Activity
            </h2>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center justify-between py-3 border-b border-white/10 last:border-0"
                >
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{item.action}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{item.society}</p>
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500">{item.time}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Upcoming Events
            </h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 dark:bg-black/5
                    hover:bg-white/10 dark:hover:bg-black/10 transition-colors"
                >
                  <div className="h-12 w-12 rounded-2xl bg-neon-cyan/20 flex items-center justify-center flex-shrink-0">
                    <Calendar className="h-6 w-6 text-neon-cyan" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 dark:text-white truncate">
                      {event.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{event.society}</p>
                  </div>
                  <span className="text-sm font-medium text-neon-purple">{event.date}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  )
}
