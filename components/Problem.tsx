'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const problems = [
  {
    icon: '📦',
    title: 'Takeaway Containers',
    stat: '500+',
    statLabel: 'containers/day (pilot estimate)',
    description: 'High volume of single-use plastic containers from food courts',
  },
  {
    icon: '🥤',
    title: 'Disposable Cups',
    stat: '300+',
    statLabel: 'cups/day (pilot estimate)',
    description: 'Beverage cups and containers contributing to waste',
  },
  {
    icon: '🍴',
    title: 'Single-Use Cutlery',
    stat: '200+',
    statLabel: 'sets/day (pilot estimate)',
    description: 'Plastic cutlery often taken but not always needed',
  },
  {
    icon: '🗑️',
    title: 'Mis-Sorted Waste',
    stat: '40%',
    statLabel: 'contamination rate (estimate)',
    description: 'Recycling bins contaminated with wrong items',
  },
]

export default function Problem() {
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
      id="problem"
      ref={sectionRef}
      className="section-padding bg-gray-50"
    >
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            The Problem
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            SP faces sustainability challenges: low personal accountability, confusion about 
            what actions matter, and no immediate incentive for eco-friendly choices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-lg p-6 shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-4">{problem.icon}</div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">{problem.title}</h3>
              <div className="pt-4 border-t border-gray-200 mb-3">
                <div className="text-2xl font-bold text-primary-600">{problem.stat}</div>
                <div className="text-xs text-gray-500 uppercase tracking-wide">{problem.statLabel}</div>
              </div>
              <p className="text-sm text-gray-600">{problem.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-red-50 border border-red-200 rounded-lg p-6 md:p-8"
        >
          <div className="flex items-start space-x-4">
            <div className="text-4xl flex-shrink-0">⚠️</div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                Why It Matters for SP
              </h3>
              <p className="text-gray-700 mb-4">
                With thousands of students using food courts daily, SP generates significant 
                waste. Current efforts lack personal engagement—students don't see immediate 
                impact or rewards for sustainable choices. There's confusion about what actions 
                actually help, and no system to track or celebrate individual contributions to 
                campus sustainability.
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>No personal accountability for waste reduction</li>
                <li>Lack of clear guidance on sustainable actions</li>
                <li>No immediate incentive or recognition system</li>
                <li>Missed opportunity to build sustainability culture</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
