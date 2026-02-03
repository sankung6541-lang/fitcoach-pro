// ============================================
// Storage Manager - Handle LocalStorage
// ============================================

const StorageManager = {
    // Keys
    KEYS: {
        USER_PROFILE: 'fitcoach_profile',
        WEIGHT_LOG: 'fitcoach_weights',
        WORKOUT_LOG: 'fitcoach_workouts',
        FOOD_LOG: 'fitcoach_foods',
        MY_PLANS: 'fitcoach_plans',
        ACHIEVEMENTS: 'fitcoach_achievements',
        SETTINGS: 'fitcoach_settings'
    },

    // Get data from storage
    get(key) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : null;
        } catch (e) {
            console.error('Error reading from storage:', e);
            return null;
        }
    },

    // Save data to storage
    set(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
            return true;
        } catch (e) {
            console.error('Error saving to storage:', e);
            return false;
        }
    },

    // Remove data from storage
    remove(key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            console.error('Error removing from storage:', e);
            return false;
        }
    },

    // Clear all app data
    clearAll() {
        Object.values(this.KEYS).forEach(key => {
            this.remove(key);
        });
    },

    // User Profile
    getProfile() {
        return this.get(this.KEYS.USER_PROFILE) || {
            name: '',
            age: null,
            gender: '',
            height: null,
            weight: null,
            targetWeight: null,
            goal: '',
            level: '',
            activity: '',
            streak: 0,
            lastWorkoutDate: null,
            totalWorkouts: 0,
            totalCaloriesBurned: 0,
            totalWorkoutTime: 0,
            exp: 0,
            level: 1
        };
    },

    saveProfile(profile) {
        return this.set(this.KEYS.USER_PROFILE, profile);
    },

    // Weight Log
    getWeightLog() {
        return this.get(this.KEYS.WEIGHT_LOG) || [];
    },

    addWeight(weight) {
        const log = this.getWeightLog();
        log.push({
            weight: parseFloat(weight),
            date: new Date().toISOString()
        });
        return this.set(this.KEYS.WEIGHT_LOG, log);
    },

    // Workout Log
    getWorkoutLog() {
        return this.get(this.KEYS.WORKOUT_LOG) || [];
    },

    addWorkout(workout) {
        const log = this.getWorkoutLog();
        log.push({
            ...workout,
            date: new Date().toISOString()
        });
        this.set(this.KEYS.WORKOUT_LOG, log);
        
        // Update profile stats
        const profile = this.getProfile();
        profile.totalWorkouts++;
        profile.totalCaloriesBurned += workout.calories || 0;
        profile.totalWorkoutTime += workout.duration || 0;
        
        // Update streak
        const today = new Date().toDateString();
        const lastWorkout = profile.lastWorkoutDate ? new Date(profile.lastWorkoutDate).toDateString() : null;
        
        if (lastWorkout !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastWorkout === yesterday.toDateString()) {
                profile.streak++;
            } else if (lastWorkout !== today) {
                profile.streak = 1;
            }
            profile.lastWorkoutDate = new Date().toISOString();
        }
        
        // Add XP
        profile.exp += 50 + (workout.duration || 0);
        
        this.saveProfile(profile);
        return true;
    },

    // Get workouts for specific date
    getWorkoutsForDate(date) {
        const log = this.getWorkoutLog();
        const targetDate = new Date(date).toDateString();
        return log.filter(w => new Date(w.date).toDateString() === targetDate);
    },

    // Food Log
    getFoodLog() {
        return this.get(this.KEYS.FOOD_LOG) || [];
    },

    getTodayFood() {
        const log = this.getFoodLog();
        const today = new Date().toDateString();
        return log.filter(f => new Date(f.date).toDateString() === today);
    },

    addFood(food) {
        const log = this.getFoodLog();
        log.push({
            ...food,
            date: new Date().toISOString()
        });
        return this.set(this.KEYS.FOOD_LOG, log);
    },

    // My Plans
    getMyPlans() {
        return this.get(this.KEYS.MY_PLANS) || [];
    },

    addPlan(plan) {
        const plans = this.getMyPlans();
        plan.id = Date.now();
        plans.push(plan);
        return this.set(this.KEYS.MY_PLANS, plans);
    },

    removePlan(id) {
        const plans = this.getMyPlans().filter(p => p.id !== id);
        return this.set(this.KEYS.MY_PLANS, plans);
    },

    // Achievements
    getAchievements() {
        return this.get(this.KEYS.ACHIEVEMENTS) || {
            badges: [],
            longestStreak: 0
        };
    },

    unlockBadge(badgeId) {
        const achievements = this.getAchievements();
        if (!achievements.badges.includes(badgeId)) {
            achievements.badges.push(badgeId);
            this.set(this.KEYS.ACHIEVEMENTS, achievements);
            return true;
        }
        return false;
    },

    updateLongestStreak(streak) {
        const achievements = this.getAchievements();
        if (streak > achievements.longestStreak) {
            achievements.longestStreak = streak;
            this.set(this.KEYS.ACHIEVEMENTS, achievements);
        }
    },

    // Export all data
    exportData() {
        const data = {};
        Object.entries(this.KEYS).forEach(([name, key]) => {
            data[name] = this.get(key);
        });
        return JSON.stringify(data, null, 2);
    },

    // Import data
    importData(jsonString) {
        try {
            const data = JSON.parse(jsonString);
            Object.entries(data).forEach(([name, value]) => {
                if (this.KEYS[name] && value) {
                    this.set(this.KEYS[name], value);
                }
            });
            return true;
        } catch (e) {
            console.error('Error importing data:', e);
            return false;
        }
    }
};
