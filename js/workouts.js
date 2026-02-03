// ============================================
// Workout Plans & Workout Mode
// ============================================

// Weekly Workout Schedule (Professional Split Programs)
const WeeklySchedules = {
    // Push/Pull/Legs (Popular 6-day split)
    ppl: {
        name: 'Push/Pull/Legs',
        nameTH: 'พุช/พูล/ขา',
        description: 'แบ่งตามการเคลื่อนไหว เหมาะสำหรับเล่น 6 วัน/สัปดาห์',
        schedule: {
            0: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            1: { type: 'push', nameTH: 'Push (หน้าอก/ไหล่/ไตรเซ็ป)', planId: 'upper', icon: 'fa-arrow-up', color: '#3b82f6' },
            2: { type: 'pull', nameTH: 'Pull (หลัง/ไบเซ็ป)', planId: 'upper', icon: 'fa-arrow-down', color: '#10b981' },
            3: { type: 'legs', nameTH: 'Legs (ขา/ก้น)', planId: 'lower', icon: 'fa-person-walking', color: '#f97316' },
            4: { type: 'push', nameTH: 'Push (หน้าอก/ไหล่/ไตรเซ็ป)', planId: 'upper', icon: 'fa-arrow-up', color: '#3b82f6' },
            5: { type: 'pull', nameTH: 'Pull (หลัง/ไบเซ็ป)', planId: 'upper', icon: 'fa-arrow-down', color: '#10b981' },
            6: { type: 'legs', nameTH: 'Legs (ขา/ก้น)', planId: 'lower', icon: 'fa-person-walking', color: '#f97316' }
        }
    },
    // Upper/Lower (4-day split)
    upperLower: {
        name: 'Upper/Lower Split',
        nameTH: 'ท่อนบน/ท่อนล่าง',
        description: 'แบ่งตามส่วนร่างกาย เหมาะสำหรับเล่น 4 วัน/สัปดาห์',
        schedule: {
            0: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            1: { type: 'upper', nameTH: 'Upper Body (ท่อนบน)', planId: 'upper', icon: 'fa-dumbbell', color: '#3b82f6' },
            2: { type: 'lower', nameTH: 'Lower Body (ท่อนล่าง)', planId: 'lower', icon: 'fa-person-walking', color: '#f97316' },
            3: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            4: { type: 'upper', nameTH: 'Upper Body (ท่อนบน)', planId: 'upper', icon: 'fa-dumbbell', color: '#3b82f6' },
            5: { type: 'lower', nameTH: 'Lower Body (ท่อนล่าง)', planId: 'lower', icon: 'fa-person-walking', color: '#f97316' },
            6: { type: 'cardio', nameTH: 'Cardio (คาร์ดิโอ)', planId: 'cardio', icon: 'fa-heartbeat', color: '#ef4444' }
        }
    },
    // Full Body (3-day beginner)
    fullBody: {
        name: 'Full Body',
        nameTH: 'ออกทั้งตัว',
        description: 'เหมาะสำหรับมือใหม่ เล่น 3 วัน/สัปดาห์',
        schedule: {
            0: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            1: { type: 'fullbody', nameTH: 'Full Body A', planId: 'fullbody', icon: 'fa-child', color: '#10b981' },
            2: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            3: { type: 'fullbody', nameTH: 'Full Body B', planId: 'fullbody', icon: 'fa-child', color: '#10b981' },
            4: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            5: { type: 'fullbody', nameTH: 'Full Body C', planId: 'fullbody', icon: 'fa-child', color: '#10b981' },
            6: { type: 'cardio', nameTH: 'Cardio เบาๆ', planId: 'stretch', icon: 'fa-spa', color: '#a855f7' }
        }
    },
    // Bro Split (Classic bodybuilding)
    broSplit: {
        name: 'Bro Split',
        nameTH: 'แบ่งตามกล้ามเนื้อ',
        description: 'แบบคลาสสิก เน้นกล้ามเนื้อทีละส่วน',
        schedule: {
            0: { type: 'rest', nameTH: 'พักผ่อน', icon: 'fa-bed', color: '#64748b' },
            1: { type: 'chest', nameTH: 'Chest Day (หน้าอก)', planId: 'upper', icon: 'fa-heart', color: '#ef4444' },
            2: { type: 'back', nameTH: 'Back Day (หลัง)', planId: 'upper', icon: 'fa-chevron-up', color: '#3b82f6' },
            3: { type: 'shoulders', nameTH: 'Shoulder Day (ไหล่)', planId: 'upper', icon: 'fa-arrows-alt-h', color: '#f97316' },
            4: { type: 'legs', nameTH: 'Leg Day (ขา)', planId: 'lower', icon: 'fa-person-walking', color: '#10b981' },
            5: { type: 'arms', nameTH: 'Arm Day (แขน)', planId: 'upper', icon: 'fa-hand-fist', color: '#a855f7' },
            6: { type: 'core', nameTH: 'Core + Cardio', planId: 'core', icon: 'fa-fire', color: '#eab308' }
        }
    }
};

// Get user's preferred schedule (default to fullBody for beginners)
function getUserSchedule() {
    const profile = StorageManager.getProfile();
    const savedSchedule = localStorage.getItem('fitcoach_schedule');

    if (savedSchedule && WeeklySchedules[savedSchedule]) {
        return WeeklySchedules[savedSchedule];
    }

    // Auto-select based on fitness level
    if (profile.level === 'advanced') {
        return WeeklySchedules.ppl;
    } else if (profile.level === 'intermediate') {
        return WeeklySchedules.upperLower;
    }
    return WeeklySchedules.fullBody;
}

