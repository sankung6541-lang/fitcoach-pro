// ============================================
// Main App Controller
// ============================================

// Motivation quotes
const motivationQuotes = [
    "ทุกก้าวเล็กๆ นำไปสู่เป้าหมายใหญ่",
    "วันนี้ยากกว่าเมื่อวาน แต่พรุ่งนี้จะง่ายขึ้น",
    "คุณแข็งแกร่งกว่าที่คิด",
    "ไม่มีทางลัด มีแต่ความพยายาม",
    "เริ่มจากจุดที่คุณยืนอยู่",
    "ความสำเร็จเริ่มจากการตัดสินใจลงมือทำ",
    "อย่ายอมแพ้ รางวัลรออยู่ข้างหน้า",
    "ร่างกายของคุณทำได้ ใจของคุณต้องเชื่อ",
    "วันนี้คือโอกาสใหม่ในการพัฒนาตัวเอง",
    "Pain is temporary, pride is forever",
    "ออกกำลังกายวันละนิด ชีวิตเปลี่ยน",
    "สุขภาพดี คือ รางวัลที่ยิ่งใหญ่ที่สุด"
];

// Badges
const allBadges = [
    { id: 'first_workout', name: 'ก้าวแรก', desc: 'ออกกำลังกายครั้งแรก', icon: 'fa-star' },
    { id: 'streak_3', name: 'สม่ำเสมอ', desc: '3 วันติดต่อกัน', icon: 'fa-fire' },
    { id: 'streak_7', name: 'นักสู้', desc: '7 วันติดต่อกัน', icon: 'fa-fire-flame-curved' },
    { id: 'streak_30', name: 'ไม่หยุดยั้ง', desc: '30 วันติดต่อกัน', icon: 'fa-bolt' },
    { id: 'burn_1000', name: 'เผาผลาญ', desc: 'เผาผลาญ 1,000 แคลอรี่', icon: 'fa-fire-alt' },
    { id: 'burn_5000', name: 'เตาเผา', desc: 'เผาผลาญ 5,000 แคลอรี่', icon: 'fa-volcano' },
    { id: 'workouts_10', name: 'มุ่งมั่น', desc: 'ออกกำลังกาย 10 ครั้ง', icon: 'fa-dumbbell' },
    { id: 'workouts_50', name: 'เจ้าของสนาม', desc: 'ออกกำลังกาย 50 ครั้ง', icon: 'fa-crown' },
    { id: 'early_bird', name: 'นกเช้า', desc: 'ออกกำลังกายก่อน 7 โมง', icon: 'fa-sun' },
    { id: 'night_owl', name: 'นกฮูก', desc: 'ออกกำลังกายหลัง 3 ทุ่ม', icon: 'fa-moon' },
    { id: 'all_categories', name: 'รอบด้าน', desc: 'ออกกำลังกายครบทุกหมวด', icon: 'fa-circle-check' },
    { id: 'weight_goal', name: 'บรรลุเป้าหมาย', desc: 'ถึงน้ำหนักเป้าหมาย', icon: 'fa-trophy' }
];

// Milestones
const milestones = [
    { id: 'workout_5', name: 'ออกกำลังกาย 5 ครั้ง', target: 5, type: 'workouts', icon: 'fa-dumbbell' },
    { id: 'workout_25', name: 'ออกกำลังกาย 25 ครั้ง', target: 25, type: 'workouts', icon: 'fa-dumbbell' },
    { id: 'workout_100', name: 'ออกกำลังกาย 100 ครั้ง', target: 100, type: 'workouts', icon: 'fa-dumbbell' },
    { id: 'burn_2500', name: 'เผาผลาญ 2,500 kcal', target: 2500, type: 'calories', icon: 'fa-fire' },
    { id: 'burn_10000', name: 'เผาผลาญ 10,000 kcal', target: 10000, type: 'calories', icon: 'fa-fire' },
    { id: 'hours_10', name: 'ออกกำลังกาย 10 ชม.', target: 600, type: 'time', icon: 'fa-clock' }
];

