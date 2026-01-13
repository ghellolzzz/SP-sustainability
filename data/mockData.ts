// Mock data for GreenScore SP Demo

export interface Student {
  id: string
  name: string
  studentId: string
  school: string
  cca?: string
  cohort?: string
  greenScore: number
  passportLevel: 'Bronze' | 'Silver' | 'Gold' | 'Platinum'
  points: number
  weeklyStreak: number
  actionsCompleted: Action[]
  impact: {
    cupsAvoided: number
    paperSaved: number
    co2Saved: number // in kg
  }
}

export interface Action {
  id: string
  name: string
  description: string
  points: number
  icon: string
  category: 'food' | 'recycling' | 'paperless' | 'events' | 'other'
  completedAt?: Date
}

export interface Reward {
  id: string
  name: string
  description: string
  pointsRequired: number
  category: 'food' | 'voucher' | 'cca' | 'event'
  icon: string
  available: boolean
}

export interface LeaderboardEntry {
  rank: number
  name: string
  school: string
  points: number
  trend: 'up' | 'down' | 'same'
}

export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alex Tan',
    studentId: 'S1234567A',
    school: 'SOC',
    cca: 'Green Club',
    cohort: '2024',
    greenScore: 1250,
    passportLevel: 'Gold',
    points: 1250,
    weeklyStreak: 5,
    actionsCompleted: [],
    impact: {
      cupsAvoided: 45,
      paperSaved: 120,
      co2Saved: 8.5,
    },
  },
  {
    id: '2',
    name: 'Sarah Lim',
    studentId: 'S2345678B',
    school: 'ABE',
    cca: 'Environmental Society',
    cohort: '2023',
    greenScore: 850,
    passportLevel: 'Silver',
    points: 850,
    weeklyStreak: 3,
    actionsCompleted: [],
    impact: {
      cupsAvoided: 32,
      paperSaved: 85,
      co2Saved: 5.2,
    },
  },
  {
    id: '3',
    name: 'James Wong',
    studentId: 'S3456789C',
    school: 'SEEE',
    cohort: '2024',
    greenScore: 2100,
    passportLevel: 'Platinum',
    points: 2100,
    weeklyStreak: 7,
    actionsCompleted: [],
    impact: {
      cupsAvoided: 78,
      paperSaved: 200,
      co2Saved: 15.3,
    },
  },
]

export const availableActions: Action[] = [
  {
    id: 'no-cutlery',
    name: 'No Cutlery',
    description: 'Decline single-use cutlery at food court',
    points: 10,
    icon: '🍴',
    category: 'food',
  },
  {
    id: 'own-bottle',
    name: 'Bring Own Bottle',
    description: 'Use refillable bottle at water cooler',
    points: 15,
    icon: '💧',
    category: 'food',
  },
  {
    id: 'correct-recycling',
    name: 'Correct Recycling',
    description: 'Sort waste correctly at recycling bin',
    points: 20,
    icon: '♻️',
    category: 'recycling',
  },
  {
    id: 'paperless-submission',
    name: 'Paperless Submission',
    description: 'Submit assignment digitally (no printing)',
    points: 25,
    icon: '📄',
    category: 'paperless',
  },
  {
    id: 'attend-event',
    name: 'Attend Green Event',
    description: 'Participate in Greenhouse sustainability event',
    points: 30,
    icon: '🌱',
    category: 'events',
  },
]

export const availableRewards: Reward[] = [
  {
    id: 'food-discount-10',
    name: '10% Food Discount',
    description: '10% off at participating food court stalls',
    pointsRequired: 50,
    category: 'food',
    icon: '🍕',
    available: true,
  },
  {
    id: 'food-discount-20',
    name: '20% Food Discount',
    description: '20% off at participating food court stalls',
    pointsRequired: 100,
    category: 'food',
    icon: '🍔',
    available: true,
  },
  {
    id: 'coop-voucher',
    name: '$5 Co-Op Voucher',
    description: 'Redeemable at SP Co-Op store',
    pointsRequired: 200,
    category: 'voucher',
    icon: '🛒',
    available: true,
  },
  {
    id: 'cca-priority',
    name: 'CCA Priority Access',
    description: 'Priority registration for CCA events',
    pointsRequired: 150,
    category: 'cca',
    icon: '🎭',
    available: true,
  },
  {
    id: 'event-perk',
    name: 'Event Perk Pass',
    description: 'Free entry to SP sustainability events',
    pointsRequired: 75,
    category: 'event',
    icon: '🎟️',
    available: true,
  },
  {
    id: 'free-beverage',
    name: 'Free Beverage',
    description: 'Complimentary drink from partner stall',
    pointsRequired: 40,
    category: 'food',
    icon: '☕',
    available: true,
  },
]

export const mockLeaderboardBySchool: LeaderboardEntry[] = [
  { rank: 1, name: 'SOC', school: 'SOC', points: 12500, trend: 'up' },
  { rank: 2, name: 'SEEE', school: 'SEEE', points: 11200, trend: 'up' },
  { rank: 3, name: 'ABE', school: 'ABE', points: 9800, trend: 'same' },
  { rank: 4, name: 'SB', school: 'SB', points: 9200, trend: 'down' },
  { rank: 5, name: 'SMC', school: 'SMC', points: 8500, trend: 'up' },
  { rank: 6, name: 'SIDM', school: 'SIDM', points: 7800, trend: 'same' },
  { rank: 7, name: 'SOE', school: 'SOE', points: 7200, trend: 'up' },
  { rank: 8, name: 'CLS', school: 'CLS', points: 6800, trend: 'down' },
]

export const mockLeaderboardByCCA: LeaderboardEntry[] = [
  { rank: 1, name: 'Green Club', school: 'Various', points: 8500, trend: 'up' },
  { rank: 2, name: 'Environmental Society', school: 'Various', points: 7200, trend: 'up' },
  { rank: 3, name: 'Eco Warriors', school: 'Various', points: 6500, trend: 'same' },
  { rank: 4, name: 'Sustainability Hub', school: 'Various', points: 5800, trend: 'down' },
]

export const mockLeaderboardByCohort: LeaderboardEntry[] = [
  { rank: 1, name: '2024 Cohort', school: 'All', points: 45000, trend: 'up' },
  { rank: 2, name: '2023 Cohort', school: 'All', points: 38000, trend: 'same' },
  { rank: 3, name: '2022 Cohort', school: 'All', points: 32000, trend: 'down' },
]

export const passportLevels = {
  Bronze: { min: 0, max: 499, color: 'from-amber-600 to-amber-700' },
  Silver: { min: 500, max: 999, color: 'from-gray-400 to-gray-500' },
  Gold: { min: 1000, max: 1999, color: 'from-yellow-500 to-yellow-600' },
  Platinum: { min: 2000, max: Infinity, color: 'from-purple-600 to-purple-700' },
}
