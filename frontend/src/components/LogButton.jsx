import React from 'react';

const LogButton = ({ type, label, emoji, color, onClick, disabled }) => {
    const colorClasses = {
        purple: 'from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700',
        pink: 'from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700',
        orange: 'from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700',
        blue: 'from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700'
    };

    return (
        <button
            onClick={() => onClick(type)}
            disabled={disabled}
            className={`
        bg-gradient-to-br ${colorClasses[color]}
        text-white rounded-2xl p-6 shadow-lg
        transform hover:scale-105 active:scale-95
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        flex flex-col items-center gap-3
        w-full
      `}
        >
            <span className="text-5xl">{emoji}</span>
            <span className="font-semibold text-lg">{label}</span>
        </button>
    );
};

export default LogButton;
