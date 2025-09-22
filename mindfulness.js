// JavaScript for Mindfulness Page
const breathingCircle = document.getElementById('breathing-circle');
const breathingText = document.getElementById('breathing-text');
const startBreathingBtn = document.getElementById('start-breathing');
const stopBreathingBtn = document.getElementById('stop-breathing');
const breathCount = document.getElementById('breath-count');
const sessionTime = document.getElementById('session-time');

const meditationMinutes = document.getElementById('meditation-minutes');
const meditationSeconds = document.getElementById('meditation-seconds');
const startMeditationBtn = document.getElementById('start-meditation');
const pauseMeditationBtn = document.getElementById('pause-meditation');
const resetMeditationBtn = document.getElementById('reset-meditation');
const timeOptions = document.querySelectorAll('.time-option');
const totalSessions = document.getElementById('total-sessions');
const totalTime = document.getElementById('total-time');

const soundCards = document.querySelectorAll('.sound-card');
const soundBtns = document.querySelectorAll('.sound-btn');
const volumeSliders = document.querySelectorAll('.volume-slider');

let breathingInterval;
let isBreathingActive = false;
let breathCounter = 0;
let sessionTimer;
let sessionSeconds = 0;
let isInhale = true;

let meditationInterval;
let isMeditationActive = false;
let isMeditationPaused = false;
let meditationTotalSeconds = 300;
let remainingSeconds = meditationTotalSeconds;

// Audio elements for ambient sounds
let rainAudio, forestAudio, wavesAudio, fireAudio;
let currentPlayingSound = null;

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// Initialize audio objects
function initializeSounds() {
    // Update these paths to match where your sound files are located
    rainAudio = new Audio('Music/rain-sound-188158.mp3');
    forestAudio = new Audio('Music/forest-ambience-296528.mp3');
    wavesAudio = new Audio('Music/ocean-waves-112906.mp3');
    fireAudio = new Audio('Music/fire-sound-334130.mp3');
    
    // Set all sounds to loop
    [rainAudio, forestAudio, wavesAudio, fireAudio].forEach(audio => {
        audio.loop = true;
    });
}

function loadMeditationStats() {
    const stats = JSON.parse(localStorage.getItem('meditationStats') || '{"sessions": 0, "totalTime": 0}');
    totalSessions.textContent = stats.sessions;
    totalTime.textContent = stats.totalTime;
}

function saveMeditationStats(sessions, time) {
    const stats = {
        sessions: parseInt(totalSessions.textContent) + sessions,
        totalTime: parseInt(totalTime.textContent) + time
    };
    localStorage.setItem('meditationStats', JSON.stringify(stats));
    loadMeditationStats();
}

function startBreathing() {
    isBreathingActive = true;
    startBreathingBtn.disabled = true;
    stopBreathingBtn.disabled = false;
    
    sessionTimer = setInterval(() => {
        sessionSeconds++;
        const minutes = Math.floor(sessionSeconds / 60);
        const seconds = sessionSeconds % 60;
        sessionTime.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }, 1000);

    breathingCycle();
}

function breathingCycle() {
    if (!isBreathingActive) return;
    
    if (isInhale) {
        breathingText.textContent = "Breathe In";
        breathingCircle.style.transform = "scale(1.2)";
        breathingCircle.style.backgroundColor = "#c8e6c9";
        
        setTimeout(() => {
            isInhale = false;
            breathingCycle();
        }, 4000);
    } else {
        breathingText.textContent = "Breathe Out";
        breathingCircle.style.transform = "scale(1)";
        breathingCircle.style.backgroundColor = "#e8f5e9";
        
        setTimeout(() => {
            isInhale = true;
            breathCounter++;
            breathCount.textContent = breathCounter;
            breathingCycle();
        }, 6000);
    }
}

function stopBreathing() {
    isBreathingActive = false;
    startBreathingBtn.disabled = false;
    stopBreathingBtn.disabled = true;
    
    clearInterval(sessionTimer);
    breathingCircle.style.transform = "scale(1)";
    breathingCircle.style.backgroundColor = "#e8f5e9";
    breathingText.textContent = "Breathe In";
}

function updateMeditationDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    
    meditationMinutes.textContent = minutes.toString().padStart(2, '0');
    meditationSeconds.textContent = seconds.toString().padStart(2, '0');
}

function startMeditation() {
    if (isMeditationActive && !isMeditationPaused) return;
    
    isMeditationActive = true;
    isMeditationPaused = false;
    startMeditationBtn.disabled = true;
    pauseMeditationBtn.disabled = false;
    
    if (remainingSeconds === meditationTotalSeconds) {
        saveMeditationStats(1, Math.floor(meditationTotalSeconds / 60));
    }
    
    meditationInterval = setInterval(() => {
        if (remainingSeconds > 0) {
            remainingSeconds--;
            updateMeditationDisplay();
        } else {
            clearInterval(meditationInterval);
            isMeditationActive = false;
            alert("Meditation session complete! 🧘‍♂️");
            resetMeditation();
        }
    }, 1000);
}