// Get today's recommended workout
function getTodayRecommendation() {
    const schedule = getUserSchedule();
    const dayOfWeek = new Date().getDay();
    const todayPlan = schedule.schedule[dayOfWeek];

    // Check if already worked out today
    const workoutLog = StorageManager.getWorkoutLog();
    const today = new Date().toDateString();
    const doneToday = workoutLog.some(w => new Date(w.date).toDateString() === today);

    return {
        schedule: schedule,
        today: todayPlan,
        dayOfWeek: dayOfWeek,
        alreadyDone: doneToday,
        plan: todayPlan.planId ? PresetPlans.find(p => p.id === todayPlan.planId) : null
    };
}

// Get smart recommendation based on workout history
function getSmartRecommendation() {
    const workoutLog = StorageManager.getWorkoutLog();
    const now = new Date();
    const today = now.getDay();

    // Get last 7 days of workouts
    const lastWeek = workoutLog.filter(w => {
        const diff = now - new Date(w.date);
        return diff < 7 * 24 * 60 * 60 * 1000;
    });

    // Count workouts by type
    const workoutCounts = {};
    lastWeek.forEach(w => {
        workoutCounts[w.planId] = (workoutCounts[w.planId] || 0) + 1;
    });

    // Find least done workout type
    const planPriority = ['fullbody', 'upper', 'lower', 'core', 'cardio', 'hiit'];
    let recommended = null;
    let minCount = Infinity;

    planPriority.forEach(planId => {
        const count = workoutCounts[planId] || 0;
        if (count < minCount) {
            minCount = count;
            recommended = PresetPlans.find(p => p.id === planId);
        }
    });

    // Check rest days (don't recommend heavy workout if worked out yesterday)
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    const workedYesterday = workoutLog.some(w =>
        new Date(w.date).toDateString() === yesterday.toDateString()
    );

    // Day before yesterday
    const dayBefore = new Date(now);
    dayBefore.setDate(dayBefore.getDate() - 2);
    const workedDayBefore = workoutLog.some(w =>
        new Date(w.date).toDateString() === dayBefore.toDateString()
    );

    // If worked 2 days in a row, suggest rest or light cardio
    if (workedYesterday && workedDayBefore) {
        return {
            type: 'rest',
            message: 'คุณออกกำลังกาย 2 วันติดแล้ว ควรพักหรือทำคาร์ดิโอเบาๆ',
            plan: PresetPlans.find(p => p.id === 'stretch')
        };
    }

    return {
        type: 'workout',
        message: `แนะนำ: ${recommended?.nameTH}`,
        plan: recommended
    };
}

// Render today's recommendation on dashboard
function renderTodayRecommendation() {
    const container = document.getElementById('todayWorkout');
    if (!container) return;

    const rec = getTodayRecommendation();
    const smart = getSmartRecommendation();

    if (rec.alreadyDone) {
        container.innerHTML = `
            <div class="today-done glow-pulse">
                <i class="fas fa-check-circle" style="color: var(--primary); font-size: 2rem;"></i>
                <h4>🎉 ยอดเยี่ยม!</h4>
                <p>คุณออกกำลังกายวันนี้แล้ว</p>
            </div>
        `;
        return;
    }

    if (rec.today.type === 'rest') {
        container.innerHTML = `
            <div class="rest-day">
                <i class="fas ${rec.today.icon}" style="color: ${rec.today.color}; font-size: 2.5rem;"></i>
                <h4>วันพักผ่อน</h4>
                <p>ให้ร่างกายฟื้นตัว หรือทำยืดเหยียดเบาๆ</p>
                <button class="btn btn-outline" onclick="selectPlan('stretch')">
                    <i class="fas fa-spa"></i> ยืดเหยียด
                </button>
            </div>
        `;
        return;
    }

    const dayNames = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];

    container.innerHTML = `
        <div class="today-recommendation slide-up">
            <div class="rec-header">
                <div class="rec-day">
                    <span class="day-label">วัน${dayNames[rec.dayOfWeek]}</span>
                    <span class="schedule-name">${rec.schedule.nameTH}</span>
                </div>
                <div class="rec-icon float" style="background: ${rec.today.color}20; color: ${rec.today.color};">
                    <i class="fas ${rec.today.icon}"></i>
                </div>
            </div>
            
            <h4>${rec.today.nameTH}</h4>
            
            ${rec.plan ? `
                <div class="rec-plan-info">
                    <span><i class="fas fa-clock"></i> ${rec.plan.duration} นาที</span>
                    <span><i class="fas fa-dumbbell"></i> ${rec.plan.exercises.length} ท่า</span>
                </div>
                <button class="btn btn-primary btn-block glow" onclick="selectPlan('${rec.plan.id}')">
                    <i class="fas fa-play"></i> เริ่มเลย!
                </button>
            ` : ''}
            
            <div class="alternative-rec">
                <span>หรือ</span>
                <button class="btn btn-sm btn-outline" onclick="showScheduleModal()">
                    <i class="fas fa-calendar-alt"></i> เปลี่ยนตารางสัปดาห์
                </button>
            </div>
        </div>
    `;
}

