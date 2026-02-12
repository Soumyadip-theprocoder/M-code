# Beat the Sugar Spike - File Index

Quick reference to all project files and their purposes.

## 📁 Project Root
- `README.md` - Main project documentation
- `SETUP.md` - Detailed setup instructions
- `QUICKSTART.md` - Quick 3-step start guide

## 🔧 Backend Files

### Configuration
- `backend/package.json` - Dependencies and scripts
- `backend/.env.example` - Environment variable template
- `backend/.gitignore` - Git ignore rules

### Source Code (`backend/src/`)
- `server.js` - Express app entry point and configuration

### Models (`backend/src/models/`)
- `User.js` - User schema with BMI calculation
- `SugarLog.js` - Sugar log schema with time categorization

### Routes (`backend/src/routes/`)
- `userRoutes.js` - User API endpoints (create, get, stats)
- `logRoutes.js` - Log API endpoints (create, today, recent)

### Services (`backend/src/services/`)
- `gamificationService.js` - Points, streaks, levels logic
- `insightService.js` - Rule-based AI insights and suggestions

## 🎨 Frontend Files

### Configuration
- `frontend/package.json` - Dependencies and scripts
- `frontend/vite.config.js` - Vite configuration
- `frontend/tailwind.config.js` - Tailwind custom config
- `frontend/postcss.config.js` - PostCSS configuration
- `frontend/.env.example` - Environment variable template
- `frontend/.gitignore` - Git ignore rules
- `frontend/index.html` - HTML entry point

### Source Code (`frontend/src/`)
- `main.jsx` - React entry point
- `App.jsx` - Main app with routing
- `index.css` - Global styles and animations

### Pages (`frontend/src/pages/`)
- `Onboarding.jsx` - Multi-step onboarding form
- `Dashboard.jsx` - Main dashboard with logging and stats

### Components (`frontend/src/components/`)
- `FeedbackModal.jsx` - Success modal with animations
- `LogButton.jsx` - Quick log button component
- `StatsCard.jsx` - Stat display card component

### API (`frontend/src/api/`)
- `client.js` - Axios API client with all endpoints

### Utilities (`frontend/src/utils/`)
- `helpers.js` - Device ID, local storage, formatting functions

## 📊 Total File Count
- **Backend**: 11 files
- **Frontend**: 16 files
- **Documentation**: 3 files
- **Total**: 30+ files

## 🎯 Key Entry Points
1. **Backend Start**: `backend/src/server.js`
2. **Frontend Start**: `frontend/src/main.jsx`
3. **Setup Guide**: `SETUP.md`
4. **Quick Start**: `QUICKSTART.md`
