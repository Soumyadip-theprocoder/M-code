# Beat the Sugar Spike 🍬🏃

A fast, gamified health app that helps users reduce sugar intake through quick logging, instant feedback, personalized insights, and daily habit formation. Built for a hackathon with a focus on speed, simplicity, and engagement.

![Hackathon Ready](https://img.shields.io/badge/Hackathon-Ready-brightgreen)
![React](https://img.shields.io/badge/React-18.2-blue)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)

## 🌟 Features

### ✨ Core Features
- **Signup-Free Onboarding**: No email required! Just age, height, weight, and gender
- **Ultra-Fast Logging**: Log sugar intake in under 10 seconds with one-tap buttons
- **Instant Feedback**: Beautiful animations, points, and insights after each log
- **Gamification**: Points (XP), daily streaks, levels, and random bonuses
- **Smart Insights**: Rule-based AI providing context-aware health tips
- **Daily Habit Loop**: Dashboard with stats, progress tracking, and motivation
- **Mobile Responsive**: Beautiful design that works on all devices

### 🎮 Gamification System
- **Base Points**: 10 XP per log
- **Time Bonus**: +5 XP for logging before 6 PM
- **Random Bonus**: 10% chance for +20 XP
- **Streak System**: Track consecutive days of logging
- **Levels**: Progress from "Sugar Tracker" to "Health Champion"
- **Daily Goals**: Visual progress bars with targets

### 🧠 Context-Aware Insights
Rule-based insights based on:
- **Time of Day**: Night sugar affects sleep, morning sugar needs protein
- **BMI Category**: Personalized recommendations
- **Age Groups**: Age-appropriate health tips
- **Sugar Type**: Specific warnings for cold drinks, packaged snacks

### 🎯 Corrective Actions
After each log, get actionable suggestions:
- Drink water to dilute sugar effect
- Take a 10-minute walk
- Plan healthier alternatives
- Breathing exercises to break cravings

## 🏗️ Tech Stack

### Frontend
- **React 18** with Vite for lightning-fast development
- **Tailwind CSS** for beautiful, responsive design
- **React Router** for navigation
- **Axios** for API calls
- **UUID** for device ID generation

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose ODM
- **CORS** enabled for frontend communication
- **Device ID** based authentication (no signup required)

### Design
- Gradient backgrounds with glassmorphism
- Smooth animations and transitions
- Confetti effects for celebrations
- Mobile-first responsive design
- Custom color palettes for gamification

## 📁 Project Structure

```
beat-the-sugar-spike/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js          # User model with BMI calculation
│   │   │   └── SugarLog.js      # Sugar log tracking
│   │   ├── routes/
│   │   │   ├── userRoutes.js    # User API endpoints
│   │   │   └── logRoutes.js     # Log API endpoints
│   │   ├── services/
│   │   │   ├── insightService.js      # Rule-based insights
│   │   │   └── gamificationService.js # Points & streaks
│   │   └── server.js            # Express app entry
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FeedbackModal.jsx    # Success modal with animations
│   │   │   ├── LogButton.jsx        # Quick log buttons
│   │   │   └── StatsCard.jsx        # Stat display cards
│   │   ├── pages/
│   │   │   ├── Onboarding.jsx       # Multi-step onboarding
│   │   │   └── Dashboard.jsx        # Main dashboard
│   │   ├── api/
│   │   │   └── client.js            # API client
│   │   ├── utils/
│   │   │   └── helpers.js           # Utility functions
│   │   ├── App.jsx                  # Main app with routing
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── README.md
└── SETUP.md
```

## 🚀 Quick Start

See [SETUP.md](./SETUP.md) for detailed installation instructions.

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository** (or extract hackathon files)

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

4. **Open the app**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 📱 User Flow

1. **Onboarding** (4 steps, ~30 seconds)
   - Enter age
   - Enter height (cm)
   - Enter weight (kg)
   - Select gender
   - ✅ No email required!

2. **Dashboard**
   - See stats: Total XP, Streak, Today's logs, Progress
   - Quick log buttons: Tea, Sweets, Cold Drink, Snacks
   - One tap = Instant logging

3. **Instant Feedback**
   - Success animation with confetti
   - Points earned (+10 base, +5 time bonus, +20 random)
   - Streak update (consecutive days)
   - Health insight based on context
   - Corrective action suggestion

4. **Daily Habit Loop**
   - Check dashboard daily
   - Track progress toward daily goal (max 4 logs)
   - Build streak for consecutive days
   - Level up as you earn XP

## 🎨 Design Highlights

- **Gradient Backgrounds**: Purple to pink gradients for modern look
- **Glassmorphism**: Frosted glass cards with backdrop blur
- **Smooth Animations**: Scale, slide, bounce effects on interactions
- **Confetti Effect**: Celebratory animation after logging
- **Progress Bars**: Visual feedback for daily goals
- **Emoji Integration**: Fun, friendly interface
- **Mobile Optimized**: Touch-friendly buttons, responsive layout

## 🔌 API Endpoints

### Users
- `POST /api/users` - Create user (onboarding)
- `GET /api/users/:deviceId` - Get user profile
- `GET /api/users/:deviceId/stats` - Get dashboard stats

### Logs
- `POST /api/logs` - Create sugar log
- `GET /api/logs/:deviceId/today` - Get today's logs
- `GET /api/logs/:deviceId/recent` - Get recent logs with insights

## 🧪 Testing

1. Complete onboarding flow
2. Log different sugar types at different times
3. Verify instant feedback appears
4. Check points and streaks update correctly
5. Test responsive design on mobile (375px width)
6. Verify time-based insights (log at night for sleep warning)

## 🎯 Hackathon Highlights

**Why This Project Stands Out:**
- ✅ **Fast**: Log in < 10 seconds
- ✅ **No Barriers**: No signup required
- ✅ **Engaging**: Gamification keeps users coming back
- ✅ **Smart**: Context-aware insights without heavy ML
- ✅ **Beautiful**: Modern design with smooth animations
- ✅ **Complete**: Full-stack, working prototype
- ✅ **Mobile Ready**: Responsive and touch-friendly
- ✅ **Scalable**: Clean architecture, easy to extend

## 🔮 Future Features (V2)

- Email/phone authentication for cross-device sync
- Advanced analytics dashboard
- Weekly/monthly reports
- Social features (share achievements)
- Push notifications for reminders
- Wearable integration
- Community challenges
- AI-powered personalized recommendations

## 📄 License

MIT License - Feel free to use for hackathons and learning!

## 🙌 Acknowledgments

Built with ❤️ for the hackathon. Focused on solving the real problem of sugar overconsumption with technology, gamification, and behavioral psychology.

---

**Ready to beat the sugar spike? Let's go! 🚀**
