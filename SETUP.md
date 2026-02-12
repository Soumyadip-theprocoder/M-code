# Setup Instructions - Beat the Sugar Spike

Complete setup guide to get the application running locally for hackathon demonstration or development.

## 📋 Prerequisites

Before starting, ensure you have the following installed:

### Required Software
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Choose one option:
  - **Local MongoDB**: [Download MongoDB Community Server](https://www.mongodb.com/try/download/community)
  - **MongoDB Atlas** (Cloud): [Create free account](https://www.mongodb.com/cloud/atlas/register)
- **npm** (comes with Node.js) or **yarn**
- **Git** (optional, for version control)

### Verify Installation
```bash
node --version   # Should show v18.x.x or higher
npm --version    # Should show 9.x.x or higher
mongod --version # Should show MongoDB version (if using local)
```

## 🚀 Installation Steps

### 1. Get the Project Files

If you have the project as a zip file:
```bash
# Extract the zip file to your desired location
cd beat-the-sugar-spike
```

If cloning from Git:
```bash
git clone <repository-url>
cd beat-the-sugar-spike
```

### 2. Start MongoDB

#### Option A: Local MongoDB
```bash
# Windows
mongod

# macOS/Linux
sudo mongod

# Or use MongoDB Compass GUI application
```

MongoDB should be running on `mongodb://localhost:27017`

#### Option B: MongoDB Atlas (Cloud)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get your connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/dbname`)
3. Whitelist your IP address in Atlas Network Access
4. Use this connection string in your `.env` file

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env
```

**Edit `.env` file** with your configuration:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/beat-sugar-spike
NODE_ENV=development
```

For MongoDB Atlas, use:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/beat-sugar-spike?retryWrites=true&w=majority
NODE_ENV=development
```

**Start the backend server:**
```bash
npm run dev
```

You should see:
```
✅ Connected to MongoDB successfully
🚀 Server running on http://localhost:5000
📊 Environment: development
```

**Test the backend:**
Open browser and visit `http://localhost:5000` - you should see:
```json
{
  "message": "Beat the Sugar Spike API",
  "version": "1.0.0",
  "endpoints": {
    "users": "/api/users",
    "logs": "/api/logs"
  }
}
```

### 4. Frontend Setup

**Open a new terminal** (keep backend running)

```bash
cd frontend

# Install dependencies
npm install

# Create environment file (optional)
cp .env.example .env
```

**Edit `.env` file** (optional - defaults work fine):
```env
VITE_API_URL=http://localhost:5000/api
```

**Start the frontend development server:**
```bash
npm run dev
```

You should see:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  Network: use --host to expose
```

### 5. Open the Application

1. Open your browser
2. Navigate to `http://localhost:3000`
3. You should see the onboarding screen!

## ✅ Verification Checklist

- [ ] Backend server running on port 5000
- [ ] MongoDB connected successfully
- [ ] Frontend dev server running on port 3000
- [ ] Opening `http://localhost:3000` shows onboarding screen
- [ ] Opening `http://localhost:5000` shows API info

## 🧪 Testing the Application

### 1. Complete Onboarding
1. Enter age (e.g., 25)
2. Enter height in cm (e.g., 170)
3. Enter weight in kg (e.g., 70)
4. Select gender
5. Click "Get Started"

You should be redirected to the Dashboard!

### 2. Test Quick Logging
1. Click any of the four log buttons (Tea, Sweets, Cold Drink, Snack)
2. Feedback modal should appear with:
   - Success animation
   - Points earned
   - Health insight
   - Corrective action
3. Modal auto-closes after 5 seconds
4. Dashboard stats should update

### 3. Test Gamification
- **Points**: Each log gives 10 XP (base) + potential bonuses
- **Time Bonus**: Log before 6 PM to get +5 XP
- **Streak**: Log on consecutive days to build streak
- **Progress**: Watch the daily progress bar fill up

### 4. Test Different Times
Try logging at different times to see different insights:
- **Night (9 PM - 5 AM)**: Sleep quality warning
- **Evening (5 PM - 9 PM)**: Evening sugar warning
- **Morning/Afternoon**: Different context-aware messages

## 🔧 Troubleshooting

### Backend Issues

**Problem**: `MongoDB connection error`
- **Solution**: Ensure MongoDB is running
  ```bash
  # Check if MongoDB is running
  # Windows: Check Task Manager for "mongod"
  # Mac/Linux: ps aux | grep mongod
  
  # Restart MongoDB
  mongod
  ```

**Problem**: `Port 5000 already in use`
- **Solution**: Change port in `.env` file or kill process using port 5000
  ```bash
  # Windows PowerShell
  Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
  
  # Mac/Linux
  lsof -ti:5000 | xargs kill
  ```

**Problem**: `npm install` fails
- **Solution**: Clear npm cache and retry
  ```bash
  npm cache clean --force
  npm install
  ```

### Frontend Issues

**Problem**: `Port 3000 already in use`
- **Solution**: Vite will automatically try port 3001, 3002, etc.
- Or manually specify port in `vite.config.js`:
  ```js
  server: {
    port: 3001
  }
  ```

**Problem**: API connection errors
- **Solution**: Verify backend is running and CORS is enabled
- Check browser console for error messages
- Ensure `.env` has correct API URL

**Problem**: Tailwind styles not loading
- **Solution**: Restart dev server
  ```bash
  # Stop with Ctrl+C
  npm run dev
  ```

### Database Issues

**Problem**: Cannot connect to MongoDB Atlas
- **Solution**: 
  1. Whitelist your IP in Atlas Network Access
  2. Check connection string has correct username/password
  3. Ensure database user has read/write permissions

**Problem**: Data not persisting
- **Solution**: Check MongoDB connection string in `.env`
- Verify database name in connection string

## 🏗️ Building for Production

### Backend
```bash
cd backend
npm start  # Uses node instead of --watch
```

### Frontend
```bash
cd frontend
npm run build    # Creates dist/ folder
npm run preview  # Preview production build
```

To deploy:
- Backend: Deploy to Heroku, Railway, Render, or DigitalOcean
- Frontend: Deploy to Vercel, Netlify, or GitHub Pages
- Database: Use MongoDB Atlas for production

## 🔑 Environment Variables Reference

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | Server port | `5000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/beat-sugar-spike` |
| `NODE_ENV` | Environment | `development` or `production` |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `http://localhost:5000/api` |

## 📊 Default Test Data

On first run, the database will be empty. Create your first user through onboarding!

If you want to reset and start fresh:
1. In browser console: `localStorage.clear()`
2. In MongoDB, drop the database:
   ```bash
   mongosh
   use beat-sugar-spike
   db.dropDatabase()
   ```

## 🚦 Quick One-Command Setup (Requires MongoDB running)

Create a startup script:

**Windows (start.bat)**
```bash
@echo off
start cmd /k "cd backend && npm install && npm run dev"
timeout /t 5
start cmd /k "cd frontend && npm install && npm run dev"
start http://localhost:3000
```

**Mac/Linux (start.sh)**
```bash
#!/bin/bash
cd backend && npm install && npm run dev &
sleep 5
cd frontend && npm install && npm run dev &
sleep 3
open http://localhost:3000
```

## 💡 Development Tips

1. **Hot Reload**: Both frontend and backend support hot reload
2. **Console Logs**: Check browser console and terminal for errors
3. **MongoDB Compass**: Use MongoDB Compass GUI to view/edit data
4. **Network Tab**: Use browser DevTools Network tab to debug API calls
5. **React DevTools**: Install React DevTools extension for debugging components

## 📱 Mobile Testing

To test on mobile device on same network:

1. Find your local IP address:
   ```bash
   # Windows
   ipconfig
   
   # Mac/Linux
   ifconfig
   ```

2. Update `vite.config.js`:
   ```js
   server: {
     host: '0.0.0.0',  // Expose to network
     port: 3000
   }
   ```

3. On mobile, visit: `http://YOUR_IP:3000`

## 🎉 You're Ready!

The application should now be fully functional. Enjoy building healthy habits! 🚀

For issues or questions, check the README.md or create an issue in the repository.
