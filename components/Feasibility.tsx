'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const rolloutPhases = [
  { 
    phase: 'Pilot Phase', 
    duration: '3-6 months', 
    description: 'Launch in one food court + one school (e.g., SOC). Test verification mechanisms, gather student feedback, refine point system.',
    activities: ['QR codes at 5-10 stalls', 'Basic app/web interface', '50-100 student participants', 'Weekly feedback sessions'],
  },
  { 
    phase: 'Expansion Phase', 
    duration: '6-12 months', 
    description: 'Scale to all major food courts, add more verification points (water coolers, recycling bins), expand to all schools.',
    activities: ['All food courts covered', 'Campus-wide challenges', '1000+ active users', 'Integration with NPAL app'],
  },
  { 
    phase: 'Full Rollout', 
    duration: 'Ongoing', 
    description: 'Campus-wide coverage, continuous improvement, advanced features (LMS integration, event partnerships).',
    activities: ['All SP students eligible', 'Advanced analytics dashboard', 'Partnership with Greenhouse', 'Annual sustainability reports'],
  },
]

const verificationMethods = [
  {
    method: 'QR Codes',
    location: 'Food Court Stalls',
    description: 'Scan QR code when declining cutlery or using own container',
    icon: '📱',
  },
  {
    method: 'Event Check-in',
    location: 'Greenhouse Events',
    description: 'Check in via QR code or event code at sustainability events',
    icon: '🎟️',
  },
  {
    method: 'Photo Verification',
    location: 'Recycling Bins',
    description: 'Submit photo of correctly sorted recycling (future: AI verification)',
    icon: '📷',
  },
  {
    method: 'LMS Integration',
    location: 'Digital Submissions',
    description: 'Automatic verification for paperless assignment submissions (future)',
    icon: '💻',
  },
]

export default function Feasibility() {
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
      id="feasibility"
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
            Feasibility & Implementation
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A clear, phased rollout plan designed for SP's infrastructure and student needs
          </p>
        </motion.div>

        {/* Rollout Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            SP Implementation Plan
          </h3>
          
          <div className="space-y-6 max-w-4xl mx-auto">
            {rolloutPhases.map((item, index) => (
              <div key={index} className="relative">
                {index < rolloutPhases.length - 1 && (
                  <div className="absolute left-6 top-20 bottom-0 w-1 bg-primary-300"></div>
                )}
                <div className="flex items-start space-x-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white font-bold relative z-10">
                    {index + 1}
                  </div>
                  <div className="flex-1 bg-primary-50 rounded-lg p-6 border border-primary-200">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                      <h4 className="text-xl font-semibold text-gray-900">{item.phase}</h4>
                      <span className="text-sm font-medium text-primary-700 bg-primary-100 px-3 py-1 rounded-full mt-2 sm:mt-0">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4">{item.description}</p>
                    <ul className="space-y-2">
                      {item.activities.map((activity, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm text-gray-700">
                          <span className="text-primary-600 mt-1">✓</span>
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Verification Mechanisms */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-200 mb-12"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Verification Mechanisms
          </h3>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Multiple verification methods ensure action authenticity while keeping the process simple
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {verificationMethods.map((method, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 border border-gray-200"
              >
                <div className="text-4xl mb-4">{method.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-2">{method.method}</h4>
                <p className="text-sm text-gray-600 mb-2">{method.location}</p>
                <p className="text-xs text-gray-500">{method.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Operations & Privacy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="bg-white rounded-2xl p-8 border-2 border-primary-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Operations
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Admin Dashboard:</strong> Track participation, manage rewards, view analytics</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Stall Participation:</strong> Voluntary opt-in with training and support</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Reward Management:</strong> Partner with Co-Op, canteen operators, CCA organizers</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Maintenance:</strong> Minimal - primarily digital platform updates</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="bg-white rounded-2xl p-8 border-2 border-primary-200"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Data Privacy
            </h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Minimal Data:</strong> Only student ID, points, and action timestamps stored</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Anonymized Analytics:</strong> Aggregate data for impact reporting only</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Student Control:</strong> Students can view and manage their own data</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-primary-600 mt-1">✓</span>
                <span><strong>Compliance:</strong> Follows SP data protection policies</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Key Partnerships */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-12 bg-primary-50 rounded-2xl p-8 md:p-12 border border-primary-200"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Key Partnerships & Support
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Students' Union", desc: 'Student engagement and promotion', icon: '👥' },
              { name: 'Greenhouse / Sustainability', desc: 'Environmental alignment and support', icon: '🌱' },
              { name: 'Canteen Operators', desc: 'Vendor participation and QR code placement', icon: '🏪' },
            ].map((partner, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                  {partner.icon}
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{partner.name}</h4>
                <p className="text-sm text-gray-600">{partner.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
