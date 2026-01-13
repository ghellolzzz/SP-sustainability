'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const passportLevels = [
  { level: 'Bronze', min: 0, max: 499, icon: '🥉', color: 'from-amber-600 to-amber-700' },
  { level: 'Silver', min: 500, max: 999, icon: '🥈', color: 'from-gray-400 to-gray-500' },
  { level: 'Gold', min: 1000, max: 1999, icon: '🥇', color: 'from-yellow-500 to-yellow-600' },
  { level: 'Platinum', min: 2000, max: Infinity, icon: '💎', color: 'from-purple-600 to-purple-700' },
]

export default function Solution() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="solution"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Solution: GreenScore SP
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A digital sustainability passport that gamifies eco-friendly actions, 
            tracks impact, and rewards students with real SP perks.
          </p>
        </motion.div>

        {/* System Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            How GreenScore Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-3xl mb-3">🌱</div>
              <h4 className="font-semibold mb-3 text-lg">Earn GreenPoints</h4>
              <p className="text-white/90 text-sm">
                Students earn points for sustainable actions: no cutlery, own bottle, 
                correct recycling, paperless submissions, attending green events.
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-3xl mb-3">📊</div>
              <h4 className="font-semibold mb-3 text-lg">Build Your GreenScore</h4>
              <p className="text-white/90 text-sm">
                Points accumulate into your GreenScore, visible on your digital passport 
                and tracked across the semester.
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-3xl mb-3">🎖️</div>
              <h4 className="font-semibold mb-3 text-lg">Level Up Your Passport</h4>
              <p className="text-white/90 text-sm">
                Progress through levels: Bronze → Silver → Gold → Platinum. 
                Each level unlocks new rewards and recognition.
              </p>
            </div>
            <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
              <div className="text-3xl mb-3">🎁</div>
              <h4 className="font-semibold mb-3 text-lg">Redeem SP Rewards</h4>
              <p className="text-white/90 text-sm">
                Use points for food discounts, Co-Op vouchers, CCA perks, event passes, 
                and more exclusive SP benefits.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Passport Levels */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Green Passport Levels
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {passportLevels.map((level, index) => (
              <motion.div
                key={level.level}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + index * 0.1 }}
                className={`bg-gradient-to-br ${level.color} rounded-xl p-6 text-white shadow-lg`}
              >
                <div className="text-5xl mb-4 text-center">{level.icon}</div>
                <h4 className="text-xl font-bold mb-2 text-center">{level.level}</h4>
                <p className="text-white/90 text-sm text-center">
                  {level.min === 0 ? '0' : level.min.toLocaleString()} - {level.max === Infinity ? '∞' : level.max.toLocaleString()} points
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-primary-50 rounded-2xl p-8 md:p-12 border border-primary-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            The GreenScore Flow
          </h3>
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                🌱
              </div>
              <p className="font-semibold text-gray-900">Action</p>
            </div>
            <div className="text-primary-600 text-2xl">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                ⭐
              </div>
              <p className="font-semibold text-gray-900">Points</p>
            </div>
            <div className="text-primary-600 text-2xl">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                🎖️
              </div>
              <p className="font-semibold text-gray-900">Level</p>
            </div>
            <div className="text-primary-600 text-2xl">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                🎁
              </div>
              <p className="font-semibold text-gray-900">Rewards</p>
            </div>
            <div className="text-primary-600 text-2xl">→</div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-2">
                🌍
              </div>
              <p className="font-semibold text-gray-900">Culture</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
