// ============================================
// Music Player Logic
// ============================================

let isPlaying = false;
let currentTrackIndex = 0;

// Using Pixabay royalty free music for demo
const playlist = [
    { title: 'Motivation Mix', url: 'https://cdn.pixabay.com/audio/2022/01/18/audio_d0a13f69d2.mp3' },
    { title: 'Energy Boost', url: 'https://cdn.pixabay.com/audio/2021/11/25/audio_91b74e0d79.mp3' },
    { title: 'Cool Down', url: 'https://cdn.pixabay.com/audio/2021/11/24/audio_c03338575a.mp3' }
];

let audio = new Audio();

function initMusic() {
    if (playlist.length > 0) {
        audio.src = playlist[currentTrackIndex].url;
        audio.addEventListener('ended', nextTrack);
        updatePlayerUI();
    }
}

function toggleMusicPlayer() {
    const player = document.getElementById('musicPlayer');
    if (player) {
        player.classList.toggle('minimized');
    }
}

function togglePlay() {
    if (isPlaying) {
        audio.pause();
    } else {
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise.then(_ => {
                // Playback started
            })
                .catch(error => {
                    console.error(error);
                    showToast('ไม่สามารถเล่นเพลงได้ (อาจติดปัญหา Network)', 'error');
                    isPlaying = false;
                    updatePlayerUI();
                });
        }
    }
    isPlaying = !audio.paused;
    updatePlayerUI();
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % playlist.length;
    loadTrack();
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
    loadTrack();
}

function loadTrack() {
    audio.src = playlist[currentTrackIndex].url;
    if (isPlaying) {
        audio.play().catch(e => console.error(e));
    }
    updatePlayerUI();
}

function updatePlayerUI() {
    const trackName = document.getElementById('trackName');
    if (trackName) trackName.textContent = playlist[currentTrackIndex].title;

    const playIcon = document.getElementById('playIcon');
    if (playIcon) playIcon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';

    // Animate badge
    const toggleBtn = document.querySelector('.music-toggle');
    if (toggleBtn) {
        if (isPlaying) {
            toggleBtn.style.animation = 'pulse 2s infinite';
        } else {
            toggleBtn.style.animation = 'none';
        }
    }
}
