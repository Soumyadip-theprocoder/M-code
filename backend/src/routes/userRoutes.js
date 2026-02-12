import express from 'express';
import User from '../models/User.js';
import SugarLog from '../models/SugarLog.js';
import { updateStreak, calculateDailyProgress, getLevel } from '../services/gamificationService.js';
import { generateMotivationalMessage } from '../services/insightService.js';

const router = express.Router();

// Create new user (onboarding)
router.post('/', async (req, res) => {
    try {
        const { deviceId, age, height, weight, gender } = req.body;

        // Validate required fields
        if (!deviceId || !age || !height || !weight || !gender) {
            return res.status(400).json({
                error: 'Missing required fields: deviceId, age, height, weight, gender'
            });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ deviceId });
        if (existingUser) {
            return res.status(409).json({
                error: 'User already exists',
                user: existingUser
            });
        }

        // Create new user
        const user = new User({
            deviceId,
            age,
            height,
            weight,
            gender
        });

        await user.save();

        res.status(201).json({
            success: true,
            user,
            message: 'User created successfully! Welcome to Beat the Sugar Spike! 🎉'
        });
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
});

// Get user profile
router.get('/:deviceId', async (req, res) => {
    try {
        const { deviceId } = req.params;

        const user = await User.findOne({ deviceId });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        const levelInfo = getLevel(user.points);

        res.json({
            success: true,
            user: {
                ...user.toObject(),
                level: levelInfo
            }
        });
    } catch (error) {
        console.error('Error fetching user:', error);
        res.status(500).json({ error: 'Failed to fetch user' });
    }
});

// Get dashboard stats
router.get('/:deviceId/stats', async (req, res) => {
    try {
        const { deviceId } = req.params;

        const user = await User.findOne({ deviceId });

        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Get today's logs
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const todayLogs = await SugarLog.find({
            deviceId,
            timestamp: { $gte: today }
        }).sort({ timestamp: -1 });

        const todayLogsCount = todayLogs.length;
        const dailyProgress = calculateDailyProgress(todayLogsCount);
        const levelInfo = getLevel(user.points);
        const motivationalMessage = generateMotivationalMessage(user, todayLogsCount, user.streak);

        res.json({
            success: true,
            stats: {
                points: user.points,
                streak: user.streak,
                todayLogsCount,
                dailyProgress,
                level: levelInfo,
                motivationalMessage,
                todayLogs: todayLogs.map(log => ({
                    type: log.type,
                    timestamp: log.timestamp,
                    pointsEarned: log.pointsEarned,
                    timeOfDay: log.timeOfDay
                }))
            }
        });
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Failed to fetch stats' });
    }
});

export default router;