// Show schedule selection modal
function showScheduleModal() {
    const content = `
        <h3 style="margin-bottom: 20px;"><i class="fas fa-calendar-week"></i> เลือกตารางออกกำลังกาย</h3>
        <div class="schedule-options">
            ${Object.entries(WeeklySchedules).map(([key, schedule]) => `
                <div class="schedule-option ${getUserSchedule().name === schedule.name ? 'active' : ''}" 
                     onclick="selectSchedule('${key}')">
                    <h4>${schedule.nameTH}</h4>
                    <p>${schedule.description}</p>
                    <div class="schedule-preview">
                        ${Object.entries(schedule.schedule).map(([day, s]) => `
                            <div class="schedule-day-mini" style="background: ${s.color}20; color: ${s.color};" title="${s.nameTH}">
                                <i class="fas ${s.icon}"></i>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    // Create temporary modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'scheduleModal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeModal('scheduleModal'); this.parentElement.remove();"></div>
        <div class="modal-content modal-lg">
            <button class="modal-close" onclick="closeModal('scheduleModal'); this.parentElement.parentElement.remove();">
                <i class="fas fa-times"></i>
            </button>
            ${content}
        </div>
    `;
    document.body.appendChild(modal);
}

// Select a weekly schedule
function selectSchedule(scheduleKey) {
    localStorage.setItem('fitcoach_schedule', scheduleKey);
    closeModal('scheduleModal');
    document.getElementById('scheduleModal')?.remove();
    showToast(`เปลี่ยนตารางเป็น "${WeeklySchedules[scheduleKey].nameTH}" แล้ว`, 'success');
    renderTodayRecommendation();
    updateDashboard();
}

// Preset workout plans
const PresetPlans = [
    {
        id: 'fullbody',
        name: 'Full Body Workout',
        nameTH: 'ออกกำลังกายเต็มตัว',
        description: 'ท่าออกกำลังกายครบทุกส่วน เหมาะสำหรับทุกคน',
        duration: 30,
        difficulty: 'medium',
        icon: 'fa-child',
        exercises: [
            { exerciseId: 21, sets: 3, reps: 30 }, // Jumping Jacks
            { exerciseId: 10, sets: 3, reps: 15 }, // Squats
            { exerciseId: 1, sets: 3, reps: 12 },  // Push Ups
            { exerciseId: 15, sets: 3, duration: 30 }, // Plank
            { exerciseId: 11, sets: 3, reps: 10 }, // Lunges
            { exerciseId: 16, sets: 3, reps: 20 }, // Crunches
            { exerciseId: 4, sets: 3, reps: 15 },  // Superman
        ]
    },
    {
        id: 'hiit',
        name: 'HIIT Cardio',
        nameTH: 'HIIT คาร์ดิโอเร่งเผาผลาญ',
        description: 'เผาผลาญแคลอรี่สูงสุดใน 20 นาที',
        duration: 20,
        difficulty: 'hard',
        icon: 'fa-bolt',
        exercises: [
            { exerciseId: 22, sets: 4, reps: 30 }, // High Knees
            { exerciseId: 23, sets: 3, reps: 10 }, // Burpees
            { exerciseId: 18, sets: 3, reps: 20 }, // Mountain Climbers
            { exerciseId: 12, sets: 3, reps: 15 }, // Jump Squats
            { exerciseId: 25, sets: 3, reps: 20 }, // Skaters
        ]
    },
    {
        id: 'stretch',
        name: 'Stretch & Recovery',
        nameTH: 'ยืดเหยียดและผ่อนคลาย',
        description: 'ยืดกล้ามเนื้อหลังออกกำลังกายหนัก',
        duration: 15,
        difficulty: 'easy',
        icon: 'fa-spa',
        exercises: [
            { exerciseId: 7, sets: 2, reps: 20 },  // Arm Circles
            { exerciseId: 15, sets: 2, duration: 30 }, // Plank
            { exerciseId: 4, sets: 2, reps: 10 },  // Superman
            { exerciseId: 5, sets: 2, reps: 10 },  // Reverse Snow Angels
        ]
    },
    {
        id: 'cardio',
        name: 'Cardio Blast',
        nameTH: 'คาร์ดิโอหัวใจแข็งแรง',
        description: 'เพิ่มความแข็งแรงของหัวใจและปอด',
        duration: 25,
        difficulty: 'medium',
        icon: 'fa-heartbeat',
        exercises: [
            { exerciseId: 21, sets: 3, reps: 40 }, // Jumping Jacks
            { exerciseId: 22, sets: 3, reps: 30 }, // High Knees
            { exerciseId: 24, sets: 3, reps: 30 }, // Butt Kicks
            { exerciseId: 25, sets: 3, reps: 20 }, // Skaters
            { exerciseId: 18, sets: 2, reps: 20 }, // Mountain Climbers
        ]
    },
    {
        id: 'upper',
        name: 'Upper Body',
        nameTH: 'ท่อนบน',
        description: 'เน้นหน้าอก หลัง ไหล่ และแขน',
        duration: 25,
        difficulty: 'medium',
        icon: 'fa-dumbbell',
        exercises: [
            { exerciseId: 1, sets: 4, reps: 15 },  // Push Ups
            { exerciseId: 2, sets: 3, reps: 12 },  // Wide Push Ups
            { exerciseId: 3, sets: 3, reps: 10 },  // Diamond Push Ups
            { exerciseId: 8, sets: 3, reps: 12 },  // Tricep Dips
            { exerciseId: 6, sets: 3, reps: 10 },  // Pike Push Ups
            { exerciseId: 4, sets: 3, reps: 15 },  // Superman
        ]
    },
    {
        id: 'lower',
        name: 'Lower Body',
        nameTH: 'ท่อนล่าง',
        description: 'เน้นขา และก้น',
        duration: 25,
        difficulty: 'medium',
        icon: 'fa-person-walking',
        exercises: [
            { exerciseId: 10, sets: 4, reps: 20 }, // Squats
            { exerciseId: 11, sets: 3, reps: 12 }, // Lunges
            { exerciseId: 12, sets: 3, reps: 12 }, // Jump Squats
            { exerciseId: 13, sets: 3, reps: 20 }, // Calf Raises
            { exerciseId: 14, sets: 3, duration: 30 }, // Wall Sit
        ]
    },
    {
        id: 'core',
        name: 'Core Crusher',
        nameTH: 'สร้างกล้ามท้อง',
        description: 'เน้นกล้ามเนื้อแกนกลางลำตัว',
        duration: 20,
        difficulty: 'hard',
        icon: 'fa-fire-flame-curved',
        exercises: [
            { exerciseId: 15, sets: 3, duration: 45 }, // Plank
            { exerciseId: 16, sets: 3, reps: 25 }, // Crunches
            { exerciseId: 17, sets: 3, reps: 20 }, // Bicycle Crunches
            { exerciseId: 19, sets: 3, reps: 15 }, // Leg Raises
            { exerciseId: 20, sets: 3, reps: 20 }, // Russian Twist
            { exerciseId: 18, sets: 2, reps: 20 }, // Mountain Climbers
        ]
    },
    {
        id: 'beginner',
        name: 'Beginner Friendly',
        nameTH: 'สำหรับผู้เริ่มต้น',
        description: 'เหมาะสำหรับคนที่เพิ่งเริ่มออกกำลังกาย',
        duration: 15,
        difficulty: 'easy',
        icon: 'fa-star',
        exercises: [
            { exerciseId: 21, sets: 2, reps: 20 }, // Jumping Jacks
            { exerciseId: 10, sets: 2, reps: 10 }, // Squats
            { exerciseId: 1, sets: 2, reps: 8 },   // Push Ups
            { exerciseId: 16, sets: 2, reps: 15 }, // Crunches
            { exerciseId: 7, sets: 2, reps: 15 },  // Arm Circles
        ]
    },
    // ============ MIXED EQUIPMENT PLANS ============
    {
        id: 'dumbbell-combo',
        name: 'Dumbbell Combo',
        nameTH: 'ท่าผสมดัมเบล 💪',
        description: 'เน้นใช้อุปกรณ์ดัมเบลอย่างเดียวเพื่อเพิ่มความเข้มข้น',
        duration: 30,
        difficulty: 'medium',
        icon: 'fa-dumbbell',
        equipment: 'dumbbell',
        exercises: [
            { exerciseId: 32, sets: 3, reps: 15 },  // Dumbbell Goblet Squat
            { exerciseId: 26, sets: 3, reps: 12 },  // Dumbbell Bench Press
            { exerciseId: 31, sets: 3, reps: 12 },  // Dumbbell Lunges
            { exerciseId: 30, sets: 3, reps: 12 },  // Dumbbell Row
            { exerciseId: 27, sets: 3, reps: 12 },  // Dumbbell Shoulder Press
            { exerciseId: 34, sets: 3, reps: 12 },  // Dumbbell Fly
            { exerciseId: 28, sets: 3, reps: 12 },  // Dumbbell Curl
            { exerciseId: 29, sets: 3, reps: 12 },  // Dumbbell Tricep Extension
            { exerciseId: 33, sets: 3, reps: 12 },  // Dumbbell Lateral Raise
        ]
    },
    {
        id: 'total-mix',
        name: 'Total Body Mix',
        nameTH: 'รวมท่าทั้งตัว 🔥',
        description: 'ผสมท่าดัมเบล บาร์เบล และเคเบิ้ล (ไม่ใช้ท่าตัวเปล่า)',
        duration: 45,
        difficulty: 'hard',
        icon: 'fa-fire',
        equipment: 'mixed',
        exercises: [
            { exerciseId: 41, sets: 3, reps: 20 },  // Kettlebell Swing
            { exerciseId: 35, sets: 4, reps: 8 },   // Barbell Squat
            { exerciseId: 36, sets: 3, reps: 8 },   // Barbell Deadlift
            { exerciseId: 37, sets: 3, reps: 10 },  // Barbell Bench Press
            { exerciseId: 38, sets: 3, reps: 10 },  // Barbell Row
            { exerciseId: 39, sets: 3, reps: 10 },  // Barbell Overhead Press
            { exerciseId: 40, sets: 3, reps: 12 },  // Barbell Curl
            { exerciseId: 53, sets: 3, reps: 12 },  // Cable Row
            { exerciseId: 55, sets: 3, reps: 15 },  // Cable Crunch
        ]
    },
    {
        id: 'strength-circuit',
        name: 'Strength Circuit',
        nameTH: 'วงจรสร้างกล้าม 🏋️',
        description: 'เวียนฝึกสลับอุปกรณ์ ดัมเบล เคตเทิลเบล เคเบิ้ล',
        duration: 35,
        difficulty: 'medium',
        icon: 'fa-repeat',
        equipment: 'mixed',
        exercises: [
            { exerciseId: 41, sets: 3, reps: 20 },  // Kettlebell Swing
            { exerciseId: 32, sets: 3, reps: 15 },  // Dumbbell Goblet Squat
            { exerciseId: 27, sets: 3, reps: 12 },  // Dumbbell Shoulder Press
            { exerciseId: 30, sets: 3, reps: 12 },  // Dumbbell Row
            { exerciseId: 43, sets: 3, reps: 10 },  // Kettlebell Clean & Press
            { exerciseId: 31, sets: 3, reps: 12 },  // Dumbbell Lunges
            { exerciseId: 52, sets: 3, reps: 15 },  // Cable Tricep Pushdown
            { exerciseId: 53, sets: 3, reps: 12 },  // Cable Row
            { exerciseId: 28, sets: 3, reps: 12 },  // Dumbbell Curl
            { exerciseId: 55, sets: 3, reps: 20 },  // Cable Crunch
        ]
    },
    {
        id: 'home-gym',
        name: 'Home Gym Full',
        nameTH: 'ยิมที่บ้านครบชุด 🏠',
        description: 'ใช้ดัมเบลและยางยืด ฝึกครบทุกส่วนโดยไม่ง้อเครื่อง',
        duration: 35,
        difficulty: 'medium',
        icon: 'fa-house',
        equipment: 'mixed',
        exercises: [
            { exerciseId: 45, sets: 2, reps: 20 },  // Band Pull Apart
            { exerciseId: 47, sets: 3, reps: 15 },  // Band Squat
            { exerciseId: 32, sets: 3, reps: 12 },  // Dumbbell Goblet Squat
            { exerciseId: 26, sets: 3, reps: 12 },  // Dumbbell Bench Press
            { exerciseId: 48, sets: 3, reps: 15 },  // Band Lat Pulldown
            { exerciseId: 31, sets: 3, reps: 12 },  // Dumbbell Lunges
            { exerciseId: 49, sets: 3, reps: 15 },  // Band Face Pull
            { exerciseId: 46, sets: 3, reps: 15 },  // Band Bicep Curl
            { exerciseId: 29, sets: 3, reps: 12 },  // Dumbbell Tricep Extension
            { exerciseId: 50, sets: 3, reps: 20 },  // Band Glute Bridge
        ]
    }
];

// Current workout state
let currentWorkout = {
    plan: null,
    exercises: [],
    currentExerciseIndex: 0,
    currentSet: 1,
    startTime: null,
    totalTimer: null,
    restTimer: null,
    isPaused: false
};

// Render preset plans
function renderPresetPlans() {
    const container = document.getElementById('presetPlans');
    if (!container) return;

    container.innerHTML = PresetPlans.map(plan => `
        <div class="preset-plan" onclick="selectPlan('${plan.id}')">
            <h4><i class="fas ${plan.icon}"></i> ${plan.nameTH}</h4>
            <p>${plan.description}</p>
            <div class="plan-meta">
                <span><i class="fas fa-clock"></i> ${plan.duration} นาที</span>
                <span><i class="fas fa-dumbbell"></i> ${plan.exercises.length} ท่า</span>
            </div>
        </div>
    `).join('');
}

// Render user's custom plans
function renderMyPlans() {
    const container = document.getElementById('myPlans');
    if (!container) return;

    const myPlans = StorageManager.getMyPlans();

    if (myPlans.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1; text-align: center; padding: 20px;">
                <p>ยังไม่มีแผนที่สร้างเอง</p>
                <button class="btn btn-sm btn-outline" onclick="openModal('createPlanModal')">
                    <i class="fas fa-plus"></i> สร้างแผนใหม่
                </button>
            </div>
        `;
        return;
    }

    let html = myPlans.map(plan => `
        <div class="preset-plan" onclick="selectPlan(${plan.id})">
            <div class="plan-header-row" style="display: flex; justify-content: space-between; align-items: start;">
                <h4><i class="fas ${plan.icon}"></i> ${plan.nameTH}</h4>
                <button class="btn-icon delete-plan-btn" onclick="event.stopPropagation(); deleteMyPlan(${plan.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <p>${plan.description}</p>
            <div class="plan-meta">
                <span><i class="fas fa-clock"></i> ${plan.duration} นาที</span>
                <span><i class="fas fa-dumbbell"></i> ${plan.exercises.length} ท่า</span>
            </div>
        </div>
    `).join('');

    // Add "Create New" card at the end
    html += `
        <div class="preset-plan create-new-card" onclick="openModal('createPlanModal')" style="display: flex; flex-direction: column; align-items: center; justify-content: center; border: 2px dashed var(--border-color); cursor: pointer;">
            <i class="fas fa-plus-circle" style="font-size: 2rem; color: var(--primary); margin-bottom: 10px;"></i>
            <h4>สร้างแผนใหม่</h4>
        </div>
    `;

    container.innerHTML = html;
}

function deleteMyPlan(id) {
    if (confirm('คุณต้องการลบแผนนี้ใช่หรือไม่?')) {
        StorageManager.removePlan(id);
        renderMyPlans();
        showToast('ลบแผนเรียบร้อย', 'success');
    }
}

// Select a plan and start
function selectPlan(planId) {
    // Check preset plans first
    let plan = PresetPlans.find(p => p.id === planId);

    // If not found, check custom plans
    if (!plan) {
        const myPlans = StorageManager.getMyPlans();
        // Compare with both number (for custom) and string (just in case)
        plan = myPlans.find(p => p.id == planId);
    }

    if (plan) {
        startWorkout(plan);
    } else {
        console.error('Plan not found:', planId);
    }
}

// Start quick workout
function startQuickWorkout(type) {
    const plan = PresetPlans.find(p => p.id === type);
    if (plan) {
        startWorkout(plan);
    }
}

// Start workout
function startWorkout(plan) {
    currentWorkout = {
        plan: plan,
        exercises: plan.exercises.map(e => ({
            ...e,
            exercise: ExercisesDB.getById(e.exerciseId),
            completedSets: 0
        })),
        currentExerciseIndex: 0,
        currentSet: 1,
        startTime: Date.now(),
        totalTimer: null,
        restTimer: null,
        isPaused: false
    };

    // Show active workout view
    document.getElementById('workoutSelection').classList.add('hidden');
    document.getElementById('activeWorkout').classList.remove('hidden');
    document.getElementById('workoutComplete').classList.add('hidden');

    // Set workout name
    document.getElementById('activeWorkoutName').textContent = plan.nameTH;

    // Start timer
    startTotalTimer();

    // Speak start
    if (typeof speak === 'function') {
        speak(`เริ่มโปรแกรม ${plan.nameTH} ค่ะ`);
    }

    // Render current exercise
    renderCurrentExercise();
}

// Start total timer
function startTotalTimer() {
    currentWorkout.totalTimer = setInterval(() => {
        if (!currentWorkout.isPaused) {
            const elapsed = Date.now() - currentWorkout.startTime;
            const minutes = Math.floor(elapsed / 60000);
            const seconds = Math.floor((elapsed % 60000) / 1000);
            document.getElementById('totalTimer').textContent =
                `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        }
    }, 1000);
}

