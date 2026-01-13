'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const steps = [
  {
    step: 1,
    title: 'Student Logs In',
    description: 'Access GreenScore SP via NPAL app or student ID',
    icon: '📱',
    example: 'Mock SP student ID authentication',
  },
  {
    step: 2,
    title: 'Perform Green Action',
    description: 'Make a sustainable choice on campus',
    icon: '🌱',
    example: 'No cutlery at Food Court, bring own bottle, recycle correctly',
  },
  {
    step: 3,
    title: 'Verify via QR/Proof',
    description: 'Scan QR code or submit simple proof',
    icon: '📷',
    example: 'QR scan at stall, photo of recycling, event check-in',
  },
  {
    step: 4,
    title: 'Points Added Instantly',
    description: 'GreenPoints credited to your account immediately',
    icon: '⭐',
    example: '+10 to +30 points per action',
  },
  {
    step: 5,
    title: 'Passport Level Updates',
    description: 'Your Green Passport level progresses automatically',
    icon: '🎖️',
    example: 'Bronze → Silver → Gold → Platinum',
  },
  {
    step: 6,
    title: 'Redeem & Compete',
    description: 'Use points for rewards and climb leaderboards',
    icon: '🏆',
    example: 'Redeem discounts, view school rankings',
  },
]

const actionExamples = [
  { action: 'No Cutlery', location: 'Food Court', points: 10 },
  { action: 'Bring Bottle', location: 'Water Cooler', points: 15 },
  { action: 'Correct Recycling', location: 'Bin Stations', points: 20 },
  { action: 'Paperless Submission', location: 'LMS/Tutorials', points: 25 },
  { action: 'Join Greenhouse Event', location: 'Campus Events', points: 30 },
]

export default function HowItWorks() {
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
      id="how-it-works"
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
            How It Works
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Simple steps to build your GreenScore and make sustainability part of your SP identity
          </p>
        </motion.div>

        {/* Steps Timeline - Desktop Horizontal / Mobile Vertical */}
        <div className="hidden md:block mb-16">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute top-20 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-primary-200"></div>
            
            <div className="grid grid-cols-6 gap-4 relative z-10">
              {steps.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="w-40 h-40 bg-white rounded-full border-4 border-primary-500 mx-auto mb-4 flex flex-col items-center justify-center shadow-lg">
                    <div className="text-4xl mb-2">{item.icon}</div>
                    <div className="w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                  <p className="text-xs text-primary-600 italic">{item.example}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="md:hidden mb-16">
          <div className="relative pl-8">
            {/* Vertical Line */}
            <div className="absolute left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-200 via-primary-400 to-primary-200"></div>
            
            {steps.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isVisible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative mb-8 last:mb-0"
              >
                <div className="absolute left-0 w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center font-bold text-white text-sm -translate-x-4 border-4 border-white">
                  {item.step}
                </div>
                <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200 ml-4">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                      <p className="text-xs text-primary-600 italic">{item.example}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SP-Specific Examples */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="bg-white rounded-2xl p-8 md:p-12 border border-primary-200"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            SP-Specific Green Actions
          </h3>
          <p className="text-center text-gray-600 mb-8">
            Examples of actions that earn GreenPoints at SP
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {actionExamples.map((example, index) => (
              <div
                key={index}
                className="bg-primary-50 rounded-lg p-6 border border-primary-200 text-center"
              >
                <div className="text-3xl mb-3">{example.action.includes('Cutlery') ? '🍴' : example.action.includes('Bottle') ? '💧' : example.action.includes('Recycling') ? '♻️' : example.action.includes('Paperless') ? '📄' : '🌱'}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{example.action}</h4>
                <p className="text-sm text-gray-600 mb-2">{example.location}</p>
                <div className="text-primary-600 font-bold">+{example.points} pts</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
