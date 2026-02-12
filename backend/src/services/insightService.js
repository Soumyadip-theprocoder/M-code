// Rule-based insight generation
export const generateInsight = (log, user) => {
    const { timeOfDay, type } = log;
    const { bmiCategory, age } = user;

    const insights = [];

    // Time-based insights
    if (timeOfDay === 'night') {
        insights.push({
            message: '🌙 Sugar consumed late at night may reduce sleep quality and disrupt your circadian rhythm.',
            priority: 'high'
        });
    } else if (timeOfDay === 'evening') {
        insights.push({
            message: '🌆 Evening sugar can affect your sleep. Try to avoid sugar 3-4 hours before bed.',
            priority: 'medium'
        });
    } else if (timeOfDay === 'morning') {
        insights.push({
            message: '☀️ Morning sugar can cause energy crashes. Pair with protein for sustained energy.',
            priority: 'low'
        });
    }

    // BMI-based insights
    if (bmiCategory === 'overweight' || bmiCategory === 'obese') {
        insights.push({
            message: '⚠️ Reducing sugar intake can help with weight management and overall health.',
            priority: 'high'
        });
    } else if (bmiCategory === 'underweight') {
        insights.push({
            message: '💡 Focus on nutrient-dense foods rather than empty sugar calories.',
            priority: 'medium'
        });
    }

    // Age-based insights
    if (age > 50) {
        insights.push({
            message: '🏥 After 50, managing sugar intake helps prevent diabetes and heart disease.',
            priority: 'medium'
        });
    } else if (age < 18) {
        insights.push({
            message: '📚 Building healthy habits early helps prevent sugar addiction later.',
            priority: 'low'
        });
    }

    // Type-specific insights
    if (type === 'cold-drink') {
        insights.push({
            message: '🥤 Cold drinks have 8-10 teaspoons of sugar! Try infused water instead.',
            priority: 'high'
        });
    } else if (type === 'packaged-snack') {
        insights.push({
            message: '📦 Packaged snacks often have hidden sugars. Check nutrition labels!',
            priority: 'medium'
        });
    }

    // Return highest priority insight
    insights.sort((a, b) => {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

    return insights[0]?.message || '✨ Great job logging! Stay mindful of your sugar intake.';
};

// Generate corrective action suggestion
export const generateCorrectiveAction = (log, user) => {
    const { timeOfDay, type } = log;
    const { bmiCategory } = user;

    const actions = [
        '💧 Drink a glass of water right now to help dilute sugar effect',
        '🚶‍♂️ Take a 10-minute walk to help regulate blood sugar',
        '🥗 Next time, reach for protein or vegetables instead',
        '🧘‍♀️ Try 5 deep breaths to break the craving cycle',
        '🍎 Keep healthy snacks nearby for next time',
        '⏰ Set a reminder to drink water in 30 minutes',
        '📝 Write down what triggered this craving',
        '🎯 Plan your next healthy meal to stay on track'
    ];

    // Context-aware actions
    if (timeOfDay === 'night') {
        return '🚶 Take a short walk to help metabolize sugar before bed';
    } else if (type === 'tea') {
        return '🍵 Next time, try green tea without sugar for sustained energy';
    } else if (bmiCategory === 'overweight' || bmiCategory === 'obese') {
        return '💪 Replace this with a high-protein snack tomorrow';
    }

    // Random selection for variety
    return actions[Math.floor(Math.random() * actions.length)];
};

// Generate motivational message
export const generateMotivationalMessage = (user, todayLogsCount, streak) => {
    if (streak >= 7) {
        return `🔥 Amazing! ${streak} day streak! You're building a powerful habit!`;
    } else if (streak >= 3) {
        return `⭐ ${streak} days strong! Keep the momentum going!`;
    } else if (todayLogsCount === 0) {
        return '🌟 Great start today! Track mindfully to build awareness.';
    } else if (todayLogsCount <= 2) {
        return '✅ Good tracking! Awareness is the first step to change.';
    } else if (todayLogsCount >= 4) {
        return '⚠️ High sugar intake today. Tomorrow is a fresh start!';
    } else {
        return '💪 Stay strong! Every log brings more awareness.';
    }
};