// Render current exercise
function renderCurrentExercise() {
    const workout = currentWorkout.exercises[currentWorkout.currentExerciseIndex];
    const exercise = workout.exercise;

    // Speak exercise info
    if (typeof speak === 'function') {
        const setInfo = `เซ็ตที่ ${currentWorkout.currentSet}`;
        speak(`${exercise.nameTH}. ${setInfo}ค่ะ`);
    }

    // Update progress
    document.getElementById('exerciseProgress').textContent =
        `${currentWorkout.currentExerciseIndex + 1}/${currentWorkout.exercises.length}`;

    // Update exercise info
    document.getElementById('currentExerciseName').textContent = exercise.nameTH;
    document.getElementById('currentExerciseTarget').textContent =
        workout.duration ?
            `${workout.duration} วินาที x ${workout.sets} เซ็ต` :
            `${workout.reps} ครั้ง x ${workout.sets} เซ็ต`;

    // Update image
    const imageEl = document.getElementById('exerciseImage');
    const iconFallback = document.getElementById('exerciseIconFallback');
    const iconEl = document.getElementById('exerciseIcon');

    // Map exercise names to image files
    const imageMap = {
        // Bodyweight - Push
        'Push Ups': 'push_ups.png',
        'Wide Push Ups': 'push_ups.png',
        'Diamond Push Ups': 'push_ups.png',
        'Pike Push Ups': 'push_ups.png',
        'Dips': 'dips.png',

        // Bodyweight - Pull
        'Pull Ups': 'pull_ups.png',
        'Chin Ups': 'pull_ups.png',

        // Bodyweight - Legs
        'Squats': 'squats.png',
        'Jump Squats': 'squats.png',
        'Wall Sit': 'squats.png',
        'Calf Raises': 'squats.png',
        'Lunges': 'lunges.png',
        'Step Ups': 'lunges.png',
        'Glute Bridge': 'lunges.png',

        // Bodyweight - Core
        'Plank': 'plank.png',
        'Side Plank': 'side_plank.png',
        'Crunches': 'crunches.png',
        'Bicycle Crunches': 'crunches.png',
        'Leg Raises': 'leg_raises.png',
        'Russian Twist': 'russian_twist.png',
        'Mountain Climbers': 'mountain_climbers.png',
        'Superman': 'plank.png',

        // Cardio
        'Jumping Jacks': 'jumping_jacks.png',
        'Burpees': 'burpees.png',
        'High Knees': 'jumping_jacks.png',

        // Dumbbell
        'Dumbbell Press': 'dumbbell_press.png',
        'Dumbbell Shoulder Press': 'dumbbell_press.png',
        'Dumbbell Curl': 'dumbbell_curl.png',
        'Dumbbell Tricep Extension': 'dumbbell_curl.png',
        'Dumbbell Row': 'dumbbell_row.png',
        'Dumbbell Lunges': 'lunges.png',
        'Dumbbell Lateral Raise': 'dumbbell_press.png',

        // Barbell
        'Barbell Squat': 'barbell_squat.png',
        'Deadlift': 'barbell_squat.png',
        'Bench Press': 'barbell_squat.png',
        'Barbell Row': 'dumbbell_row.png',
        'Overhead Press': 'dumbbell_press.png',
        'Barbell Curl': 'dumbbell_curl.png',

        // Kettlebell
        // Kettlebell
        'Kettlebell Swing': 'barbell_squat.png', // Fallback (Legs/Hips)
        'Kettlebell Goblet Squat': 'dumbbell_goblet_squat.png',
        'Kettlebell Clean & Press': 'dumbbell_press.png', // Fallback (Pressing)
        'Turkish Get Up': 'plank.png', // Fallback (Core/Stability)

        // Resistance Band
        'Band Pull Apart': 'dumbbell_row.png', // Fallback (Pulling)
        'Resistance Band Squat': 'squats.png',
        'Band Squat': 'squats.png',
        'Bicep Curl (Band)': 'dumbbell_curl.png',
        'Band Bicep Curl': 'dumbbell_curl.png',
        'Tricep Pushdown (Band)': 'dumbbell_curl.png', // Fallback (Arm isolation)
        'Shoulder Press (Band)': 'dumbbell_press.png',
        'Banded Side Steps': 'lunges.png', // Fallback (Legs)
        'Band Lat Pulldown': 'pull_ups.png', // Fallback (Vertical Pull)
        'Band Face Pull': 'dumbbell_row.png', // Fallback (Horizontal Pull)
        'Band Glute Bridge': 'lunges.png', // Fallback (Legs/Glutes)

        // Cable
        'Cable Fly': 'dumbbell_press.png', // Fallback (Chest)
        'Lat Pulldown': 'pull_ups.png',
        'Cable Row': 'dumbbell_row.png',
        'Tricep Pushdown': 'dumbbell_curl.png', // Keep curl (Arm isolation)
        'Cable Tricep Pushdown': 'dumbbell_curl.png',
        'Face Pull': 'dumbbell_row.png', // Fallback (Pulling)
        'Cable Lateral Raise': 'dumbbell_curl.png', // Fallback (Standing arm move, better than press)
        'Cable Crunch': 'crunches.png' // Fallback
    };

    const imageName = imageMap[exercise.name];
    if (imageName) {
        imageEl.src = `images/exercises/${imageName}`;
        imageEl.style.display = 'block';
        iconFallback.style.display = 'none';
    } else {
        // Try to match by partial name if exact match fails
        if (exercise.name.includes('Squat')) imageEl.src = 'images/exercises/squats.png';
        else if (exercise.name.includes('Press')) imageEl.src = 'images/exercises/dumbbell_press.png';
        else if (exercise.name.includes('Curl')) imageEl.src = 'images/exercises/dumbbell_curl.png';
        else if (exercise.name.includes('Extension')) imageEl.src = 'images/exercises/dumbbell_press.png';
        else if (exercise.name.includes('Lunge')) imageEl.src = 'images/exercises/lunges.png';
        else if (exercise.name.includes('Plank')) imageEl.src = 'images/exercises/plank.png';
        else {
            imageEl.style.display = 'none';
            iconFallback.style.display = 'flex';
            iconEl.className = `fas ${exercise.icon}`;
            return;
        }
        imageEl.style.display = 'block';
        iconFallback.style.display = 'none';
    }

    if (iconEl) {
        iconEl.className = `fas ${exercise.icon}`;
    }

    // Update instructions
    const instructionsEl = document.getElementById('exerciseInstructions');
    if (instructionsEl && exercise.instructions) {
        instructionsEl.innerHTML = exercise.instructions.map(step =>
            `<li>${step}</li>`
        ).join('');
    } else if (instructionsEl) {
        instructionsEl.innerHTML = '<li>ทำตามท่าที่แสดง</li>';
    }

    // Update muscles
    const musclesEl = document.getElementById('exerciseMuscles');
    if (musclesEl && exercise.muscles) {
        musclesEl.textContent = exercise.muscles.join(', ');
    }

    // Render sets tracker
    const setsTracker = document.getElementById('setsTracker');
    setsTracker.innerHTML = '';
    for (let i = 1; i <= workout.sets; i++) {
        const setDiv = document.createElement('div');
        setDiv.className = 'set-circle';
        if (i < currentWorkout.currentSet) {
            setDiv.classList.add('completed');
            setDiv.innerHTML = '<i class="fas fa-check"></i>';
        } else if (i === currentWorkout.currentSet) {
            setDiv.classList.add('current');
            setDiv.textContent = i;
        } else {
            setDiv.textContent = i;
        }
        setsTracker.appendChild(setDiv);
    }

    // Update up next
    const nextIndex = currentWorkout.currentExerciseIndex + 1;
    if (nextIndex < currentWorkout.exercises.length) {
        const nextExercise = currentWorkout.exercises[nextIndex].exercise;
        document.getElementById('upNextExercise').textContent = nextExercise.nameTH;
    } else {
        document.getElementById('upNextExercise').textContent = 'นี่คือท่าสุดท้าย!';
    }
}

