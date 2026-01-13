'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

export default function Rewards() {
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
      id="rewards"
      ref={sectionRef}
      className="section-padding bg-gradient-to-br from-primary-50 to-white"
    >
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Rewards & Motivation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Why GreenScore SP works: instant feedback, gamification, social proof, and status recognition
          </p>
        </motion.div>

        {/* Why It Works */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: '⚡',
              title: 'Instant Feedback',
              description: 'Points added immediately after action verification',
            },
            {
              icon: '🎮',
              title: 'Gamification',
              description: 'Levels, streaks, and achievements make it engaging',
            },
            {
              icon: '👥',
              title: 'Social Proof',
              description: 'Leaderboards and school rankings create friendly competition',
            },
            {
              icon: '🏆',
              title: 'Status Recognition',
              description: 'Passport levels showcase your commitment to sustainability',
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{item.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Inter-School Challenge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4 text-center">
            Inter-School Challenge
          </h3>
          <p className="text-center text-primary-100 mb-8 max-w-2xl mx-auto">
            Compete with other SP schools to see which faculty leads in sustainability! 
            Track collective GreenScores and win special recognition, exclusive events, 
            and bragging rights for your school.
          </p>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4 max-w-5xl mx-auto">
            {['SOC', 'SEEE', 'ABE', 'SB', 'SMC', 'SIDM', 'SOE', 'CLS'].map((school, index) => (
              <div
                key={school}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-4 text-center border border-white/20"
              >
                <div className="text-xl font-bold mb-1">{school}</div>
                <div className="text-primary-200 text-xs">--- pts</div>
              </div>
            ))}
          </div>
          <p className="text-center text-primary-200 text-sm mt-6 italic">
            * Leaderboard feature available in full rollout
          </p>
        </motion.div>

        {/* Reward Examples */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Sample Rewards Available
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: '🍕', name: 'Food Discounts', points: '50-100 pts', desc: '10-20% off at participating stalls' },
              { icon: '🛒', name: 'Co-Op Vouchers', points: '200 pts', desc: 'Redeemable at SP Co-Op store' },
              { icon: '🎭', name: 'CCA Perks', points: '150 pts', desc: 'Priority access to events' },
              { icon: '☕', name: 'Free Beverages', points: '75 pts', desc: 'Complimentary drinks' },
              { icon: '🎟️', name: 'Event Perks', points: '75 pts', desc: 'Free entry to SP events' },
              { icon: '🎁', name: 'Exclusive Merch', points: '300 pts', desc: 'SP sustainability merchandise' },
            ].map((reward, index) => (
              <div
                key={index}
                className="bg-primary-50 rounded-lg p-6 border border-primary-200"
              >
                <div className="text-4xl mb-3">{reward.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{reward.name}</h4>
                <p className="text-sm text-gray-600 mb-3">{reward.desc}</p>
                <div className="text-primary-600 font-bold">{reward.points}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
