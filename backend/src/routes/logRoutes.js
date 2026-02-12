import express from 'express';
import User from '../models/User.js';
import SugarLog from '../models/SugarLog.js';
import { calculatePoints, updateStreak } from '../services/gamificationService.js';
import { generateInsight, generateCorrectiveAction } from '../services/insightService.js';

const router = express.Router();

// Create new sugar log
router.post('/', async (req, res) => {
    try {
        const { deviceId, type } = req.body;

        // Validate required fields
        if (!deviceId || !type) {
            return res.status(400).json({
                error: 'Missing required fields: deviceId, type'
            });
        }

        // Validate type
        const validTypes = ['tea', 'sweets', 'cold-drink', 'packaged-snack'];
        if (!validTypes.includes(type)) {
            return res.status(400).json({
                error: 'Invalid type. Must be one of: tea, sweets, cold-drink, packaged-snack'
            });
        }

        // Get user
        const user = await User.findOne({ deviceId });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }

        // Create log
        const log = new SugarLog({
            deviceId,
            type,
            timestamp: new Date()
        });

        // Calculate points
        const points = calculatePoints(log);
        log.pointsEarned = points;

        await log.save();

        // Update user points
        user.points += points;

        // Update streak
        const streakResult = updateStreak(user);

        await user.save();

        // Generate insight and corrective action
        const insight = generateInsight(log, user);
        const correctiveAction = generateCorrectiveAction(log, user);

        res.status(201).json({
            success: true,
            log: {
                id: log._id,
                type: log.type,
                timestamp: log.timestamp,
                pointsEarned: log.pointsEarned,
                timeOfDay: log.timeOfDay,
                bonusApplied: log.bonusApplied
            },
            feedback: {
                insight,
                correctiveAction,
                pointsEarned: points,
                totalPoints: user.points,
                streak: user.streak,
                streakUpdated: streakResult.streakUpdated,
                streakBroken: streakResult.streakBroken
            }
        });
    } catch (error) {
        console.error('Error creating log:', error);
        res.status(500).json({ error: 'Failed to create log' });
    }
});

// Get today's logs
router.get('/:deviceId/today', async (req, res) => {
    try {
        const { deviceId } = req.params;

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const logs = await SugarLog.find({
            deviceId,
            timestamp: { $gte: today }
        }).sort({ timestamp: -1 });

        res.json({
            success: true,
            count: logs.length,
            logs
        });
    } catch (error) {
        console.error('Error fetching today logs:', error);
        res.status(500).json({ error: 'Failed to fetch logs' });
    }
});

// Get recent logs with insights
router.get('/:deviceId/recent', async (req, res) => {
    try {
        const { deviceId } = req.params;
        const limit = parseInt(req.query.limit) || 10;

        const logs = await SugarLog.find({ deviceId })
            .sort({ timestamp: -1 })
            .limit(limit);

        const user = await User.findOne({ deviceId });

        const logsWithInsights = logs.map(log => ({
            ...log.toObject(),
            insight: generateInsight(log, user)
        }));

        res.json({
            success: true,
            count: logs.length,
            logs: logsWithInsights
        });
    } catch (error) {
        console.error('Error fetching recent logs:', error);
        res.status(500).json({ error: 'Failed to fetch logs' });
    }
});

export default router;
