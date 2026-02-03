// ============================================
// Progress Photos Manager
// ============================================

const MAX_PHOTO_WIDTH = 800;

function initPhotos() {
    renderPhotoGallery();
}

function triggerPhotoUpload() {
    document.getElementById('photoInput').click();
}

function handlePhotoUpload(input) {
    if (input.files && input.files[0]) {
        const file = input.files[0];

        // Show loading
        showToast('กำลังประมวลผลรูป...', 'info');

        const reader = new FileReader();
        reader.onload = function (e) {
            const img = new Image();
            img.onload = function () {
                // Resize image
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                // Keep aspect ratio
                if (width > MAX_PHOTO_WIDTH) {
                    height *= MAX_PHOTO_WIDTH / width;
                    width = MAX_PHOTO_WIDTH;
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const base64 = canvas.toDataURL('image/jpeg', 0.8);
                savePhoto(base64);
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    }
    input.value = ''; // Reset
}

function savePhoto(base64) {
    const photos = getPhotos();
    photos.push({
        id: Date.now(),
        date: new Date().toISOString(),
        image: base64
    });

    try {
        localStorage.setItem('fitcoach_photos', JSON.stringify(photos));
        renderPhotoGallery();
        showToast('บันทึกรูปเรียบร้อย', 'success');
    } catch (e) {
        showToast('พื้นที่จัดเก็บเต็ม ไม่สามารถบันทึกรูปได้', 'error');
        console.error(e);
    }
}

function getPhotos() {
    try {
        return JSON.parse(localStorage.getItem('fitcoach_photos')) || [];
    } catch (e) {
        console.error('Error reading photos', e);
        return [];
    }
}

function deletePhoto(id) {
    if (confirm('ต้องการลบรูปนี้ใช่หรือไม่?')) {
        const photos = getPhotos().filter(p => p.id !== id);
        try {
            localStorage.setItem('fitcoach_photos', JSON.stringify(photos));
            renderPhotoGallery();
            showToast('ลบรูปเรียบร้อย', 'success');
        } catch (e) {
            showToast('ผิดพลาดในการลบรูป', 'error');
        }
    }
}

function renderPhotoGallery() {
    const container = document.getElementById('photoGallery');
    if (!container) return;

    // Check if we are on stats page (container exists)

    const photos = getPhotos().sort((a, b) => new Date(b.date) - new Date(a.date));

    if (photos.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="padding: 20px 0; text-align: center; grid-column: 1 / -1;">
                <i class="fas fa-images" style="font-size: 2rem; color: var(--text-muted); margin-bottom: 10px;"></i>
                <p style="color: var(--text-muted);">บันทึกรูปเพื่อดูความเปลี่ยนแปลง</p>
            </div>
        `;
        return;
    }

    container.innerHTML = photos.map(photo => `
        <div class="photo-item" onclick="viewPhoto('${photo.image}', '${photo.date}')">
            <img src="${photo.image}" alt="Progress Photo">
            <div class="photo-date">${new Date(photo.date).toLocaleDateString('th-TH')}</div>
            <button class="photo-delete" onclick="event.stopPropagation(); deletePhoto(${photo.id})">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `).join('');
}

function viewPhoto(src, date) {
    // Check if viewer exists
    let viewer = document.getElementById('photoViewerModal');
    if (!viewer) {
        viewer = document.createElement('div');
        viewer.id = 'photoViewerModal';
        viewer.className = 'modal';
        viewer.innerHTML = `
            <div class="modal-overlay" onclick="closeModal('photoViewerModal')"></div>
            <div class="modal-content" style="padding: 0; background: transparent; box-shadow: none; width: auto; max-width: 90%; display: flex; justify-content: center; position: relative;">
                <img id="viewerImage" src="" style="max-width: 100%; max-height: 80vh; border-radius: 8px; object-fit: contain;">
                <button class="modal-close" onclick="closeModal('photoViewerModal')" style="background: white; width: 30px; height: 30px; border-radius: 50%; position: absolute; top: -15px; right: -15px; opacity: 1;">
                    <i class="fas fa-times" style="font-size: 1rem; color: #333;"></i>
                </button>
            </div>
        `;
        document.body.appendChild(viewer);
    }

    const imgEl = document.getElementById('viewerImage');
    if (imgEl) imgEl.src = src;

    // Add active class manually or use openModal from app.js if valid
    // openModal expects modalId. logic in app.js: document.getElementById(modalId).classList.add('active');

    // Just ensuring openModal is available globally. It is in app.js.
    if (typeof openModal === 'function') {
        openModal('photoViewerModal');
    } else {
        viewer.classList.add('active');
    }
}
