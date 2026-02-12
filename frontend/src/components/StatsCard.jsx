import React from 'react';

const StatsCard = ({ icon, label, value, subtext, color = 'purple' }) => {
    const colorClasses = {
        purple: 'from-purple-500 to-purple-600',
        gold: 'from-gold-500 to-gold-600',
        green: 'from-green-500 to-green-600',
        blue: 'from-blue-500 to-blue-600'
    };

    return (
        <div className="stat-card">
            <div className="flex items-center gap-3 mb-2">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center text-white text-xl`}>
                    {icon}
                </div>
                <div className="flex-1">
                    <p className="text-sm text-gray-600 font-medium">{label}</p>
                </div>
            </div>
            <p className="text-3xl font-bold text-gray-800 mb-1">{value}</p>
            {subtext && <p className="text-sm text-gray-500">{subtext}</p>}
        </div>
    );
};

export default StatsCard;
