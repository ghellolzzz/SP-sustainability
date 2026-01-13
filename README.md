# GreenScore SP – The Sustainability Passport for Every Student

A modern, mobile-first website prototype for a Singapore Polytechnic hackathon solution that makes sustainability a student identity.

## Overview

GreenScore SP is a digital sustainability passport that rewards eco-friendly actions on campus with points, levels, and real SP perks. This website presents a comprehensive proposal with an interactive demo that allows students to experience the system.

## Features

- 🎨 Modern, mobile-first responsive design
- 📱 Fully responsive across all devices
- 🎯 Smooth scrolling navigation with sticky navbar
- ✨ Scroll animations and transitions
- 🎮 Interactive Demo with login, dashboard, earn points, rewards, and leaderboard
- 📊 Impact tracker with visualizations
- 🎭 Component-based architecture
- ♿ Accessibility-friendly (good contrast, keyboard navigation)
- 📊 Interactive elements (FAQ accordion, points calculator, leaderboards)
- 🎨 Green/eco-friendly design theme

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Deployment:** Vercel/Netlify/GitHub Pages ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone or download this repository
2. Navigate to the project directory:
   ```bash
   cd sp-reuse-reward
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
sp-reuse-reward/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── components/
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Hero section
│   ├── Problem.tsx         # Problem section
│   ├── Solution.tsx       # Solution section
│   ├── HowItWorks.tsx      # How It Works section
│   ├── Demo.tsx            # Interactive Demo (MVP)
│   ├── Rewards.tsx         # Rewards & Motivation section
│   ├── Feasibility.tsx    # Feasibility section
│   ├── Impact.tsx          # Impact Tracker section
│   ├── Team.tsx            # Team & FAQ section
│   └── Footer.tsx          # Footer
├── data/
│   └── mockData.ts         # Mock data for demo
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── README.md
```

## Sections

1. **Home/Hero** - Main headline: "Make sustainability a student identity"
2. **Problem** - SP context waste statistics and challenges
3. **Solution** - GreenScore SP and Green Passport system overview
4. **How It Works** - 6-step user journey with SP-specific examples
5. **Demo** - Interactive MVP with login, dashboard, earn points, rewards marketplace, and leaderboard
6. **Rewards** - Points system, motivation, and inter-school challenges
7. **Feasibility** - SP implementation plan with phased rollout
8. **Impact** - Impact tracker with mock data visualizations
9. **Team** - Team members, pitch day info, contact form, FAQ
10. **Footer** - Quick links and contact information

## Interactive Demo Features

The Demo section includes:

- **Login Screen:** Choose from sample student profiles
- **Dashboard:** View GreenScore, Passport level, weekly streak, actions completed, and impact summary
- **Earn Points:** Click action buttons to earn GreenPoints (No Cutlery, Own Bottle, Correct Recycling, Paperless Submission, Attend Event)
- **Rewards Marketplace:** Redeem points for SP perks (food discounts, Co-Op vouchers, CCA perks, etc.)
- **Leaderboard:** View rankings by School, CCA, or Cohort with trend indicators

All demo data is mocked for demonstration purposes.

## Customization

### Colors

Edit `tailwind.config.js` to change the primary color scheme. The current theme uses green (#22c55e) as the primary color.

### Content

Each component file in `components/` contains the content for its section. Edit these files to customize text, statistics, and other content.

### Mock Data

Edit `data/mockData.ts` to customize student profiles, actions, rewards, and leaderboard data.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This project is created for the SP Sustainability Hackathon: A New Leaf.

## Contact

For questions or feedback about this proposal, please use the contact form on the website.

---

**Made for SP Sustainability Hackathon: A New Leaf** 🌱