function pauseMeditation() {
    if (!isMeditationActive) return;
    
    if (isMeditationPaused) {
        isMeditationPaused = false;
        pauseMeditationBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
        startMeditation();
    } else {
        isMeditationPaused = true;
        clearInterval(meditationInterval);
        pauseMeditationBtn.innerHTML = '<i class="fas fa-play"></i> Resume';
    }
}

function resetMeditation() {
    clearInterval(meditationInterval);
    isMeditationActive = false;
    isMeditationPaused = false;
    remainingSeconds = meditationTotalSeconds;
    updateMeditationDisplay();
    startMeditationBtn.disabled = false;
    pauseMeditationBtn.disabled = true;
    pauseMeditationBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
}

// Function to toggle sound playback
function toggleSound(card) {
    const sound = card.dataset.sound;
    const btn = card.querySelector('.sound-btn');
    const slider = card.querySelector('.volume-slider');
    const volume = slider.value / 100;
    
    // Stop any currently playing sound
    if (currentPlayingSound && currentPlayingSound !== sound) {
        stopAllSounds();
        // Reset all buttons to play state
        document.querySelectorAll('.sound-btn.playing').forEach(playingBtn => {
            playingBtn.classList.remove('playing');
            playingBtn.innerHTML = '<i class="fas fa-play"></i>';
        });
    }
    
    let audio;
    switch(sound) {
        case 'rain':
            audio = rainAudio;
            break;
        case 'forest':
            audio = forestAudio;
            break;
        case 'waves':
            audio = wavesAudio;
            break;
        case 'fire':
            audio = fireAudio;
            break;
    }
    
    if (btn.classList.contains('playing')) {
        // Stop the sound
        btn.classList.remove('playing');
        btn.innerHTML = '<i class="fas fa-play"></i>';
        audio.pause();
        audio.currentTime = 0;
        currentPlayingSound = null;
        console.log(`Stopped ${sound} sound`);
    } else {
        // Play the sound
        btn.classList.add('playing');
        btn.innerHTML = '<i class="fas fa-stop"></i>';
        audio.volume = volume;
        audio.play().catch(error => {
            console.log("Audio play failed:", error);
            btn.classList.remove('playing');
            btn.innerHTML = '<i class="fas fa-play"></i>';
        });
        currentPlayingSound = sound;
        console.log(`Playing ${sound} sound at volume ${slider.value}%`);
    }
}

// Function to stop all sounds
function stopAllSounds() {
    [rainAudio, forestAudio, wavesAudio, fireAudio].forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
    });
    
    // Reset all buttons
    document.querySelectorAll('.sound-btn.playing').forEach(btn => {
        btn.classList.remove('playing');
        btn.innerHTML = '<i class="fas fa-play"></i>';
    });
    
    currentPlayingSound = null;
}

// Event listeners
startBreathingBtn.addEventListener('click', startBreathing);
stopBreathingBtn.addEventListener('click', stopBreathing);

startMeditationBtn.addEventListener('click', startMeditation);
pauseMeditationBtn.addEventListener('click', pauseMeditation);
resetMeditationBtn.addEventListener('click', resetMeditation);

timeOptions.forEach(option => {
    option.addEventListener('click', () => {
        timeOptions.forEach(opt => opt.classList.remove('active'));
        option.classList.add('active');
        
        const minutes = parseInt(option.dataset.minutes);
        meditationTotalSeconds = minutes * 60;
        remainingSeconds = meditationTotalSeconds;
        updateMeditationDisplay();
        resetMeditation();
    });
});

soundCards.forEach(card => {
    const btn = card.querySelector('.sound-btn');
    const slider = card.querySelector('.volume-slider');
    
    btn.addEventListener('click', () => toggleSound(card));
    
    slider.addEventListener('input', () => {
        const sound = card.dataset.sound;
        const volume = slider.value / 100;
        
        // Update volume of the currently playing sound if it's this one
        if (currentPlayingSound === sound) {
            let audio;
            switch(sound) {
                case 'rain':
                    audio = rainAudio;
                    break;
                case 'forest':
                    audio = forestAudio;
                    break;
                case 'waves':
                    audio = wavesAudio;
                    break;
                case 'fire':
                    audio = fireAudio;
                    break;
            }
            audio.volume = volume;
        }
        console.log(`Volume changed to ${slider.value}% for ${sound}`);
    });
});

// Initialize when the document is loaded
document.addEventListener('DOMContentLoaded', () => {
    loadMeditationStats();
    updateMeditationDisplay();
    timeOptions[0].classList.add('active');
    initializeSounds();
});