// ============================================
// Body Measurements Tracking
// ============================================

// Get measurements from storage
function getMeasurements() {
    const data = localStorage.getItem('fitcoach_measurements');
    return data ? JSON.parse(data) : [];
}

// Save measurements
function saveMeasurements(measurements) {
    localStorage.setItem('fitcoach_measurements', JSON.stringify(measurements));
}

// Log new measurements
function logMeasurement() {
    const modal = document.getElementById('measurementModal');
    if (modal) modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close measurement modal
function closeMeasurementModal() {
    const modal = document.getElementById('measurementModal');
    if (modal) modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Save measurement from form
function saveMeasurementForm(e) {
    if (e) e.preventDefault();

    const waist = parseFloat(document.getElementById('measureWaist')?.value) || 0;
    const chest = parseFloat(document.getElementById('measureChest')?.value) || 0;
    const arms = parseFloat(document.getElementById('measureArms')?.value) || 0;
    const thigh = parseFloat(document.getElementById('measureThigh')?.value) || 0;
    const hips = parseFloat(document.getElementById('measureHips')?.value) || 0;

    if (waist === 0 && chest === 0 && arms === 0 && thigh === 0 && hips === 0) {
        showToast('กรุณากรอกข้อมูลอย่างน้อย 1 รายการ', 'warning');
        return;
    }

    const measurements = getMeasurements();
    measurements.push({
        date: new Date().toISOString(),
        waist,
        chest,
        arms,
        thigh,
        hips
    });

    saveMeasurements(measurements);
    closeMeasurementModal();
    renderMeasurements();
    showToast('บันทึกสัดส่วนเรียบร้อย!', 'success');
}

// Render measurements history
function renderMeasurements() {
    const container = document.getElementById('measurementsContainer');
    if (!container) return;

    const measurements = getMeasurements();

    if (measurements.length === 0) {
        container.innerHTML = `
            <div class="empty-measurements">
                <i class="fas fa-ruler-combined"></i>
                <p>ยังไม่มีข้อมูลสัดส่วน</p>
                <button class="btn btn-primary" onclick="logMeasurement()">
                    <i class="fas fa-plus"></i> บันทึกครั้งแรก
                </button>
            </div>
        `;
        return;
    }

    const latest = measurements[measurements.length - 1];
    const first = measurements[0];

    // Calculate changes
    const changes = {
        waist: latest.waist - first.waist,
        chest: latest.chest - first.chest,
        arms: latest.arms - first.arms,
        thigh: latest.thigh - first.thigh,
        hips: latest.hips - first.hips
    };

    container.innerHTML = `
        <div class="measurements-summary">
            ${renderMeasureCard('เอว', latest.waist, changes.waist, 'fa-circle-notch', 'waist')}
            ${renderMeasureCard('หน้าอก', latest.chest, changes.chest, 'fa-vest', 'chest')}
            ${renderMeasureCard('แขน', latest.arms, changes.arms, 'fa-hand-fist', 'arms')}
            ${renderMeasureCard('ต้นขา', latest.thigh, changes.thigh, 'fa-shoe-prints', 'thigh')}
            ${renderMeasureCard('สะโพก', latest.hips, changes.hips, 'fa-circle', 'hips')}
        </div>
        <div class="measurements-chart">
            <canvas id="measurementsChart"></canvas>
        </div>
        <div class="measurements-history">
            <h4>ประวัติการวัด</h4>
            <div class="history-list">
                ${measurements.slice(-5).reverse().map(m => `
                    <div class="history-item">
                        <span class="date">${new Date(m.date).toLocaleDateString('th-TH')}</span>
                        <span class="values">
                            ${m.waist ? `เอว ${m.waist}` : ''}
                            ${m.chest ? `หน้าอก ${m.chest}` : ''}
                            ${m.arms ? `แขน ${m.arms}` : ''}
                        </span>
                    </div>
                `).join('')}
            </div>
        </div>
    `;

    // Render chart
    renderMeasurementsChart(measurements);
}

// Render single measurement card
function renderMeasureCard(label, value, change, icon, key) {
    if (!value) return '';

    const changeClass = change < 0 ? 'decrease' : change > 0 ? 'increase' : '';
    const changeIcon = change < 0 ? 'fa-arrow-down' : change > 0 ? 'fa-arrow-up' : 'fa-minus';

    return `
        <div class="measure-card ${key}">
            <i class="fas ${icon}"></i>
            <div class="measure-value">${value} <small>ซม.</small></div>
            <div class="measure-label">${label}</div>
            ${change !== 0 ? `
                <div class="measure-change ${changeClass}">
                    <i class="fas ${changeIcon}"></i> ${Math.abs(change).toFixed(1)}
                </div>
            ` : ''}
        </div>
    `;
}

// Render measurements chart
function renderMeasurementsChart(measurements) {
    const ctx = document.getElementById('measurementsChart');
    if (!ctx || measurements.length < 2) return;

    const labels = measurements.slice(-10).map(m =>
        new Date(m.date).toLocaleDateString('th-TH', { day: 'numeric', month: 'short' })
    );

    const datasets = [];

    if (measurements.some(m => m.waist)) {
        datasets.push({
            label: 'เอว',
            data: measurements.slice(-10).map(m => m.waist || null),
            borderColor: '#f97316',
            tension: 0.4,
            fill: false
        });
    }

    if (measurements.some(m => m.chest)) {
        datasets.push({
            label: 'หน้าอก',
            data: measurements.slice(-10).map(m => m.chest || null),
            borderColor: '#3b82f6',
            tension: 0.4,
            fill: false
        });
    }

    if (measurements.some(m => m.arms)) {
        datasets.push({
            label: 'แขน',
            data: measurements.slice(-10).map(m => m.arms || null),
            borderColor: '#10b981',
            tension: 0.4,
            fill: false
        });
    }

    new Chart(ctx, {
        type: 'line',
        data: { labels, datasets },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: 'var(--text-secondary)' }
                }
            },
            scales: {
                y: {
                    ticks: { color: 'var(--text-secondary)' },
                    grid: { color: 'var(--border-color)' }
                },
                x: {
                    ticks: { color: 'var(--text-secondary)' },
                    grid: { display: false }
                }
            }
        }
    });
}