// Level system
const levels = [
    { level: 1, title: 'นักกีฬามือใหม่', exp: 0 },
    { level: 2, title: 'นักกีฬาหน้าใหม่', exp: 100 },
    { level: 3, title: 'นักกีฬาฝึกหัด', exp: 250 },
    { level: 4, title: 'นักกีฬาก้าวหน้า', exp: 500 },
    { level: 5, title: 'นักกีฬาเข้มแข็ง', exp: 1000 },
    { level: 6, title: 'นักกีฬาอึด', exp: 2000 },
    { level: 7, title: 'นักกีฬาเก่ง', exp: 3500 },
    { level: 8, title: 'นักกีฬาระดับกลาง', exp: 5000 },
    { level: 9, title: 'นักกีฬาชำนาญ', exp: 7500 },
    { level: 10, title: 'นักกีฬามืออาชีพ', exp: 10000 }
];

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initReminders();
    initChallenges();
    initTTS();
    initMusic();
    initNavigation();
    initProfile();
    initExerciseFilters();
    initCreatePlanForm();
    initWeightForm();
    updateDashboard();
    setRandomQuote();

    // Update date
    updateTodayDate();
});

// Navigation
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const page = item.dataset.page;
            navigateTo(page);
        });
    });

    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar on mobile when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 992) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
}

// Navigate to page
function navigateTo(pageName) {
    // Update nav active state
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
        if (item.dataset.page === pageName) {
            item.classList.add('active');
        }
    });

    // Show page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    const targetPage = document.getElementById(`page-${pageName}`);
    if (targetPage) {
        targetPage.classList.add('active');
    }

    // Update page title
    const titles = {
        'dashboard': 'แดชบอร์ด',
        'profile': 'โปรไฟล์',
        'workouts': 'แผนออกกำลังกาย',
        'exercises': 'คลังท่าออกกำลังกาย',
        'workout-mode': 'เริ่มออกกำลังกาย',
        'nutrition': 'โภชนาการ',
        'stats': 'สถิติ',
        'achievements': 'ความสำเร็จ'
    };

    document.getElementById('pageTitle').textContent = titles[pageName] || pageName;

    // Initialize page-specific content
    switch (pageName) {
        case 'exercises':
            renderExercises(ExercisesDB.getAll());
            break;
        case 'workouts':
            renderPresetPlans();
            renderMyPlans();
            renderCalendar();
            break;
        case 'nutrition':
            initNutrition();
            break;
        case 'stats':
            initStats();
            renderCalendar();
            renderMeasurements();
            if (typeof renderPhotoGallery === 'function') renderPhotoGallery();
            break;
        case 'achievements':
            renderAchievements();
            break;
        case 'workout-mode':
            renderPresetPlans();
            break;
    }

    // Close mobile sidebar
    document.getElementById('sidebar').classList.remove('open');
}

// Profile initialization
function initProfile() {
    const form = document.getElementById('profileForm');
    if (!form) return;

    // Load existing profile
    const profile = StorageManager.getProfile();

    if (profile.name) document.getElementById('inputName').value = profile.name;
    if (profile.age) document.getElementById('inputAge').value = profile.age;
    if (profile.gender) document.getElementById('inputGender').value = profile.gender;
    if (profile.height) document.getElementById('inputHeight').value = profile.height;
    if (profile.weight) document.getElementById('inputWeight').value = profile.weight;
    if (profile.targetWeight) document.getElementById('inputTargetWeight').value = profile.targetWeight;
    if (profile.goal) document.getElementById('inputGoal').value = profile.goal;
    if (profile.level) document.getElementById('inputLevel').value = profile.level;
    if (profile.activity) document.getElementById('inputActivity').value = profile.activity;

    updateProfileDisplay(profile);

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const updatedProfile = {
            ...profile,
            name: document.getElementById('inputName').value,
            age: parseInt(document.getElementById('inputAge').value) || null,
            gender: document.getElementById('inputGender').value,
            height: parseInt(document.getElementById('inputHeight').value) || null,
            weight: parseFloat(document.getElementById('inputWeight').value) || null,
            targetWeight: parseFloat(document.getElementById('inputTargetWeight').value) || null,
            goal: document.getElementById('inputGoal').value,
            level: document.getElementById('inputLevel').value,
            activity: document.getElementById('inputActivity').value
        };

        StorageManager.saveProfile(updatedProfile);
        updateProfileDisplay(updatedProfile);
        showToast('บันทึกโปรไฟล์แล้ว');
    });
}

