import React, { useEffect, useState } from 'react';

const FeedbackModal = ({ isOpen, onClose, feedback }) => {
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setShowConfetti(true);

            const timer = setTimeout(() => {
                onClose();
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [isOpen, onClose]);

    if (!isOpen || !feedback) return null;

    const { insight, correctiveAction, pointsEarned, totalPoints, streak, streakUpdated, streakBroken } = feedback;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-scale-in">
            <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-8 relative overflow-hidden">
                {/* Confetti effect */}
                {showConfetti && (
                    <div className="absolute inset-0 pointer-events-none">
                        {[...Array(20)].map((_, i) => (
                            <div
                                key={i}
                                className="confetti absolute w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                    animationDelay: `${Math.random() * 0.5}s`
                                }}
                            />
                        ))}
                    </div>
                )}

                {/* Success checkmark */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 flex items-center justify-center shadow-lg animate-bounce-slow">
                        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path className="check-animation" strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                </div>

                {/* Points earned */}
                <div className="text-center mb-6">
                    <h2 className="text-3xl font-bold text-gray-800 mb-2">Logged Successfully! 🎉</h2>
                    <div className="flex items-center justify-center gap-2 mb-2">
                        <span className="text-5xl font-bold bg-gradient-to-r from-gold-500 to-gold-600 bg-clip-text text-transparent count-up">
                            +{pointsEarned}
                        </span>
                        <span className="text-2xl text-gray-600">XP</span>
                    </div>
                    <p className="text-sm text-gray-600">Total: {totalPoints} XP</p>
                </div>

                {/* Streak info */}
                {streakUpdated && (
                    <div className={`text-center mb-4 p-3 rounded-xl ${streakBroken ? 'bg-orange-50' : 'bg-green-50'}`}>
                        {streakBroken ? (
                            <p className="text-orange-600 font-semibold">Streak reset! Start fresh today 🌱</p>
                        ) : (
                            <p className="text-green-600 font-semibold">🔥 {streak} day streak! Keep going!</p>
                        )}
                    </div>
                )}

                {/* Insight */}
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4 mb-4">
                    <h3 className="font-semibold text-gray-800 mb-2">💡 Health Insight</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{insight}</p>
                </div>

                {/* Corrective action */}
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-4 mb-6">
                    <h3 className="font-semibold text-gray-800 mb-2">✅ Try This</h3>
                    <p className="text-gray-700 text-sm leading-relaxed">{correctiveAction}</p>
                </div>

                {/* Close button */}
                <button
                    onClick={onClose}
                    className="w-full btn-primary"
                >
                    Got it!
                </button>

                {/* Auto close indicator */}
                <div className="mt-3">
                    <div className="h-1 bg-gray-200 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-purple-600 to-pink-600 rounded-full animate-[shrink_5s_linear]" style={{
                            animation: 'shrink 5s linear',
                            transformOrigin: 'left'
                        }} />
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes shrink {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
        </div>
    );
};

export default FeedbackModal;
