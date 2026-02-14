// FILE: foldenew/src/components/Navbar.tsx
import { useState, useEffect, useRef } from 'react'
import { Search, Bell, ChevronDown, User } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'

export function Navbar({
  sidebarCollapsed,
  isMobile,
}: {
  sidebarCollapsed: boolean
  isMobile: boolean
}) {
  const [searchFocused, setSearchFocused] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)

  const sidebarOffset = isMobile ? 0 : (sidebarCollapsed ? 88 : 272)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    if (profileOpen) document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [profileOpen])

  return (
    <header
      className="fixed top-0 right-0 z-30 flex h-16 items-center gap-4 px-4 md:px-6
        backdrop-blur-xl bg-white/10 dark:bg-black/10 border-b border-white/20 dark:border-white/10"
      style={{ left: isMobile ? 0 : sidebarOffset }}
    >
      <div className="flex flex-1 items-center gap-4">
        {isMobile && (
          <span className="font-bold text-lg bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">
            SocietyHub
          </span>
        )}
        <div
          className={`flex-1 max-w-md flex items-center gap-2 rounded-3xl px-4 py-2
            transition-all duration-300
            ${searchFocused ? 'ring-2 ring-neon-cyan/50 bg-white/20 dark:bg-black/20' : 'bg-white/5 dark:bg-black/5'}`}
        >
          <Search className="h-4 w-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
          <input
            type="search"
            placeholder="Search societies, events..."
            className="flex-1 bg-transparent border-none outline-none text-sm
              placeholder:text-gray-500 dark:placeholder:text-gray-400"
            onFocus={() => setSearchFocused(true)}
            onBlur={() => setSearchFocused(false)}
          />
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative p-2 rounded-2xl hover:bg-white/10 dark:hover:bg-white/5 transition-colors">
          <Bell className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-neon-cyan animate-pulse" />
        </button>
        <ThemeToggle />
        <div className="relative" ref={profileRef}>
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-2 rounded-2xl
              hover:bg-white/10 dark:hover:bg-white/5 transition-colors"
          >
            <div className="h-8 w-8 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
              <User className="h-4 w-4 text-white" />
            </div>
            <ChevronDown className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          </button>
          {profileOpen && (
            <div
              className="absolute right-0 top-full mt-2 w-48 rounded-2xl
                backdrop-blur-xl bg-white/90 dark:bg-black/90 border border-white/20 dark:border-white/10
                shadow-glow-soft py-2"
            >
              <div className="px-4 py-2 border-b border-gray-200/50 dark:border-gray-700/50">
                <p className="font-medium text-sm">John Doe</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">john@college.edu</p>
              </div>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/10 dark:hover:bg-white/5">
                Profile
              </button>
              <button className="w-full px-4 py-2 text-left text-sm hover:bg-white/10 dark:hover:bg-white/5">
                Settings
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-red-500 hover:bg-red-500/10">
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
