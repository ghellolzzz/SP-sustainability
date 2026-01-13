'use client'

import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { 
  mockStudents, 
  availableActions, 
  availableRewards, 
  mockLeaderboardBySchool,
  mockLeaderboardByCCA,
  mockLeaderboardByCohort,
  passportLevels,
  type Student,
  type Action,
  type Reward,
  type LeaderboardEntry,
} from '@/data/mockData'

type DemoView = 'login' | 'dashboard' | 'earn' | 'rewards' | 'leaderboard'

export default function Demo() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentView, setCurrentView] = useState<DemoView>('login')
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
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

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [showToast])

  // Handle hash navigation (e.g., #leaderboard)
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#leaderboard') {
        // If not logged in, use first student as demo
        if (!currentStudent && mockStudents.length > 0) {
          setCurrentStudent(mockStudents[0])
        }
        setCurrentView('leaderboard')
        // Scroll to demo section
        setTimeout(() => {
          document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [currentStudent])

  const handleLogin = (student: Student) => {
    setCurrentStudent(student)
    setCurrentView('dashboard')
  }

  const handleEarnPoints = (action: Action) => {
    if (!currentStudent) return
    
    const updatedStudent = {
      ...currentStudent,
      points: currentStudent.points + action.points,
      greenScore: currentStudent.greenScore + action.points,
      actionsCompleted: [...currentStudent.actionsCompleted, { ...action, completedAt: new Date() }],
      impact: {
        ...currentStudent.impact,
        cupsAvoided: action.name.includes('Bottle') ? currentStudent.impact.cupsAvoided + 1 : currentStudent.impact.cupsAvoided,
        paperSaved: action.name.includes('Paperless') ? currentStudent.impact.paperSaved + 1 : currentStudent.impact.paperSaved,
        co2Saved: currentStudent.impact.co2Saved + (action.points * 0.01),
      },
    }

    // Update passport level
    const newLevel = updatedStudent.points >= 2000 ? 'Platinum' 
      : updatedStudent.points >= 1000 ? 'Gold'
      : updatedStudent.points >= 500 ? 'Silver'
      : 'Bronze'
    
    updatedStudent.passportLevel = newLevel as any
    setCurrentStudent(updatedStudent)
    setToastMessage(`+${action.points} GreenPoints earned!`)
    setShowToast(true)
  }

  const handleRedeemReward = (reward: Reward) => {
    if (!currentStudent) return
    
    if (currentStudent.points >= reward.pointsRequired) {
      const updatedStudent = {
        ...currentStudent,
        points: currentStudent.points - reward.pointsRequired,
      }
      setCurrentStudent(updatedStudent)
      setToastMessage(`Reward redeemed: ${reward.name}!`)
      setShowToast(true)
    } else {
      setToastMessage(`Insufficient points. Need ${reward.pointsRequired - currentStudent.points} more.`)
      setShowToast(true)
    }
  }

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="section-padding bg-white"
    >
      <div className="container-width">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Interactive Demo
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Experience GreenScore SP: log in, earn points, redeem rewards, and view leaderboards
          </p>
          <p className="text-sm text-gray-500 mt-2 italic">
            (All data is mocked for demonstration purposes)
          </p>
        </motion.div>

        {/* Toast Notification */}
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-primary-600 text-white px-6 py-3 rounded-lg shadow-lg"
          >
            {toastMessage}
          </motion.div>
        )}

        {/* Demo Container */}
        <div className="bg-gray-50 rounded-2xl p-4 md:p-8 border-2 border-primary-200 min-h-[600px]">
          {currentView === 'login' && (
            <LoginView onLogin={handleLogin} />
          )}
          
          {currentView === 'dashboard' && currentStudent && (
            <DashboardView 
              student={currentStudent} 
              onNavigate={setCurrentView}
            />
          )}
          
          {currentView === 'earn' && currentStudent && (
            <EarnPointsView 
              student={currentStudent}
              onEarnPoints={handleEarnPoints}
              onNavigate={setCurrentView}
            />
          )}
          
          {currentView === 'rewards' && currentStudent && (
            <RewardsView 
              student={currentStudent}
              onRedeem={handleRedeemReward}
              onNavigate={setCurrentView}
            />
          )}
          
          {currentView === 'leaderboard' && (
            <LeaderboardView 
              onNavigate={setCurrentView}
              student={currentStudent}
            />
          )}
        </div>
      </div>
    </section>
  )
}