// Complete a set
function completeSet() {
    const workout = currentWorkout.exercises[currentWorkout.currentExerciseIndex];

    workout.completedSets++;

    if (currentWorkout.currentSet < workout.sets) {
        // More sets to go, show rest timer
        currentWorkout.currentSet++;
        showRestTimer();
    } else {
        // All sets complete, move to next exercise
        nextExercise();
    }
}

// Show rest timer
function showRestTimer(duration = 60) {
    const restTimerEl = document.getElementById('restTimer');
    const countdownEl = document.getElementById('restCountdown');

    restTimerEl.classList.remove('hidden');
    let timeLeft = duration;
    countdownEl.textContent = timeLeft;

    // Speak rest
    if (typeof speak === 'function') {
        speak(`พัก ${duration} วินาทีค่ะ`);
    }

    currentWorkout.restTimer = setInterval(() => {
        timeLeft--;
        countdownEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            skipRest();
        }
    }, 1000);
}

// Skip rest
function skipRest() {
    clearInterval(currentWorkout.restTimer);
    document.getElementById('restTimer').classList.add('hidden');
    renderCurrentExercise();
}

// Next exercise
function nextExercise() {
    if (currentWorkout.currentExerciseIndex < currentWorkout.exercises.length - 1) {
        currentWorkout.currentExerciseIndex++;
        currentWorkout.currentSet = 1;
        renderCurrentExercise();
    } else {
        completeWorkout();
    }
}

