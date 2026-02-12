import { v4 as uuidv4 } from 'uuid';

const DEVICE_ID_KEY = 'beat-sugar-spike-device-id';
const USER_DATA_KEY = 'beat-sugar-spike-user-data';

// Get or create device ID
export const getDeviceId = () => {
    let deviceId = localStorage.getItem(DEVICE_ID_KEY);

    if (!deviceId) {
        deviceId = uuidv4();
        localStorage.setItem(DEVICE_ID_KEY, deviceId);
    }

    return deviceId;
};

// Check if user has completed onboarding
export const hasCompletedOnboarding = () => {
    return localStorage.getItem(USER_DATA_KEY) !== null;
};

// Save user data locally
export const saveUserData = (userData) => {
    localStorage.setItem(USER_DATA_KEY, JSON.stringify(userData));
};

// Get user data from local storage
export const getUserData = () => {
    const data = localStorage.getItem(USER_DATA_KEY);
    return data ? JSON.parse(data) : null;
};

// Clear all local data (for testing)
export const clearLocalData = () => {
    localStorage.removeItem(DEVICE_ID_KEY);
    localStorage.removeItem(USER_DATA_KEY);
};

// Format sugar type for display
export const formatSugarType = (type) => {
    const typeMap = {
        'tea': 'Tea/Chai',
        'sweets': 'Sweets',
        'cold-drink': 'Cold Drink',
        'packaged-snack': 'Packaged Snack'
    };
    return typeMap[type] || type;
};

// Format timestamp
export const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    });
};

// Get time of day greeting
export const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    if (hour < 21) return 'Good Evening';
    return 'Good Night';
};