// Update profile display
function updateProfileDisplay(profile) {
    // Update name displays
    if (profile.name) {
        document.getElementById('userName').textContent = profile.name;
        document.getElementById('profileName').textContent = profile.name;
    }

    // Calculate BMI
    if (profile.weight && profile.height) {
        const heightM = profile.height / 100;
        const bmi = (profile.weight / (heightM * heightM)).toFixed(1);
        document.getElementById('bmiValue').textContent = bmi;

        let status = '';
        if (bmi < 18.5) status = 'น้ำหนักน้อย';
        else if (bmi < 25) status = 'น้ำหนักปกติ';
        else if (bmi < 30) status = 'น้ำหนักเกิน';
        else status = 'อ้วน';

        document.getElementById('bmiStatus').textContent = status;
    }

    // Calculate TDEE
    const tdee = calculateTDEE(profile);
    document.getElementById('tdeeValue').textContent = tdee;

    // Calculate recommended calories
    const recommended = calculateTargetCalories(tdee, profile.goal);
    document.getElementById('recommendedCalories').textContent = recommended;

    const goalTexts = {
        'lose': 'สำหรับลดน้ำหนัก',
        'gain': 'สำหรับเพิ่มกล้ามเนื้อ',
        'maintain': 'สำหรับรักษาน้ำหนัก',
        'endurance': 'สำหรับเพิ่มความอึด'
    };
    document.getElementById('caloriesGoal').textContent =
        goalTexts[profile.goal] || 'ตามเป้าหมาย';

    // Update streak
    document.getElementById('streakCount').textContent = profile.streak || 0;
}

// Update dashboard
function updateDashboard() {
    const profile = StorageManager.getProfile();
    const workoutLog = StorageManager.getWorkoutLog();
    const today = new Date().toDateString();

    // Update name
    document.getElementById('userName').textContent = profile.name || 'นักกีฬา';

    // Today's workouts
    const todayWorkouts = workoutLog.filter(w =>
        new Date(w.date).toDateString() === today
    );

    // Stats
    const todayCalories = todayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);
    const todayTime = todayWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);

    document.getElementById('todayCalories').textContent = todayCalories;
    document.getElementById('todayTime').innerHTML = `${todayTime} <small>นาที</small>`;
    document.getElementById('totalWorkouts').textContent = profile.totalWorkouts || 0;

    // Weekly progress
    updateWeeklyProgress();

    // Recent activity
    updateRecentActivity();

    // Streak
    document.getElementById('streakCount').textContent = profile.streak || 0;

    // Today's workout recommendation
    if (typeof renderTodayRecommendation === 'function') {
        renderTodayRecommendation();
    }
}

// Update weekly progress
function updateWeeklyProgress() {
    const workoutLog = StorageManager.getWorkoutLog();
    const weekDays = document.getElementById('weekDays');
    if (!weekDays) return;

    const dayNames = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];
    const today = new Date();
    const currentDay = today.getDay();

    let completedDays = 0;
    let html = '';

    for (let i = 0; i < 7; i++) {
        const date = new Date();
        date.setDate(today.getDate() - (currentDay - i));
        const dateStr = date.toDateString();

        const hasWorkout = workoutLog.some(w =>
            new Date(w.date).toDateString() === dateStr
        );

        if (hasWorkout) completedDays++;

        const isToday = i === currentDay;
        const todayClass = isToday ? 'today' : '';
        const completedClass = hasWorkout ? 'completed' : '';

        html += `
            <div class="week-day">
                <span class="day-name">${dayNames[i]}</span>
                <div class="day-circle ${todayClass} ${completedClass}">
                    ${hasWorkout ? '<i class="fas fa-check"></i>' : date.getDate()}
                </div>
            </div>
        `;
    }

    weekDays.innerHTML = html;

    // Update progress bar
    const progressBar = document.getElementById('weeklyProgress');
    const progressText = document.getElementById('weeklyProgressText');
    if (progressBar) progressBar.style.width = `${(completedDays / 7) * 100}%`;
    if (progressText) progressText.textContent = completedDays;
}