// Previous exercise
function prevExercise() {
    if (currentWorkout.currentExerciseIndex > 0) {
        currentWorkout.currentExerciseIndex--;
        currentWorkout.currentSet = 1;
        renderCurrentExercise();
    }
}

// Complete workout
function completeWorkout() {
    clearInterval(currentWorkout.totalTimer);
    clearInterval(currentWorkout.restTimer);

    const elapsed = Date.now() - currentWorkout.startTime;
    const minutes = Math.floor(elapsed / 60000);
    const seconds = Math.floor((elapsed % 60000) / 1000);

    // Calculate calories
    let totalCalories = 0;
    currentWorkout.exercises.forEach(w => {
        const exercise = w.exercise;
        totalCalories += (exercise.calories || 5) * w.completedSets;
    });

    // Show complete screen
    document.getElementById('activeWorkout').classList.add('hidden');
    document.getElementById('workoutComplete').classList.remove('hidden');

    document.getElementById('completeDuration').textContent =
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    document.getElementById('completeCalories').textContent = totalCalories;
    document.getElementById('completeExercises').textContent = currentWorkout.exercises.length;

    // Save workout
    StorageManager.addWorkout({
        planId: currentWorkout.plan.id,
        planName: currentWorkout.plan.nameTH,
        duration: Math.round(elapsed / 60000),
        calories: totalCalories,
        exercises: currentWorkout.exercises.length
    });

    // Check achievements
    checkAchievements();
}

