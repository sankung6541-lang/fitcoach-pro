// ============================================
// Workout Calendar
// ============================================

// Current calendar state
let calendarState = {
    currentDate: new Date(),
    selectedDate: null
};

// Initialize calendar
function initCalendar() {
    renderCalendar();
}

// Render calendar view
function renderCalendar() {
    const container = document.getElementById('calendarContainer');
    if (!container) return;

    const year = calendarState.currentDate.getFullYear();
    const month = calendarState.currentDate.getMonth();
    const workoutLog = StorageManager.getWorkoutLog();

    // Get workout dates for this month
    const workoutDates = {};
    workoutLog.forEach(w => {
        const date = new Date(w.date);
        if (date.getFullYear() === year && date.getMonth() === month) {
            const day = date.getDate();
            if (!workoutDates[day]) {
                workoutDates[day] = [];
            }
            workoutDates[day].push(w);
        }
    });

    // Month names in Thai
    const monthNames = [
        'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
        'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];

    const dayNames = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

    // First day of month and total days
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();

    // Generate calendar HTML
    let html = `
        <div class="calendar-header">
            <button class="cal-nav-btn" onclick="navigateCalendar(-1)">
                <i class="fas fa-chevron-left"></i>
            </button>
            <h3>${monthNames[month]} ${year + 543}</h3>
            <button class="cal-nav-btn" onclick="navigateCalendar(1)">
                <i class="fas fa-chevron-right"></i>
            </button>
        </div>
        <div class="calendar-grid">
            <div class="calendar-days-header">
                ${dayNames.map(d => `<span>${d}</span>`).join('')}
            </div>
            <div class="calendar-days">
    `;

    // Empty cells before first day
    for (let i = 0; i < firstDay; i++) {
        html += `<div class="calendar-day empty"></div>`;
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const isToday = today.getDate() === day &&
            today.getMonth() === month &&
            today.getFullYear() === year;
        const hasWorkout = workoutDates[day];
        const workoutCount = hasWorkout ? workoutDates[day].length : 0;

        html += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${hasWorkout ? 'has-workout' : ''}"
                 onclick="showDayDetail(${year}, ${month}, ${day})">
                <span>${day}</span>
                ${hasWorkout ? `<div class="workout-dot">${workoutCount > 1 ? workoutCount : ''}</div>` : ''}
            </div>
        `;
    }

    html += `
            </div>
        </div>
        <div class="calendar-legend">
            <span><span class="dot today-dot"></span> วันนี้</span>
            <span><span class="dot workout-dot-legend"></span> ออกกำลังกาย</span>
        </div>
        <div id="dayDetail" class="day-detail"></div>
    `;

    container.innerHTML = html;
}

// Navigate calendar months
function navigateCalendar(direction) {
    calendarState.currentDate.setMonth(calendarState.currentDate.getMonth() + direction);
    renderCalendar();
}

// Show day detail
function showDayDetail(year, month, day) {
    const detailContainer = document.getElementById('dayDetail');
    if (!detailContainer) return;

    const workoutLog = StorageManager.getWorkoutLog();
    const selectedDate = new Date(year, month, day);
    const dateStr = selectedDate.toDateString();

    const dayWorkouts = workoutLog.filter(w =>
        new Date(w.date).toDateString() === dateStr
    );

    if (dayWorkouts.length === 0) {
        detailContainer.innerHTML = `
            <div class="no-workout-day">
                <i class="fas fa-calendar-xmark"></i>
                <p>${day}/${month + 1}/${year + 543} - ไม่มีการออกกำลังกาย</p>
            </div>
        `;
    } else {
        detailContainer.innerHTML = `
            <div class="workout-day-detail">
                <h4><i class="fas fa-calendar-check"></i> ${day}/${month + 1}/${year + 543}</h4>
                <div class="day-workouts">
                    ${dayWorkouts.map(w => `
                        <div class="day-workout-item">
                            <div class="workout-info">
                                <span class="workout-name">${w.planName || 'ออกกำลังกาย'}</span>
                                <span class="workout-time">${new Date(w.date).toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' })}</span>
                            </div>
                            <div class="workout-stats">
                                <span><i class="fas fa-fire"></i> ${w.calories || 0} kcal</span>
                                <span><i class="fas fa-clock"></i> ${w.duration || 0} นาที</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    }

    detailContainer.classList.add('show');
}

// Get monthly workout summary
function getMonthlyWorkoutSummary() {
    const workoutLog = StorageManager.getWorkoutLog();
    const year = calendarState.currentDate.getFullYear();
    const month = calendarState.currentDate.getMonth();

    const monthWorkouts = workoutLog.filter(w => {
        const date = new Date(w.date);
        return date.getFullYear() === year && date.getMonth() === month;
    });

    return {
        total: monthWorkouts.length,
        calories: monthWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0),
        duration: monthWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0)
    };
}
