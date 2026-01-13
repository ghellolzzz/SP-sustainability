'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const impactMetrics = [
  {
    label: 'Plastic Items Avoided',
    value: '1,200+',
    period: 'weekly (pilot estimate)',
    description: 'Single-use containers, cups, and cutlery avoided',
    icon: '📉',
    color: 'from-blue-500 to-blue-600',
  },
  {
    label: 'Paper Saved',
    value: '3,500+',
    period: 'pages/month (pilot estimate)',
    description: 'Through paperless submissions and digital practices',
    icon: '📄',
    color: 'from-green-500 to-green-600',
  },
  {
    label: 'Recycling Accuracy',
    value: '+25%',
    period: 'improvement (estimate)',
    description: 'Better waste sorting through education and verification',
    icon: '♻️',
    color: 'from-purple-500 to-purple-600',
  },
  {
    label: 'Participation Rate',
    value: '60%+',
    period: 'by school (pilot target)',
    description: 'Active student engagement in sustainability actions',
    icon: '👥',
    color: 'from-orange-500 to-orange-600',
  },
]

const participationBySchool = [
  { school: 'SOC', rate: 75, students: 1200 },
  { school: 'SEEE', rate: 68, students: 1100 },
  { school: 'ABE', rate: 62, students: 950 },
  { school: 'SB', rate: 58, students: 800 },
  { school: 'SMC', rate: 55, students: 700 },
  { school: 'SIDM', rate: 52, students: 650 },
]

export default function Impact() {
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
      id="impact"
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
            Impact Tracker
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Measurable outcomes from GreenScore SP participation
          </p>
          <p className="text-sm text-gray-500 mt-2 italic">
            * Numbers shown are prototypes for demonstration purposes
          </p>
        </motion.div>

        {/* Impact Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {impactMetrics.map((metric, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`bg-gradient-to-br ${metric.color} rounded-2xl p-6 text-white shadow-xl`}
            >
              <div className="text-5xl mb-4">{metric.icon}</div>
              <div className="text-4xl md:text-5xl font-bold mb-2">{metric.value}</div>
              <div className="text-lg font-semibold mb-2">{metric.label}</div>
              <div className="text-white/90 text-sm mb-2">{metric.description}</div>
              <div className="text-white/70 text-xs italic">{metric.period}</div>
            </motion.div>
          ))}
        </div>

        {/* Participation Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white rounded-2xl p-8 md:p-12 border border-gray-200 mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Participation Rate by School
          </h3>
          <div className="space-y-4 max-w-3xl mx-auto">
            {participationBySchool.map((item, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold text-gray-900">{item.school}</span>
                  <span className="text-sm text-gray-600">{item.rate}% ({item.students} students)</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isVisible ? { width: `${item.rate}%` } : {}}
                    transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    className="bg-gradient-to-r from-primary-500 to-primary-600 h-4 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CO2 Impact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6 text-center">
            Environmental Impact
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-5xl mb-4">🌍</div>
              <div className="text-3xl font-bold mb-2">~150 kg</div>
              <div className="text-primary-100">CO₂ Saved/Month</div>
              <div className="text-primary-200 text-xs mt-2">(Pilot estimate)</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">♻️</div>
              <div className="text-3xl font-bold mb-2">85%+</div>
              <div className="text-primary-100">Recycling Rate</div>
              <div className="text-primary-200 text-xs mt-2">(Target with education)</div>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📊</div>
              <div className="text-3xl font-bold mb-2">5,000+</div>
              <div className="text-primary-100">Active Users</div>
              <div className="text-primary-200 text-xs mt-2">(Full rollout projection)</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
