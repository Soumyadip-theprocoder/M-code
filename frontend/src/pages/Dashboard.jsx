import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getUserStats, createLog } from '../api/client';
import { getDeviceId, formatSugarType, formatTime, getGreeting, hasCompletedOnboarding } from '../utils/helpers';
import LogButton from '../components/LogButton';
import StatsCard from '../components/StatsCard';
import FeedbackModal from '../components/FeedbackModal';

const Dashboard = () => {
    const navigate = useNavigate();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [logging, setLogging] = useState(false);
    const [feedback, setFeedback] = useState(null);
    const [showFeedback, setShowFeedback] = useState(false);

    useEffect(() => {
        // Check if user has completed onboarding
        if (!hasCompletedOnboarding()) {
            navigate('/');
            return;
        }

        loadStats();
    }, [navigate]);

    const loadStats = async () => {
        try {
            setLoading(true);
            const deviceId = getDeviceId();
            const response = await getUserStats(deviceId);
            setStats(response.stats);
        } catch (error) {
            console.error('Error loading stats:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleLog = async (type) => {
        if (logging) return;

        try {
            setLogging(true);
            const deviceId = getDeviceId();

            const response = await createLog({ deviceId, type });

            // Show feedback
            setFeedback(response.feedback);
            setShowFeedback(true);

            // Reload stats
            await loadStats();
        } catch (error) {
            console.error('Error creating log:', error);
            alert('Failed to log. Please try again.');
        } finally {
            setLogging(false);
        }
    };

    const closeFeedback = () => {
        setShowFeedback(false);
        setFeedback(null);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    const { points, streak, todayLogsCount, dailyProgress, level, motivationalMessage, todayLogs } = stats || {};

    return (
        <div className="min-h-screen pb-8">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-8 rounded-b-3xl shadow-lg mb-6">
                <div className="max-w-4xl mx-auto">
                    <h1 className="text-2xl font-bold mb-1">{getGreeting()}! 👋</h1>
                    <p className="text-purple-100 text-sm">{motivationalMessage}</p>

                    {/* Level badge */}
                    <div className="mt-4 inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                        <span className="text-xl">⭐</span>
                        <span className="font-semibold">Level {level?.level}: {level?.title}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto px-4">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <StatsCard
                        icon="🏆"
                        label="Total XP"
                        value={points}
                        color="gold"
                    />
                    <StatsCard
                        icon="🔥"
                        label="Streak"
                        value={`${streak} days`}
                        color="purple"
                    />
                    <StatsCard
                        icon="📊"
                        label="Today"
                        value={todayLogsCount}
                        subtext={`${todayLogsCount > 4 ? 'Over limit' : 'Logged'}`}
                        color={todayLogsCount > 4 ? 'red' : 'blue'}
                    />
                    <StatsCard
                        icon="🎯"
                        label="Progress"
                        value={`${dailyProgress?.percentage || 0}%`}
                        subtext={`${dailyProgress?.current || 0}/${dailyProgress?.target || 4} logs`}
                        color="green"
                    />
                </div>

                {/* Daily Progress Bar */}
                <div className="glass-card mb-8">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="font-semibold text-gray-800">Daily Goal</h3>
                        <span className={`text-sm font-medium ${dailyProgress?.status === 'exceeded' ? 'text-red-600' : 'text-green-600'}`}>
                            {dailyProgress?.status === 'exceeded' ? '⚠️ Over limit' : '✅ On track'}
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                        <div
                            className={`h-full rounded-full transition-all duration-500 ${dailyProgress?.status === 'exceeded'
                                    ? 'bg-gradient-to-r from-red-500 to-red-600'
                                    : 'bg-gradient-to-r from-green-500 to-green-600'
                                }`}
                            style={{ width: `${Math.min(dailyProgress?.percentage || 0, 100)}%` }}
                        />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">Target: Max {dailyProgress?.target || 4} sugar logs per day</p>
                </div>

                {/* Quick Log Buttons */}
                <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Log 🚀</h2>
                <div className="grid grid-cols-2 gap-4 mb-8">
                    <LogButton
                        type="tea"
                        label="Tea/Chai"
                        emoji="🍵"
                        color="purple"
                        onClick={handleLog}
                        disabled={logging}
                    />
                    <LogButton
                        type="sweets"
                        label="Sweets"
                        emoji="🍰"
                        color="pink"
                        onClick={handleLog}
                        disabled={logging}
                    />
                    <LogButton
                        type="cold-drink"
                        label="Cold Drink"
                        emoji="🥤"
                        color="blue"
                        onClick={handleLog}
                        disabled={logging}
                    />
                    <LogButton
                        type="packaged-snack"
                        label="Packaged Snack"
                        emoji="🍪"
                        color="orange"
                        onClick={handleLog}
                        disabled={logging}
                    />
                </div>

                {/* Today's Logs */}
                {todayLogs && todayLogs.length > 0 && (
                    <div className="glass-card">
                        <h3 className="font-semibold text-gray-800 mb-4">Today's Activity</h3>
                        <div className="space-y-3">
                            {todayLogs.map((log, index) => (
                                <div
                                    key={index}
                                    className="flex items-center justify-between p-3 bg-white/60 rounded-xl"
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">
                                            {log.type === 'tea' ? '🍵' : log.type === 'sweets' ? '🍰' : log.type === 'cold-drink' ? '🥤' : '🍪'}
                                        </span>
                                        <div>
                                            <p className="font-medium text-gray-800">{formatSugarType(log.type)}</p>
                                            <p className="text-sm text-gray-600">{formatTime(log.timestamp)}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gold-600">+{log.pointsEarned} XP</p>
                                        <p className="text-xs text-gray-500">{log.timeOfDay}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Optional: Login prompt (future feature) */}
                {points > 100 && (
                    <div className="mt-8 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-6 border border-purple-200">
                        <h3 className="font-semibold text-gray-800 mb-2">🎁 Want Deeper Insights?</h3>
                        <p className="text-gray-600 text-sm mb-4">
                            Create an account to unlock personalized analytics, cross-device sync, and more features!
                        </p>
                        <button className="btn-secondary text-sm">
                            Create Account (Coming Soon)
                        </button>
                    </div>
                )}
            </div>

            {/* Feedback Modal */}
            <FeedbackModal
                isOpen={showFeedback}
                onClose={closeFeedback}
                feedback={feedback}
            />
        </div>
    );
};

export default Dashboard;