// End workout early
function endWorkout() {
    if (confirm('คุณแน่ใจหรือไม่ที่จะออกจากการออกกำลังกาย?')) {
        clearInterval(currentWorkout.totalTimer);
        clearInterval(currentWorkout.restTimer);

        document.getElementById('activeWorkout').classList.add('hidden');
        document.getElementById('workoutComplete').classList.add('hidden');
        document.getElementById('workoutSelection').classList.remove('hidden');
    }
}

// Finish and go back
function finishWorkout() {
    document.getElementById('workoutComplete').classList.add('hidden');
    document.getElementById('workoutSelection').classList.remove('hidden');
    navigateTo('dashboard');
    updateDashboard();
}

// Calendar functions
let currentCalendarMonth = new Date();

function renderCalendar() {
    const calendar = document.getElementById('calendar');
    const monthLabel = document.getElementById('currentMonth');
    if (!calendar || !monthLabel) return;

    const year = currentCalendarMonth.getFullYear();
    const month = currentCalendarMonth.getMonth();

    // Month label
    const monthNames = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
    monthLabel.textContent = `${monthNames[month]} ${year + 543}`;

    // Clear calendar
    calendar.innerHTML = '';

    // Day headers
    const dayHeaders = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    dayHeaders.forEach(day => {
        const header = document.createElement('div');
        header.className = 'calendar-header';
        header.textContent = day;
        calendar.appendChild(header);
    });

    // Get first day and days in month
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    // Get workout dates
    const workoutLog = StorageManager.getWorkoutLog();
    const workoutDates = workoutLog.map(w => new Date(w.date).toDateString());

    const today = new Date().toDateString();

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day other-month';
        dayEl.textContent = daysInPrevMonth - i;
        calendar.appendChild(dayEl);
    }

    // Current month days
    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';

        const dateStr = new Date(year, month, day).toDateString();

        if (dateStr === today) {
            dayEl.classList.add('today');
        }

        if (workoutDates.includes(dateStr)) {
            dayEl.classList.add('has-workout');
        }

        dayEl.textContent = day;
        calendar.appendChild(dayEl);
    }

    // Next month days
    const totalCells = calendar.children.length;
    const remainingCells = 42 - totalCells; // 6 rows * 7 days
    for (let i = 1; i <= remainingCells; i++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day other-month';
        dayEl.textContent = i;
        calendar.appendChild(dayEl);
    }
}

