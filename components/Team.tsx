'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const teamMembers = [
  { name: 'Team Member 1', role: 'Project Lead', initials: 'TM1' },
  { name: 'Team Member 2', role: 'Tech Lead', initials: 'TM2' },
  { name: 'Team Member 3', role: 'Design Lead', initials: 'TM3' },
  { name: 'Team Member 4', role: 'Operations', initials: 'TM4' },
]

const faqs = [
  {
    question: 'How do we prevent cheating?',
    answer: 'Multiple verification methods: QR codes at stalls, event check-ins, photo verification for recycling, and future LMS integration. Random audits and community reporting help maintain system integrity.',
  },
  {
    question: 'Do students need to download an app?',
    answer: 'No separate app required! GreenScore SP integrates with the existing NPAL app that SP students already use. Web access is also available for those who prefer it.',
  },
  {
    question: 'How are rewards funded?',
    answer: 'Rewards are funded through partnerships with Co-Op, canteen operators (who benefit from reduced waste costs), CCA organizers, and SP sustainability budget. Some rewards are cost-neutral (e.g., priority event access).',
  },
  {
    question: 'How is privacy protected?',
    answer: 'We store minimal data (student ID, points, action timestamps). All analytics are anonymized and aggregated. Students can view and manage their own data. We comply with SP data protection policies.',
  },
  {
    question: 'How do stalls participate?',
    answer: 'Participation is voluntary. Stalls receive training, QR codes, and signage. Benefits include reduced waste costs, positive brand association, and potential customer loyalty through the rewards system.',
  },
  {
    question: 'How do we scale campus-wide?',
    answer: 'Phased rollout: start with pilot (1 food court, 1 school), gather feedback, then expand to all food courts and schools. Integration with existing SP systems (NPAL, LMS) makes scaling efficient.',
  },
]

export default function Team() {
  const [isVisible, setIsVisible] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Placeholder - in real implementation, this would submit to a backend
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section
      id="team"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-width">
        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Team
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Passionate SP students dedicated to making sustainability a student identity
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4 shadow-lg">
                  {member.initials}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-sm text-gray-600">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pitch Day Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-primary-50 rounded-2xl p-8 md:p-12 border border-primary-200 mb-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Pitch Day Information
          </h3>
          <div className="max-w-2xl mx-auto text-center space-y-4 text-gray-700">
            <p>
              <strong>Event:</strong> SP Sustainability Hackathon: A New Leaf
            </p>
            <p>
              <strong>Date:</strong> [To be announced]
            </p>
            <p>
              <strong>Location:</strong> Singapore Polytechnic
            </p>
            <p className="pt-4">
              Interested in learning more or partnering with us? Contact us below!
            </p>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mb-12"
        >
          <h3 id="faq" className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 text-center">
            Frequently Asked Questions
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                >
                  <span className="font-semibold text-gray-900">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-gray-600 transition-transform ${
                      openFaq === index ? 'transform rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 py-4 text-gray-700 bg-white border-t border-gray-200"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-12 border-2 border-primary-200"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 text-center">
            Contact Us
          </h3>
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            <div>
              <label htmlFor="name" className="block text-gray-700 font-medium mb-2">
                Name
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Message
              </label>
              <textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-primary-600 text-white font-semibold py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}
