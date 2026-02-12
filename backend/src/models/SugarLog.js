import mongoose from 'mongoose';

const sugarLogSchema = new mongoose.Schema({
    deviceId: {
        type: String,
        required: true,
        index: true
    },
    type: {
        type: String,
        required: true,
        enum: ['tea', 'sweets', 'cold-drink', 'packaged-snack']
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    pointsEarned: {
        type: Number,
        default: 0
    },
    timeOfDay: {
        type: String,
        enum: ['morning', 'afternoon', 'evening', 'night']
    },
    bonusApplied: {
        type: Boolean,
        default: false
    }
});

// Set time of day before saving
sugarLogSchema.pre('save', function (next) {
    const hour = this.timestamp.getHours();

    if (hour >= 5 && hour < 12) {
        this.timeOfDay = 'morning';
    } else if (hour >= 12 && hour < 17) {
        this.timeOfDay = 'afternoon';
    } else if (hour >= 17 && hour < 21) {
        this.timeOfDay = 'evening';
    } else {
        this.timeOfDay = 'night';
    }

    next();
});

const SugarLog = mongoose.model('SugarLog', sugarLogSchema);

export default SugarLog;
