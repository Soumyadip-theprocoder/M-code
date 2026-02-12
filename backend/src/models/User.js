import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  deviceId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  age: {
    type: Number,
    required: true,
    min: 1,
    max: 120
  },
  height: {
    type: Number,
    required: true,
    min: 50,
    max: 300
  },
  weight: {
    type: Number,
    required: true,
    min: 10,
    max: 500
  },
  gender: {
    type: String,
    required: true,
    enum: ['male', 'female', 'other']
  },
  bmiCategory: {
    type: String,
    enum: ['underweight', 'normal', 'overweight', 'obese']
  },
  points: {
    type: Number,
    default: 0
  },
  streak: {
    type: Number,
    default: 0
  },
  lastLogDate: {
    type: Date,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Calculate BMI
userSchema.methods.calculateBMI = function () {
  const heightInMeters = this.height / 100;
  return this.weight / (heightInMeters * heightInMeters);
};

// Determine BMI category
userSchema.methods.getBMICategory = function () {
  const bmi = this.calculateBMI();

  if (bmi < 18.5) return 'underweight';
  if (bmi < 25) return 'normal';
  if (bmi < 30) return 'overweight';
  return 'obese';
};

// Update BMI category before saving
userSchema.pre('save', function (next) {
  if (this.isModified('height') || this.isModified('weight')) {
    this.bmiCategory = this.getBMICategory();
  }
  next();
});

const User = mongoose.model('User', userSchema);

export default User;