// Login View Component
function LoginView({ onLogin }: { onLogin: (student: Student) => void }) {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl p-8 shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Login to GreenScore SP</h3>
        <p className="text-gray-600 text-center mb-6">Choose a sample student profile to continue</p>
        <div className="space-y-3">
          {mockStudents.map((student) => (
            <button
              key={student.id}
              onClick={() => onLogin(student)}
              className="w-full bg-primary-50 hover:bg-primary-100 border-2 border-primary-200 rounded-lg p-4 text-left transition-colors"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-gray-900">{student.name}</div>
                  <div className="text-sm text-gray-600">{student.studentId} • {student.school}</div>
                </div>
                <div className="text-primary-600 font-bold">{student.passportLevel}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Dashboard View Component
function DashboardView({ student, onNavigate }: { student: Student; onNavigate: (view: DemoView) => void }) {
  const levelInfo = passportLevels[student.passportLevel]
  const progress = student.points >= 2000 ? 100 
    : ((student.points - levelInfo.min) / (levelInfo.max - levelInfo.min)) * 100

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-gray-900">Welcome, {student.name}!</h3>
          <p className="text-gray-600">{student.studentId} • {student.school}</p>
        </div>
        <button
          onClick={() => onNavigate('login')}
          className="text-gray-600 hover:text-gray-900 text-sm"
        >
          Logout
        </button>
      </div>

      {/* Navigation Tabs */}
      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {(['dashboard', 'earn', 'rewards', 'leaderboard'] as DemoView[]).map((view) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
              'dashboard' === view
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </button>
        ))}
      </div>

      {/* Passport Level Card */}
      <div className={`bg-gradient-to-br ${levelInfo.color} rounded-xl p-6 text-white mb-6 shadow-lg`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-sm text-white/80 mb-1">Green Passport Level</div>
            <div className="text-3xl font-bold">{student.passportLevel}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-white/80 mb-1">GreenScore</div>
            <div className="text-3xl font-bold">{student.greenScore.toLocaleString()}</div>
          </div>
        </div>
        <div className="mb-2">
          <div className="flex justify-between text-sm mb-1">
            <span>Progress to next level</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div 
              className="bg-white rounded-full h-2 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        <div className="text-sm text-white/90">
          {student.points} / {levelInfo.max === Infinity ? '∞' : levelInfo.max} points
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Points Balance</div>
          <div className="text-2xl font-bold text-primary-600">{student.points}</div>
        </div>
        <div className="bg-white rounded-lg p-4 border border-gray-200">
          <div className="text-sm text-gray-600 mb-1">Weekly Streak</div>
          <div className="text-2xl font-bold text-primary-600">{student.weeklyStreak} days</div>
        </div>
      </div>

      {/* Impact Summary */}
      <div className="bg-white rounded-lg p-6 border border-gray-200 mb-6">
        <h4 className="font-semibold text-gray-900 mb-4">Your Impact</h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary-600">{student.impact.cupsAvoided}</div>
            <div className="text-xs text-gray-600">Cups Avoided</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-600">{student.impact.paperSaved}</div>
            <div className="text-xs text-gray-600">Pages Saved</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary-600">{student.impact.co2Saved.toFixed(1)}</div>
            <div className="text-xs text-gray-600">kg CO₂ Saved</div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-4 italic text-center">
          * Impact estimates are prototypes for demonstration
        </p>
      </div>

      {/* Recent Actions */}
      <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h4 className="font-semibold text-gray-900 mb-4">Recent Actions</h4>
        {student.actionsCompleted.length > 0 ? (
          <div className="space-y-2">
            {student.actionsCompleted.slice(-5).reverse().map((action, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{action.icon}</span>
                  <span className="text-sm text-gray-700">{action.name}</span>
                </div>
                <span className="text-sm font-semibold text-primary-600">+{action.points} pts</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">
            No actions completed yet. Start earning points!
          </p>
        )}
      </div>
    </div>
  )
}

// Earn Points View Component
function EarnPointsView({ 
  student, 
  onEarnPoints, 
  onNavigate 
}: { 
  student: Student; 
  onEarnPoints: (action: Action) => void;
  onNavigate: (view: DemoView) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Earn GreenPoints</h3>
        <div className="text-primary-600 font-bold">Balance: {student.points} pts</div>
      </div>

      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {(['dashboard', 'earn', 'rewards', 'leaderboard'] as DemoView[]).map((view) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
              'earn' === view
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableActions.map((action) => (
          <button
            key={action.id}
            onClick={() => onEarnPoints(action)}
            className="bg-white rounded-lg p-6 border-2 border-primary-200 hover:border-primary-400 hover:shadow-lg transition-all text-left"
          >
            <div className="text-4xl mb-3">{action.icon}</div>
            <h4 className="font-semibold text-gray-900 mb-2">{action.name}</h4>
            <p className="text-sm text-gray-600 mb-3">{action.description}</p>
            <div className="text-primary-600 font-bold">+{action.points} GreenPoints</div>
          </button>
        ))}
      </div>
    </div>
  )
}

// Rewards View Component
function RewardsView({ 
  student, 
  onRedeem, 
  onNavigate 
}: { 
  student: Student; 
  onRedeem: (reward: Reward) => void;
  onNavigate: (view: DemoView) => void;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Rewards Marketplace</h3>
        <div className="text-primary-600 font-bold">Balance: {student.points} pts</div>
      </div>

      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {(['dashboard', 'earn', 'rewards', 'leaderboard'] as DemoView[]).map((view) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
              'rewards' === view
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableRewards.map((reward) => {
          const canAfford = student.points >= reward.pointsRequired
          return (
            <div
              key={reward.id}
              className={`bg-white rounded-lg p-6 border-2 ${
                canAfford ? 'border-primary-200 hover:border-primary-400' : 'border-gray-200 opacity-60'
              } transition-all`}
            >
              <div className="text-4xl mb-3">{reward.icon}</div>
              <h4 className="font-semibold text-gray-900 mb-2">{reward.name}</h4>
              <p className="text-sm text-gray-600 mb-4">{reward.description}</p>
              <div className="flex items-center justify-between">
                <div className="text-primary-600 font-bold">{reward.pointsRequired} pts</div>
                <button
                  onClick={() => onRedeem(reward)}
                  disabled={!canAfford}
                  className={`px-4 py-2 rounded-lg font-medium text-sm ${
                    canAfford
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                  } transition-colors`}
                >
                  Redeem
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// Leaderboard View Component
function LeaderboardView({ 
  onNavigate, 
  student 
}: { 
  onNavigate: (view: DemoView) => void;
  student: Student | null;
}) {
  const [activeTab, setActiveTab] = useState<'school' | 'cca' | 'cohort'>('school')

  const getLeaderboard = () => {
    if (activeTab === 'school') return mockLeaderboardBySchool
    if (activeTab === 'cca') return mockLeaderboardByCCA
    return mockLeaderboardByCohort
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-gray-900">Leaderboard</h3>
        {student && (
          <button
            onClick={() => onNavigate('login')}
            className="text-gray-600 hover:text-gray-900 text-sm"
          >
            {student.name} • Logout
          </button>
        )}
      </div>

      <div className="flex space-x-2 mb-6 overflow-x-auto">
        {(['dashboard', 'earn', 'rewards', 'leaderboard'] as DemoView[]).map((view) => (
          <button
            key={view}
            onClick={() => onNavigate(view)}
            className={`px-4 py-2 rounded-lg font-medium text-sm whitespace-nowrap ${
              'leaderboard' === view
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100'
            }`}
          >
            {view.charAt(0).toUpperCase() + view.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab Selector */}
      <div className="flex space-x-2 mb-6">
        {(['school', 'cca', 'cohort'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-lg font-medium text-sm ${
              activeTab === tab
                ? 'bg-primary-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
            } transition-colors capitalize`}
          >
            By {tab === 'school' ? 'School' : tab === 'cca' ? 'CCA' : 'Cohort'}
          </button>
        ))}
      </div>

      {/* Leaderboard Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {getLeaderboard().map((entry) => (
            <div key={entry.rank} className="flex items-center justify-between p-4 hover:bg-gray-50">
              <div className="flex items-center space-x-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  entry.rank === 1 ? 'bg-yellow-500 text-white' :
                  entry.rank === 2 ? 'bg-gray-400 text-white' :
                  entry.rank === 3 ? 'bg-amber-600 text-white' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {entry.rank}
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{entry.name}</div>
                  <div className="text-sm text-gray-600">{entry.school}</div>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-bold text-primary-600">{entry.points.toLocaleString()}</div>
                  <div className="text-xs text-gray-500">points</div>
                </div>
                <div className={`text-lg ${
                  entry.trend === 'up' ? 'text-green-600' :
                  entry.trend === 'down' ? 'text-red-600' :
                  'text-gray-400'
                }`}>
                  {entry.trend === 'up' ? '↑' : entry.trend === 'down' ? '↓' : '→'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
