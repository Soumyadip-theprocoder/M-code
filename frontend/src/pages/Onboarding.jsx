import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createUser } from '../api/client';
import { getDeviceId, saveUserData } from '../utils/helpers';

const Onboarding = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        age: '',
        height: '',
        weight: '',
        gender: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const totalSteps = 4;

    const handleNext = () => {
        setError('');

        // Validation
        if (step === 1 && (!formData.age || formData.age < 1 || formData.age > 120)) {
            setError('Please enter a valid age (1-120)');
            return;
        }
        if (step === 2 && (!formData.height || formData.height < 50 || formData.height > 300)) {
            setError('Please enter a valid height in cm (50-300)');
            return;
        }
        if (step === 3 && (!formData.weight || formData.weight < 10 || formData.weight > 500)) {
            setError('Please enter a valid weight in kg (10-500)');
            return;
        }

        if (step < totalSteps) {
            setStep(step + 1);
        } else {
            handleSubmit();
        }
    };

    const handleBack = () => {
        if (step > 1) {
            setStep(step - 1);
            setError('');
        }
    };

    const handleSubmit = async () => {
        if (!formData.gender) {
            setError('Please select your gender');
            return;
        }

        setLoading(true);
        setError('');

        try {
            const deviceId = getDeviceId();
            const userData = {
                deviceId,
                age: parseInt(formData.age),
                height: parseFloat(formData.height),
                weight: parseFloat(formData.weight),
                gender: formData.gender
            };

            const response = await createUser(userData);
            saveUserData(response.user);

            // Navigate to dashboard
            navigate('/dashboard');
        } catch (err) {
            console.error('Error creating user:', err);
            if (err.response?.status === 409) {
                // User already exists, navigate to dashboard
                navigate('/dashboard');
            } else {
                setError('Failed to complete setup. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div className="animate-slide-up">
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">How old are you?</h2>
                        <p className="text-gray-600 mb-8">This helps us personalize your insights</p>
                        <input
                            type="number"
                            className="input-field text-center text-2xl"
                            placeholder="Enter your age"
                            value={formData.age}
                            onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && handleNext()}
                            autoFocus
                            min="1"
                            max="120"
                        />
                        <p className="text-sm text-gray-500 mt-2">Age in years</p>
                    </div>
                );

            case 2:
                return (
                    <div className="animate-slide-up">
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">What's your height?</h2>
                        <p className="text-gray-600 mb-8">We'll use this to calculate health metrics</p>
                        <input
                            type="number"
                            className="input-field text-center text-2xl"
                            placeholder="Enter height"
                            value={formData.height}
                            onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && handleNext()}
                            autoFocus
                            step="0.1"
                            min="50"
                            max="300"
                        />
                        <p className="text-sm text-gray-500 mt-2">Height in centimeters (cm)</p>
                    </div>
                );

            case 3:
                return (
                    <div className="animate-slide-up">
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">What's your weight?</h2>
                        <p className="text-gray-600 mb-8">Almost done! One more question...</p>
                        <input
                            type="number"
                            className="input-field text-center text-2xl"
                            placeholder="Enter weight"
                            value={formData.weight}
                            onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                            onKeyPress={(e) => e.key === 'Enter' && handleNext()}
                            autoFocus
                            step="0.1"
                            min="10"
                            max="500"
                        />
                        <p className="text-sm text-gray-500 mt-2">Weight in kilograms (kg)</p>
                    </div>
                );

            case 4:
                return (
                    <div className="animate-slide-up">
                        <h2 className="text-3xl font-bold text-gray-800 mb-3">Select your gender</h2>
                        <p className="text-gray-600 mb-8">Last step! Let's get started 🚀</p>
                        <div className="space-y-3">
                            {['male', 'female', 'other'].map((option) => (
                                <button
                                    key={option}
                                    className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-200 ${formData.gender === option
                                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                                            : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-purple-400 hover:scale-102'
                                        }`}
                                    onClick={() => setFormData({ ...formData, gender: option })}
                                >
                                    {option.charAt(0).toUpperCase() + option.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4 py-8">
            <div className="w-full max-w-md">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                        Beat the Sugar Spike
                    </h1>
                    <p className="text-gray-600">Your journey to better health starts here</p>
                </div>

                {/* Progress bar */}
                <div className="mb-8">
                    <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Step {step} of {totalSteps}</span>
                        <span className="text-sm font-medium text-purple-600">{Math.round((step / totalSteps) * 100)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(step / totalSteps) * 100}%` }}
                        />
                    </div>
                </div>

                {/* Form content */}
                <div className="glass-card">
                    {renderStep()}

                    {error && (
                        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
                            {error}
                        </div>
                    )}

                    {/* Navigation buttons */}
                    <div className="flex gap-3 mt-8">
                        {step > 1 && (
                            <button
                                onClick={handleBack}
                                className="btn-secondary flex-1"
                                disabled={loading}
                            >
                                Back
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            className="btn-primary flex-1"
                            disabled={loading}
                        >
                            {loading ? 'Setting up...' : step === totalSteps ? '✨ Get Started' : 'Next'}
                        </button>
                    </div>
                </div>

                {/* Skip for now hint */}
                <p className="text-center text-sm text-gray-500 mt-6">
                    No email required • Your data stays private
                </p>
            </div>
        </div>
    );
};

export default Onboarding;
