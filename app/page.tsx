'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Solution from '@/components/Solution'
import HowItWorks from '@/components/HowItWorks'
import Demo from '@/components/Demo'
import Rewards from '@/components/Rewards'
import Feasibility from '@/components/Feasibility'
import Impact from '@/components/Impact'
import Team from '@/components/Team'
import Footer from '@/components/Footer'

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen">
      <Navbar isScrolled={isScrolled} />
      <Hero />
      <Problem />
      <Solution />
      <HowItWorks />
      <Demo />
      <Rewards />
      <Feasibility />
      <Impact />
      <Team />
      <Footer />
    </main>
  )
}
