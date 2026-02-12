// Calculate points for a sugar log
export const calculatePoints = (log) => {
    let points = 10; // Base points

    // Bonus for logging before 6 PM
    const hour = log.timestamp.getHours();
    if (hour < 18) {
        points += 5;
        log.bonusApplied = true;
    }

    // Random bonus (10% chance)
    if (Math.random() < 0.1) {
        points += 20;
        log.bonusApplied = true;
    }

    return points;
};

// Update user streak
export const updateStreak = (user) => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (!user.lastLogDate) {
        // First log ever
        user.streak = 1;
        user.lastLogDate = now;
        return { streakUpdated: true, streakBroken: false };
    }

    const lastLog = new Date(user.lastLogDate);
    const lastLogDay = new Date(lastLog.getFullYear(), lastLog.getMonth(), lastLog.getDate());

    const daysDiff = Math.floor((today - lastLogDay) / (1000 * 60 * 60 * 24));

    if (daysDiff === 0) {
        // Same day, no streak change
        return { streakUpdated: false, streakBroken: false };
    } else if (daysDiff === 1) {
        // Consecutive day, increment streak
        user.streak += 1;
        user.lastLogDate = now;
        return { streakUpdated: true, streakBroken: false };
    } else {
        // Streak broken
        user.streak = 1;
        user.lastLogDate = now;
        return { streakUpdated: true, streakBroken: true };
    }
};

// Calculate daily goal progress (target: max 4 logs per day)
export const calculateDailyProgress = (todayLogsCount) => {
    const maxDailyLogs = 4;
    const percentage = Math.min((todayLogsCount / maxDailyLogs) * 100, 100);

    return {
        current: todayLogsCount,
        target: maxDailyLogs,
        percentage: Math.round(percentage),
        status: todayLogsCount <= maxDailyLogs ? 'good' : 'exceeded'
    };
};

// Get level based on total points
export const getLevel = (points) => {
    if (points < 100) return { level: 1, title: 'Sugar Tracker' };
    if (points < 250) return { level: 2, title: 'Aware Explorer' };
    if (points < 500) return { level: 3, title: 'Mindful Warrior' };
    if (points < 1000) return { level: 4, title: 'Sugar Slayer' };
    return { level: 5, title: 'Health Champion' };
};