// Update recent activity
function updateRecentActivity() {
    const container = document.getElementById('recentActivity');
    if (!container) return;

    const workoutLog = StorageManager.getWorkoutLog();
    const recent = workoutLog.slice(-5).reverse();

    if (recent.length === 0) {
        container.innerHTML = '<p class="no-activity">ยังไม่มีกิจกรรม</p>';
        return;
    }

    container.innerHTML = recent.map(activity => {
        const date = new Date(activity.date);
        const timeAgo = getTimeAgo(date);

        return `
            <div class="activity-item">
                <div class="activity-icon">
                    <i class="fas fa-dumbbell"></i>
                </div>
                <div class="activity-info">
                    <h4>${activity.planName || 'ออกกำลังกาย'}</h4>
                    <span>${timeAgo} • ${activity.duration || 0} นาที • ${activity.calories || 0} kcal</span>
                </div>
            </div>
        `;
    }).join('');
}

// Get time ago string
function getTimeAgo(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'เมื่อสักครู่';
    if (minutes < 60) return `${minutes} นาทีที่แล้ว`;
    if (hours < 24) return `${hours} ชั่วโมงที่แล้ว`;
    if (days < 7) return `${days} วันที่แล้ว`;

    return date.toLocaleDateString('th-TH');
}

// Update today date
function updateTodayDate() {
    const today = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    const dateStr = today.toLocaleDateString('th-TH', options);

    const badge = document.getElementById('todayDate');
    if (badge) badge.textContent = dateStr;
}

// Set random motivation quote
function setRandomQuote() {
    const quote = motivationQuotes[Math.floor(Math.random() * motivationQuotes.length)];
    const quoteEl = document.getElementById('motivationQuote');
    if (quoteEl) quoteEl.textContent = `"${quote}"`;
}

// Render achievements
function renderAchievements() {
    const profile = StorageManager.getProfile();
    const achievements = StorageManager.getAchievements();

    // Current streak
    document.getElementById('currentStreak').textContent = profile.streak || 0;

    // Streak motivation
    const streakMotivation = document.getElementById('streakMotivation');
    if (profile.streak === 0) {
        streakMotivation.textContent = 'เริ่มต้นสะสม Streak วันนี้!';
    } else if (profile.streak < 7) {
        streakMotivation.textContent = `อีก ${7 - profile.streak} วันจะครบ 1 สัปดาห์!`;
    } else if (profile.streak < 30) {
        streakMotivation.textContent = `อีก ${30 - profile.streak} วันจะครบ 1 เดือน!`;
    } else {
        streakMotivation.textContent = 'คุณเป็นตำนาน! ทำได้ดีมาก!';
    }

    // Badges
    renderBadges(achievements.badges);

    // Milestones
    renderMilestones(profile);

    // Level
    renderLevel(profile.exp || 0);
}

// Render badges
function renderBadges(unlockedBadges) {
    const container = document.getElementById('badgesGrid');
    if (!container) return;

    container.innerHTML = allBadges.map(badge => {
        const isUnlocked = unlockedBadges.includes(badge.id);
        return `
            <div class="badge-item ${isUnlocked ? '' : 'locked'}">
                <div class="badge-icon">
                    <i class="fas ${badge.icon}"></i>
                </div>
                <span class="badge-name">${badge.name}</span>
                <span class="badge-desc">${badge.desc}</span>
            </div>
        `;
    }).join('');
}

// Render milestones
function renderMilestones(profile) {
    const container = document.getElementById('milestones');
    if (!container) return;

    container.innerHTML = milestones.map(milestone => {
        let current = 0;
        switch (milestone.type) {
            case 'workouts':
                current = profile.totalWorkouts || 0;
                break;
            case 'calories':
                current = profile.totalCaloriesBurned || 0;
                break;
            case 'time':
                current = profile.totalWorkoutTime || 0;
                break;
        }

        const progress = Math.min((current / milestone.target) * 100, 100);
        const isCompleted = current >= milestone.target;

        return `
            <div class="milestone ${isCompleted ? 'completed' : ''}">
                <div class="milestone-icon">
                    <i class="fas ${milestone.icon}"></i>
                </div>
                <div class="milestone-info">
                    <h4>${milestone.name}</h4>
                    <p>${current.toLocaleString()} / ${milestone.target.toLocaleString()}</p>
                </div>
                <div class="milestone-progress">
                    <div class="milestone-progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
        `;
    }).join('');
}

