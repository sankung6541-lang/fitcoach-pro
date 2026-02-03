// ============================================
// Stats & Charts Module
// ============================================

// Chart instances
let weightChart = null;
let workoutChart = null;
let caloriesChart = null;

// Initialize stats page
function initStats() {
    renderWeightChart();
    renderWorkoutChart();
    renderCaloriesChart();
    updateSummaryStats();
}

// Render weight chart
function renderWeightChart() {
    const ctx = document.getElementById('weightChart');
    if (!ctx) return;

    const weightLog = StorageManager.getWeightLog();

    // Get last 30 entries or all if less
    const data = weightLog.slice(-30);

    const labels = data.map(entry => {
        const date = new Date(entry.date);
        return `${date.getDate()}/${date.getMonth() + 1}`;
    });

    const weights = data.map(entry => entry.weight);

    if (weightChart) {
        weightChart.destroy();
    }

    weightChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels.length > 0 ? labels : ['ยังไม่มีข้อมูล'],
            datasets: [{
                label: 'น้ำหนัก (กก.)',
                data: weights.length > 0 ? weights : [0],
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#10b981'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                }
            }
        }
    });
}

// Render workout chart (last 7 days)
function renderWorkoutChart() {
    const ctx = document.getElementById('workoutChart');
    if (!ctx) return;

    const workoutLog = StorageManager.getWorkoutLog();

    // Get last 7 days
    const days = [];
    const durations = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();

        const dayWorkouts = workoutLog.filter(w =>
            new Date(w.date).toDateString() === dateStr
        );

        const totalDuration = dayWorkouts.reduce((sum, w) => sum + (w.duration || 0), 0);

        days.push(['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][date.getDay()]);
        durations.push(totalDuration);
    }

    if (workoutChart) {
        workoutChart.destroy();
    }

    workoutChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: days,
            datasets: [{
                label: 'นาที',
                data: durations,
                backgroundColor: 'rgba(59, 130, 246, 0.8)',
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// Render calories chart (last 7 days)
function renderCaloriesChart() {
    const ctx = document.getElementById('caloriesChart');
    if (!ctx) return;

    const foodLog = StorageManager.getFoodLog();
    const workoutLog = StorageManager.getWorkoutLog();

    // Get last 7 days
    const days = [];
    const consumed = [];
    const burned = [];

    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();

        // Food consumed
        const dayFood = foodLog.filter(f =>
            new Date(f.date).toDateString() === dateStr
        );
        const totalConsumed = dayFood.reduce((sum, f) => sum + (f.calories || 0), 0);

        // Calories burned
        const dayWorkouts = workoutLog.filter(w =>
            new Date(w.date).toDateString() === dateStr
        );
        const totalBurned = dayWorkouts.reduce((sum, w) => sum + (w.calories || 0), 0);

        days.push(['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'][date.getDay()]);
        consumed.push(totalConsumed);
        burned.push(totalBurned);
    }

    if (caloriesChart) {
        caloriesChart.destroy();
    }

    caloriesChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: days,
            datasets: [
                {
                    label: 'ได้รับ',
                    data: consumed,
                    borderColor: '#f97316',
                    backgroundColor: 'rgba(249, 115, 22, 0.1)',
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'เผาผลาญ',
                    data: burned,
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: true,
                    position: 'top',
                    labels: {
                        color: '#94a3b8'
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: '#94a3b8'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// Update summary stats
function updateSummaryStats() {
    const profile = StorageManager.getProfile();
    const workoutLog = StorageManager.getWorkoutLog();
    const achievements = StorageManager.getAchievements();

    // Total workout days (unique dates)
    const uniqueDates = new Set(
        workoutLog.map(w => new Date(w.date).toDateString())
    );
    document.getElementById('totalWorkoutDays').textContent = uniqueDates.size;

    // Total calories burned
    const totalCalories = workoutLog.reduce((sum, w) => sum + (w.calories || 0), 0);
    document.getElementById('totalCaloriesBurned').textContent =
        totalCalories.toLocaleString();

    // Total workout time (in hours)
    const totalMinutes = workoutLog.reduce((sum, w) => sum + (w.duration || 0), 0);
    const totalHours = (totalMinutes / 60).toFixed(1);
    document.getElementById('totalWorkoutTime').textContent = totalHours;

    // Longest streak
    document.getElementById('longestStreak').textContent =
        achievements.longestStreak || 0;
}

// Log weight
function logWeight() {
    openModal('weightModal');
}

// Initialize weight form
function initWeightForm() {
    const form = document.getElementById('weightForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const weight = document.getElementById('newWeight').value;
            if (weight) {
                StorageManager.addWeight(weight);

                // Update profile current weight
                const profile = StorageManager.getProfile();
                profile.weight = parseFloat(weight);
                StorageManager.saveProfile(profile);

                closeModal('weightModal');
                form.reset();

                // Refresh charts
                renderWeightChart();

                showToast('บันทึกน้ำหนักแล้ว');
            }
        });
    }
}