function prevMonth() {
    currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() - 1);
    renderCalendar();
}

function nextMonth() {
    currentCalendarMonth.setMonth(currentCalendarMonth.getMonth() + 1);
    renderCalendar();
}

// My Plans
function renderMyPlans() {
    const container = document.getElementById('myPlans');
    if (!container) return;

    const plans = StorageManager.getMyPlans();

    if (plans.length === 0) {
        container.innerHTML = '<p class="no-plans">ยังไม่มีแผนที่สร้างเอง</p>';
        return;
    }

    container.innerHTML = plans.map(plan => `
        <div class="preset-plan" onclick="startWorkout(${JSON.stringify(plan).replace(/"/g, '&quot;')})">
            <h4><i class="fas fa-folder"></i> ${plan.name}</h4>
            <div class="plan-meta">
                <span><i class="fas fa-dumbbell"></i> ${plan.exercises.length} ท่า</span>
                <button class="btn btn-sm btn-ghost" onclick="event.stopPropagation(); deletePlan(${plan.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function showCreatePlan() {
    renderExerciseSelector();
    openModal('createPlanModal');
}

function renderExerciseSelector() {
    const selector = document.getElementById('exerciseSelector');
    if (!selector) return;

    selector.innerHTML = ExercisesDB.getAll().map(ex => `
        <label class="exercise-select-item">
            <input type="checkbox" value="${ex.id}" onchange="updateSelectedExercises()">
            <span>${ex.nameTH} (${ex.categoryTH})</span>
        </label>
    `).join('');
}

function updateSelectedExercises() {
    const checkboxes = document.querySelectorAll('#exerciseSelector input:checked');
    const container = document.getElementById('selectedList');

    container.innerHTML = '';
    checkboxes.forEach(cb => {
        const exercise = ExercisesDB.getById(parseInt(cb.value));
        const tag = document.createElement('span');
        tag.className = 'selected-exercise-tag';
        tag.innerHTML = `
            ${exercise.nameTH}
            <button onclick="deselectExercise(${exercise.id})">×</button>
        `;
        container.appendChild(tag);
    });
}

function deselectExercise(id) {
    const checkbox = document.querySelector(`#exerciseSelector input[value="${id}"]`);
    if (checkbox) {
        checkbox.checked = false;
        updateSelectedExercises();
    }
}

function deletePlan(id) {
    if (confirm('ลบแผนนี้?')) {
        StorageManager.removePlan(id);
        renderMyPlans();
        showToast('ลบแผนแล้ว');
    }
}

// Initialize create plan form
function initCreatePlanForm() {
    const form = document.getElementById('createPlanForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('planName').value;
            const checkboxes = document.querySelectorAll('#exerciseSelector input:checked');

            if (checkboxes.length === 0) {
                showToast('กรุณาเลือกท่าออกกำลังกาย');
                return;
            }

            const exercises = Array.from(checkboxes).map(cb => {
                const exercise = ExercisesDB.getById(parseInt(cb.value));
                return {
                    exerciseId: exercise.id,
                    sets: exercise.sets,
                    reps: exercise.reps,
                    duration: exercise.duration
                };
            });

            const plan = {
                name: name,
                nameTH: name,
                exercises: exercises,
                icon: 'fa-folder'
            };

            StorageManager.addPlan(plan);
            closeModal('createPlanModal');
            renderMyPlans();
            showToast('สร้างแผนสำเร็จ!');
            form.reset();
            document.getElementById('selectedList').innerHTML = '';
        });
    }
}