// Render level
function renderLevel(exp) {
    let currentLevel = levels[0];
    let nextLevel = levels[1];

    for (let i = levels.length - 1; i >= 0; i--) {
        if (exp >= levels[i].exp) {
            currentLevel = levels[i];
            nextLevel = levels[i + 1] || levels[i];
            break;
        }
    }

    document.getElementById('currentLevel').textContent = `Lv.${currentLevel.level}`;
    document.getElementById('levelTitle').textContent = currentLevel.title;

    const expForNext = nextLevel.exp - currentLevel.exp;
    const expProgress = exp - currentLevel.exp;
    const progress = expForNext > 0 ? (expProgress / expForNext) * 100 : 100;

    document.getElementById('levelFill').style.width = `${progress}%`;
    document.getElementById('currentExp').textContent = exp;
    document.getElementById('nextLevelExp').textContent = nextLevel.exp;
}

// Check achievements after workout
function checkAchievements() {
    const profile = StorageManager.getProfile();
    const achievements = StorageManager.getAchievements();

    // First workout
    if (profile.totalWorkouts >= 1) {
        StorageManager.unlockBadge('first_workout');
    }

    // Streak badges
    if (profile.streak >= 3) StorageManager.unlockBadge('streak_3');
    if (profile.streak >= 7) StorageManager.unlockBadge('streak_7');
    if (profile.streak >= 30) StorageManager.unlockBadge('streak_30');

    // Calorie badges
    if (profile.totalCaloriesBurned >= 1000) StorageManager.unlockBadge('burn_1000');
    if (profile.totalCaloriesBurned >= 5000) StorageManager.unlockBadge('burn_5000');

    // Workout count badges
    if (profile.totalWorkouts >= 10) StorageManager.unlockBadge('workouts_10');
    if (profile.totalWorkouts >= 50) StorageManager.unlockBadge('workouts_50');

    // Time of day badges
    const hour = new Date().getHours();
    if (hour < 7) StorageManager.unlockBadge('early_bird');
    if (hour >= 21) StorageManager.unlockBadge('night_owl');

    // Update longest streak
    StorageManager.updateLongestStreak(profile.streak);
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Toast notification (Professional Version)
function showToast(message, type = 'success', title = null) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const icons = {
        success: 'fa-check-circle',
        error: 'fa-times-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };

    const titles = {
        success: 'สำเร็จ',
        error: 'ผิดพลาด',
        warning: 'คำเตือน',
        info: 'แจ้งเตือน'
    };

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${icons[type] || icons.success}"></i>
        <div class="toast-content">
            <div class="toast-title">${title || titles[type]}</div>
            <div class="toast-message">${message}</div>
        </div>
    `;

    container.appendChild(toast);

    // Remove after animation
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Quick toast shortcuts
function showSuccessToast(message, title) { showToast(message, 'success', title); }
function showErrorToast(message, title) { showToast(message, 'error', title); }
function showWarningToast(message, title) { showToast(message, 'warning', title); }
function showInfoToast(message, title) { showToast(message, 'info', title); }

// Confetti celebration for achievements
function spawnConfetti() {
    const colors = ['#10b981', '#3b82f6', '#f97316', '#eab308', '#a855f7', '#ef4444'];
    const container = document.body;

    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // ESC to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
        document.body.style.overflow = '';
    }
});

// ============================================
// Theme Toggle
// ============================================

function initTheme() {
    const savedTheme = localStorage.getItem('fitcoach_theme');
    if (savedTheme === 'light') {
        document.documentElement.classList.add('light');
        updateThemeIcon(true);
    }
}

function toggleTheme() {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem('fitcoach_theme', isLight ? 'light' : 'dark');
    updateThemeIcon(isLight);

    showToast(
        isLight ? 'เปลี่ยนเป็นธีมสว่าง' : 'เปลี่ยนเป็นธีมมืด',
        'success',
        'ธีม'
    );
}

function updateThemeIcon(isLight) {
    const icon = document.getElementById('themeIcon');
    if (icon) {
        icon.className = isLight ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// ============================================
// Data Backup & Restore
// ============================================

function exportData() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('fitcoach_')) {
            data[key] = localStorage.getItem(key);
        }
    }

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fitcoach_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('สำรองข้อมูลเรียบร้อย', 'success');
}

function triggerImport() {
    document.getElementById('importFile').click();
}

function importData(input) {
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        try {
            const data = JSON.parse(e.target.result);
            Object.keys(data).forEach(key => {
                if (key.startsWith('fitcoach_')) {
                    localStorage.setItem(key, data[key]);
                }
            });

            showToast('กู้คืนข้อมูลเรียบร้อย กำลังรีโหลด...', 'success');
            setTimeout(() => window.location.reload(), 1500);
        } catch (err) {
            showToast('ไฟล์ไม่ถูกต้อง ไม่สามารถกู้คืนข้อมูลได้', 'error');
            console.error(err);
        }
    };
    reader.readAsText(file);
    input.value = ''; // Reset input
}

// ============================================
// Workout Reminders
// ============================================

function initReminders() {
    const enabled = localStorage.getItem('fitcoach_reminder_enabled') === 'true';
    const time = localStorage.getItem('fitcoach_reminder_time') || '08:00';

    const toggle = document.getElementById('reminderToggle');
    const timeInput = document.getElementById('reminderTime');
    const timeGroup = document.getElementById('reminderTimeGroup');

    if (toggle) toggle.checked = enabled;
    if (timeInput) timeInput.value = time;
    if (timeGroup) timeGroup.style.display = enabled ? 'block' : 'none';

    if (enabled) {
        checkNotificationPermission();
        startReminderCheck();
    }
}

function toggleReminder(checkbox) {
    const enabled = checkbox.checked;
    localStorage.setItem('fitcoach_reminder_enabled', enabled);

    const timeGroup = document.getElementById('reminderTimeGroup');
    if (timeGroup) timeGroup.style.display = enabled ? 'block' : 'none';

    if (enabled) {
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                showToast('เปิดการแจ้งเตือนแล้ว', 'success');
                startReminderCheck();
            } else {
                showToast('กรุณาอนุญาตการแจ้งเตือน', 'warning');
                checkbox.checked = false;
                localStorage.setItem('fitcoach_reminder_enabled', false);
                if (timeGroup) timeGroup.style.display = 'none';
            }
        });
    } else {
        showToast('ปิดการแจ้งเตือนแล้ว', 'success');
    }
}

function saveReminderTime(input) {
    localStorage.setItem('fitcoach_reminder_time', input.value);
    showToast('บันทึกเวลาแจ้งเตือนแล้ว', 'success');
}

function checkNotificationPermission() {
    if (Notification.permission !== 'granted') {
        Notification.requestPermission();
    }
}

let reminderInterval;
function startReminderCheck() {
    if (reminderInterval) clearInterval(reminderInterval);

    reminderInterval = setInterval(() => {
        const enabled = localStorage.getItem('fitcoach_reminder_enabled') === 'true';
        if (!enabled) return;

        const time = localStorage.getItem('fitcoach_reminder_time') || '08:00';
        const now = new Date();
        const currentTime = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;

        if (currentTime === time && now.getSeconds() < 10) {
            showNotification('ได้เวลาออกกำลังกายแล้ว!', 'มาฟิตหุ่นกันเถอะ 💪');
        }
    }, 10000); // Check every 10 seconds
}

function showNotification(title, body) {
    if (Notification.permission === 'granted') {
        new Notification(title, {
            body: body,
            icon: 'images/icon.png'
        });
    }
}

// ============================================
// Custom Workout Builder
// ============================================

function initCreatePlanForm() {
    const form = document.getElementById('createPlanForm');
    const selector = document.getElementById('exerciseSelector');
    if (!form || !selector) return;

    // Load exercises from ExercisesDB (need to make sure ExercisesDB is available globally)
    // ExercisesDB is in exercises.js
    const allExercises = ExercisesDB.getAll();
    selector.innerHTML = allExercises.map(ex => `
        <div class="exercise-select-item" onclick="toggleExerciseSelection(${ex.id})">
            <input type="checkbox" id="ex-select-${ex.id}" value="${ex.id}">
            <label for="ex-select-${ex.id}">${ex.nameTH}</label>
        </div>
    `).join('');

    // Handle selection change
    selector.addEventListener('change', (e) => {
        if (e.target.type === 'checkbox') {
            updateSelectedExercises();
        }
    });

    form.addEventListener('submit', (evt) => {
        evt.preventDefault();
        saveCustomPlan();
    });
}

function toggleExerciseSelection(id) {
    const checkbox = document.getElementById(`ex-select-${id}`);
    if (checkbox) {
        checkbox.checked = !checkbox.checked;
        updateSelectedExercises();
    }
}

function updateSelectedExercises() {
    const container = document.getElementById('selectedList');
    const checked = document.querySelectorAll('#exerciseSelector input:checked');

    // We want to preserve existing values if possible
    const currentValues = {};
    document.querySelectorAll('.selected-exercise-item').forEach(item => {
        const id = item.dataset.id;
        const setsInput = item.querySelector('.sets-input');
        const repsInput = item.querySelector('.reps-input');
        if (setsInput && repsInput) {
            currentValues[id] = {
                sets: setsInput.value,
                reps: repsInput.value
            };
        }
    });

    container.innerHTML = Array.from(checked).map(input => {
        const id = input.value;
        const ex = ExercisesDB.getById(parseInt(id));
        const saved = currentValues[id] || { sets: 3, reps: 10 };

        return `
            <div class="selected-exercise-item" data-id="${id}" style="padding: 10px; background: var(--bg-hover); margin-bottom: 8px; border-radius: 8px;">
                <div style="font-weight: 500; margin-bottom: 5px;">${ex.nameTH}</div>
                <div class="ex-inputs" style="display: flex; gap: 10px;">
                    <label style="font-size: 0.9rem;">เซ็ต: <input type="number" class="sets-input" value="${saved.sets}" min="1" max="10" style="width: 50px; padding: 2px;"></label>
                    <label style="font-size: 0.9rem;">ครั้ง/วิ: <input type="number" class="reps-input" value="${saved.reps}" min="1" max="100" style="width: 60px; padding: 2px;"></label>
                </div>
            </div>
        `;
    }).join('');

    if (checked.length === 0) {
        container.innerHTML = '<p class="text-muted" style="text-align: center;">ยังไม่ได้เลือกท่าออกกำลังกาย</p>';
    }
}

function saveCustomPlan() {
    const nameInput = document.getElementById('planName');
    const name = nameInput.value;
    const selectedItems = document.querySelectorAll('.selected-exercise-item');

    if (selectedItems.length === 0) {
        showToast('กรุณาเลือกท่าออกกำลังกายอย่างน้อย 1 ท่า', 'warning');
        return;
    }

    const exercises = Array.from(selectedItems).map(item => ({
        exerciseId: parseInt(item.dataset.id),
        sets: parseInt(item.querySelector('.sets-input').value),
        reps: parseInt(item.querySelector('.reps-input').value)
    }));

    const duration = exercises.length * 5; // Estimate 5 mins per exercise including rest

    const newPlan = {
        name: name,
        nameTH: name,
        description: 'แผนที่คุณสร้างเอง',
        duration: duration,
        difficulty: 'medium',
        icon: 'fa-user-edit',
        exercises: exercises,
        isCustom: true
    };

    StorageManager.addPlan(newPlan);

    // Close modal and reset
    closeModal('createPlanModal');
    nameInput.value = '';
    document.querySelectorAll('#exerciseSelector input').forEach(box => box.checked = false);
    updateSelectedExercises();

    showToast('บันทึกแผนออกกำลังกายเรียบร้อย', 'success');

    // Refresh list if on workouts page
    if (typeof renderMyPlans === 'function') {
        renderMyPlans();
    }
}

// ============================================
// Challenges (Weekly)
// ============================================

function initChallenges() {
    const challenge = {
        id: 'burn_2000',
        name: 'เบิร์นแคลอรี่มาราธอน',
        desc: 'เผาผลาญแคลอรี่รวม 2,000 kcal ในสัปดาห์นี้',
        target: 2000,
        unit: 'kcal',
        icon: 'fa-fire-alt',
        reward: 500,
        type: 'calories'
    };

    // Check progress
    const profile = StorageManager.getProfile();
    const workoutLog = StorageManager.getWorkoutLog();
    const now = new Date();
    // Get start of week (Sunday)
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    startOfWeek.setHours(0, 0, 0, 0);

    const weeklyWorkouts = workoutLog.filter(w => new Date(w.date) >= startOfWeek);
    const weeklyCalories = weeklyWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);

    const current = weeklyCalories;
    const progress = Math.min((current / challenge.target) * 100, 100);

    // Update UI
    const nameEl = document.getElementById('challengeName');
    const descEl = document.getElementById('challengeDesc');
    const currentEl = document.getElementById('challengeCurrent');
    const targetEl = document.getElementById('challengeTarget');
    const fillEl = document.getElementById('challengeFill');
    const iconEl = document.getElementById('challengeIcon');
    const claimBtn = document.getElementById('claimRewardBtn');

    if (nameEl) nameEl.textContent = challenge.name;
    if (descEl) descEl.textContent = challenge.desc;
    if (currentEl) currentEl.textContent = current;
    if (targetEl) targetEl.textContent = challenge.target;
    if (fillEl) fillEl.style.width = `${progress}%`;
    if (iconEl) iconEl.className = `fas ${challenge.icon}`;

    // Check if claimed
    const year = startOfWeek.getFullYear();
    const month = startOfWeek.getMonth();
    const day = startOfWeek.getDate();
    const dateKey = `${year}-${month}-${day}`;
    const claimed = localStorage.getItem(`challenge_claimed_${challenge.id}_${dateKey}`);

    if (progress >= 100 && !claimed) {
        if (claimBtn) {
            claimBtn.disabled = false;
            claimBtn.onclick = () => claimChallengeReward(challenge, dateKey);
        }
    } else if (claimed) {
        if (claimBtn) {
            claimBtn.disabled = true;
            claimBtn.innerHTML = '<i class="fas fa-check"></i> รับแล้ว';
        }
    }
}

function claimChallengeReward(challenge, dateKey) {
    const profile = StorageManager.getProfile();
    profile.exp += challenge.reward;
    StorageManager.saveProfile(profile);

    localStorage.setItem(`challenge_claimed_${challenge.id}_${dateKey}`, 'true');

    showToast(`ยินดีด้วย! คุณได้รับ ${challenge.reward} XP`, 'success');
    spawnConfetti();

    const claimBtn = document.getElementById('claimRewardBtn');
    if (claimBtn) {
        claimBtn.disabled = true;
        claimBtn.innerHTML = '<i class="fas fa-check"></i> รับแล้ว';
    }

    updateProfileDisplay(profile);
}

// ============================================
// Text-to-Speech (TTS)
// ============================================

let ttsEnabled = false;

function initTTS() {
    const saved = localStorage.getItem('fitcoach_tts_enabled');
    // Default to true if not set, else follow saved value
    ttsEnabled = saved === null ? true : (saved === 'true');

    // Default off for this demo unless explicitly enabled by user
    if (saved === null) {
        ttsEnabled = false;
        localStorage.setItem('fitcoach_tts_enabled', false);
    }

    const toggle = document.getElementById('voiceToggle');
    if (toggle) {
        toggle.checked = ttsEnabled;
    }

    // Warm up synth and load voices
    if (window.speechSynthesis) {
        window.speechSynthesis.getVoices();
        if (window.speechSynthesis.onvoiceschanged !== undefined) {
            window.speechSynthesis.onvoiceschanged = () => {
                window.speechSynthesis.getVoices();
            };
        }
    }
}

function toggleTTS(checkbox) {
    ttsEnabled = checkbox.checked;
    localStorage.setItem('fitcoach_tts_enabled', ttsEnabled);
    if (ttsEnabled) {
        speak('เปิดเสียงบอกท่าแล้ว');
    } else {
        window.speechSynthesis.cancel();
    }
}

function speak(text) {
    if (!ttsEnabled || !text || !window.speechSynthesis) return;

    // Cancel previous
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'th-TH';
    utterance.rate = 1.0;

    // Try to find Thai voice
    const voices = window.speechSynthesis.getVoices();
    const thaiVoice = voices.find(v => v.lang.includes('th'));
    if (thaiVoice) {
        utterance.voice = thaiVoice;
    }

    window.speechSynthesis.speak(utterance);
}
