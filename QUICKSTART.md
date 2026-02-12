# Beat the Sugar Spike - Quick Start Guide

## 🚀 Super Quick Start (3 Steps)

### Step 1: Install Dependencies
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies (in new terminal)
cd frontend
npm install
```

### Step 2: Setup Environment
```bash
# Backend: Create .env file
cd backend
cp .env.example .env

# Frontend: Create .env file (optional - has defaults)
cd frontend
cp .env.example .env
```

### Step 3: Start Everything

**Option A: Manual Start**
```bash
# Terminal 1: Start MongoDB
mongod

# Terminal 2: Start Backend
cd backend
npm run dev

# Terminal 3: Start Frontend
cd frontend
npm run dev
```

**Option B: Using MongoDB Atlas (Cloud)**
```bash
# 1. Get MongoDB Atlas connection string from https://cloud.mongodb.com
# 2. Edit backend/.env and set MONGODB_URI to your Atlas string
# 3. Start backend and frontend (no need for local mongod)

cd backend
npm run dev

# In new terminal
cd frontend
npm run dev
```

Then open: http://localhost:3000

## 📝 Default Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beat-sugar-spike
NODE_ENV=development
```

### Frontend (.env) - Optional
```env
VITE_API_URL=http://localhost:5000/api
```

## ✅ Verify It's Working

1. ✅ Backend at http://localhost:5000 shows API info
2. ✅ Frontend at http://localhost:3000 shows onboarding
3. ✅ Complete onboarding and reach dashboard
4. ✅ Click a log button and see feedback modal

## 🐛 Quick Fixes

**MongoDB not running?**
```bash
# Windows: Check if MongoDB service is running
# Or use MongoDB Atlas (cloud) instead

# Update backend/.env with Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/beat-sugar-spike
```

**Port already in use?**
```bash
# Backend port 5000 in use: Edit backend/.env
PORT=5001

# Frontend will try 3001, 3002 automatically if 3000 is taken
```

**Fresh start?**
```bash
# Clear browser data
# In browser console: localStorage.clear()

# Clear database
mongosh
use beat-sugar-spike
db.dropDatabase()
```

## 🎮 Try These Features

1. **Onboarding Flow**: Complete all 4 steps
2. **Quick Logging**: Tap any of the 4 sugar buttons
3. **Instant Feedback**: Watch the success modal with confetti
4. **Gamification**: Earn points, build streaks
5. **Time Bonus**: Log before 6 PM for +5 XP bonus
6. **Night Logging**: Log after 9 PM to see sleep warning
7. **Daily Progress**: Track toward your 4 logs/day goal

## 📱 Mobile Testing

1. Find your IP address: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. Edit `frontend/vite.config.js`:
   ```js
   server: {
     host: '0.0.0.0',
     port: 3000
   }
   ```
3. From mobile on same WiFi: `http://YOUR_IP:3000`

## 📚 Full Documentation

- **Complete Setup**: See [SETUP.md](./SETUP.md)
- **Features & API**: See [README.md](./README.md)
- **Implementation**: See `brain/walkthrough.md`

---

**That's it! You're ready to beat the sugar spike! 🎉**
