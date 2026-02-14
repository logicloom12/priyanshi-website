// FILE: foldenew/src/pages/AI.tsx
import { motion } from 'framer-motion'
import { Sparkles, MessageCircle } from 'lucide-react'
import { useState } from 'react'

export function AI() {
  const [chatOpen, setChatOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 py-8 pb-24"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">AI Recommendations</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Get personalized society and event suggestions
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative rounded-3xl backdrop-blur-xl bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/10
          p-8 shadow-glow-soft dark:shadow-glow-soft-dark overflow-hidden"
      >
        {/* Sparkle animation */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0.5, 1.2, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.3,
              }}
            >
              <Sparkles className="h-6 w-6 text-neon-cyan" />
            </motion.div>
          ))}
        </div>

        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <Sparkles className="h-7 w-7 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Smart Recommendations
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Powered by AI
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10">
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                Based on your interests (Tech, Design)
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                We recommend: Tech Club, Photography Club, and the upcoming Code Jam event.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10">
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                Societies you might like
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Music & Dance, Literary Society, and Drama Society match your profile.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 dark:bg-black/5 border border-white/10">
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                Upcoming events for you
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Startup Pitch Night (Feb 22) and Photography Workshop (Feb 18) align with your goals.
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 px-6 py-3 rounded-2xl bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-medium
              hover:shadow-glow-cyan transition-shadow"
          >
            Get More Recommendations
          </motion.button>
        </div>
      </motion.div>

      {/* Floating Chatbot Button */}
      <motion.button
        onClick={() => setChatOpen(!chatOpen)}
        className="fixed bottom-24 md:bottom-8 right-6 z-50 flex h-14 w-14 items-center justify-center
          rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple text-white shadow-lg
          hover:shadow-glow-cyan focus:outline-none focus:ring-2 focus:ring-neon-cyan/50"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <span className="absolute -inset-1 rounded-full border-2 border-neon-cyan/40 animate-ping opacity-60" />
        <MessageCircle className="h-6 w-6 relative z-10" />
      </motion.button>

      {chatOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className="fixed bottom-36 md:bottom-24 right-6 z-50 w-80 rounded-3xl
            backdrop-blur-xl bg-white/90 dark:bg-black/90 border border-white/20 dark:border-white/10
            shadow-glow-soft p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <MessageCircle className="h-4 w-4 text-white" />
            </div>
            <span className="font-medium text-gray-900 dark:text-white">AI Assistant</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
            Ask me anything about societies or events. I'm here to help!
          </p>
          <input
            type="text"
            placeholder="Type your question..."
            className="w-full rounded-2xl px-4 py-2 bg-white/50 dark:bg-black/50 border border-white/20
              text-sm outline-none focus:ring-2 focus:ring-neon-cyan/50"
          />
        </motion.div>
      )}
    </motion.div>
  )
}
