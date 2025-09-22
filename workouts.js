// DOM elements
const workoutForm = document.getElementById('workout-form');
const exercisesContainer = document.getElementById('exercises-container');
const workoutDuration = document.getElementById('workout-duration');
const exerciseCount = document.getElementById('exercise-count');
const workoutFocus = document.getElementById('workout-focus');
const saveWorkoutBtn = document.getElementById('save-workout');
const startWorkoutBtn = document.getElementById('start-workout');
const timerModal = document.getElementById('timer-modal');
const closeTimer = document.getElementById('close-timer');
const timerMinutes = document.getElementById('timer-minutes');
const timerSeconds = document.getElementById('timer-seconds');
const pauseTimerBtn = document.getElementById('pause-timer');
const resetTimerBtn = document.getElementById('reset-timer');
const currentExerciseName = document.getElementById('current-exercise-name');
const currentExerciseDuration = document.getElementById('current-exercise-duration');

// Exercise database
const exercises = {
    fullBody: [
        { name: "Jumping Jacks", duration: 60, equipment: "none", icon: "fas fa-running" },
        { name: "Push-Ups", duration: 45, equipment: "none", icon: "fas fa-hands" },
        { name: "Bodyweight Squats", duration: 60, equipment: "none", icon: "fas fa-user" },
        { name: "Plank", duration: 45, equipment: "none", icon: "fas fa-stopwatch" },
        { name: "Lunges", duration: 60, equipment: "none", icon: "fas fa-walking" },
        { name: "Mountain Climbers", duration: 45, equipment: "none", icon: "fas fa-mountain" }
    ],
    arms: [
        { name: "Push-Ups", duration: 45, equipment: "none", icon: "fas fa-hands" },
        { name: "Tricep Dips", duration: 45, equipment: "none", icon: "fas fa-chair" },
        { name: "Arm Circles", duration: 60, equipment: "none", icon: "fas fa-circle" },
        { name: "Dumbbell Curls", duration: 45, equipment: "dumbbells", icon: "fas fa-weight-hanging" },
        { name: "Overhead Press", duration: 45, equipment: "dumbbells", icon: "fas fa-hand-holding" }
    ],
    legs: [
        { name: "Squats", duration: 60, equipment: "none", icon: "fas fa-user" },
        { name: "Lunges", duration: 60, equipment: "none", icon: "fas fa-walking" },
        { name: "Calf Raises", duration: 45, equipment: "none", icon: "fas fa-arrow-up" },
        { name: "Glute Bridges", duration: 45, equipment: "none", icon: "fas fa-archway" },
        { name: "Dumbbell Squats", duration: 60, equipment: "dumbbells", icon: "fas fa-weight-hanging" }
    ],
    core: [
        { name: "Plank", duration: 45, equipment: "none", icon: "fas fa-stopwatch" },
        { name: "Russian Twists", duration: 60, equipment: "none", icon: "fas fa-sync" },
        { name: "Bicycle Crunches", duration: 60, equipment: "none", icon: "fas fa-bicycle" },
        { name: "Leg Raises", duration: 45, equipment: "none", icon: "fas fa-arrow-up" },
        { name: "Mountain Climbers", duration: 45, equipment: "none", icon: "fas fa-mountain" }
    ],
    chest: [
        { name: "Push-Ups", duration: 45, equipment: "none", icon: "fas fa-hands" },
        { name: "Wide Push-Ups", duration: 45, equipment: "none", icon: "fas fa-arrows-alt-h" },
        { name: "Dumbbell Press", duration: 45, equipment: "dumbbells", icon: "fas fa-weight-hanging" },
        { name: "Chest Flyes", duration: 45, equipment: "dumbbells", icon: "fas fa-expand-arrows-alt" }
    ],
    back: [
        { name: "Superman", duration: 45, equipment: "none", icon: "fas fa-running" },
        { name: "Bird-Dog", duration: 45, equipment: "none", icon: "fas fa-paw" },
        { name: "Dumbbell Rows", duration: 45, equipment: "dumbbells", icon: "fas fa-weight-hanging" },
        { name: "Resistance Band Pulls", duration: 45, equipment: "resistance-band", icon: "fas fa-compress-arrows-alt" }
    ],
    shoulders: [
        { name: "Arm Circles", duration: 60, equipment: "none", icon: "fas fa-circle" },
        { name: "Shoulder Press", duration: 45, equipment: "dumbbells", icon: "fas fa-hand-holding" },
        { name: "Lateral Raises", duration: 45, equipment: "dumbbells", icon: "fas fa-arrows-alt-h" },
        { name: "Front Raises", duration: 45, equipment: "dumbbells", icon: "fas fa-arrow-up" }
    ]
};

// Mobile menu toggle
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

// Generate random workout
function generateWorkout(bodyPart, equipment, duration) {
    let availableExercises = [];
    
    // Get exercises for selected body part
    if (bodyPart === 'all') {
        // Combine all exercises for full body workout
        Object.values(exercises).forEach(category => {
            availableExercises = availableExercises.concat(category);
        });
    } else {
        availableExercises = exercises[bodyPart] || [];
    }
    
    // Filter by equipment
    const equipmentList = Array.from(document.querySelectorAll('input[name="equipment"]:checked')).map(input => input.value);
    availableExercises = availableExercises.filter(exercise => 
        equipmentList.includes(exercise.equipment)
    );
    
    if (availableExercises.length === 0) {
        exercisesContainer.innerHTML = '<p class="no-workout">No exercises found for your selection. Try different equipment options.</p>';
        return;
    }
    
    // Calculate number of exercises based on duration
    const totalSeconds = parseInt(duration) * 60;
    const exerciseCount = Math.min(Math.floor(totalSeconds / 90), 8); // Max 8 exercises
    const selectedExercises = [];
    
    // Select random exercises
    for (let i = 0; i < exerciseCount; i++) {
        const randomIndex = Math.floor(Math.random() * availableExercises.length);
        selectedExercises.push(availableExercises[randomIndex]);
        // Remove selected exercise to avoid duplicates
        availableExercises.splice(randomIndex, 1);
        
        if (availableExercises.length === 0) break;
    }
    
    return selectedExercises;
}

// Display workout results
function displayWorkout(workout, bodyPart, duration) {
    exercisesContainer.innerHTML = '';
    
    workoutDuration.textContent = duration + ' minutes';
    exerciseCount.textContent = workout.length;
    workoutFocus.textContent = bodyPart === 'all' ? 'Full Body' : bodyPart.charAt(0).toUpperCase() + bodyPart.slice(1);
    
    workout.forEach(exercise => {
        const exerciseEl = document.createElement('div');
        exerciseEl.className = 'exercise-item';
        exerciseEl.innerHTML = `
            <div class="exercise-icon">
                <i class="${exercise.icon}"></i>
            </div>
            <div class="exercise-details">
                <div class="exercise-name">${exercise.name}</div>
                <div class="exercise-meta">
                    <span><i class="fas fa-clock"></i> ${exercise.duration} seconds</span>
                    <span><i class="fas fa-dumbbell"></i> ${exercise.equipment === 'none' ? 'Bodyweight' : exercise.equipment}</span>
                </div>
            </div>
        `;
        exercisesContainer.appendChild(exerciseEl);
    });
}

// Handle form submission
workoutForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const bodyPart = document.getElementById('body-part').value;
    const duration = document.getElementById('workout-length').value;
    
    const workout = generateWorkout(bodyPart, [], duration);
    
    if (workout) {
        displayWorkout(workout, bodyPart, duration);
        // Enable timer button
        startWorkoutBtn.disabled = false;
        // Store current workout for timer
        startWorkoutBtn.dataset.workout = JSON.stringify(workout);
    }
});

// Save workout
saveWorkoutBtn.addEventListener('click', function() {
    if (exercisesContainer.querySelector('.no-workout')) {
        alert('Please generate a workout first!');
        return;
    }
    
    const workouts = JSON.parse(localStorage.getItem('savedWorkouts') || '[]');
    const workoutData = {
        date: new Date().toLocaleDateString(),
        duration: workoutDuration.textContent,
        exercises: JSON.parse(startWorkoutBtn.dataset.workout || '[]')
    };
    
    workouts.push(workoutData);
    localStorage.setsetItem('savedWorkouts', JSON.stringify(workouts));
    
    alert('Workout saved successfully!');
});

// Timer functionality
let timerInterval;
let totalSeconds = 0;
let currentExerciseIndex = 0;
let isPaused = false;
let currentWorkout = [];

function startTimer(workout) {
    timerModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
    
    currentWorkout = workout;
    currentExerciseIndex = 0;
    totalSeconds = workout[0].duration;
    updateTimerDisplay();
    updateCurrentExercise(workout[0]);
    
    timerInterval = setInterval(() => {
        if (!isPaused) {
            totalSeconds--;
            
            if (totalSeconds < 0) {
                // Move to next exercise
                currentExerciseIndex++;
                
                if (currentExerciseIndex >= workout.length) {
                    // Workout complete
                    clearInterval(timerInterval);
                    alert('Workout complete! Great job!');
                    closeTimerModal();
                    return;
                }
                
                totalSeconds = workout[currentExerciseIndex].duration;
                updateCurrentExercise(workout[currentExerciseIndex]);
            }
            
            updateTimerDisplay();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    timerMinutes.textContent = minutes.toString().padStart(2, '0');
    timerSeconds.textContent = seconds.toString().padStart(2, '0');
    
    // Update progress ring
    const circle = document.querySelector('.progress-ring-circle');
    const radius = circle.getAttribute('r');
    const circumference = 2 * Math.PI * radius;
    const exerciseDuration = currentWorkout[currentExerciseIndex].duration;
    const progress = (exerciseDuration - totalSeconds) / exerciseDuration;
    const offset = circumference - (progress * circumference);
    
    circle.style.strokeDashoffset = offset;
    circle.style.strokeDasharray = circumference;
}

function updateCurrentExercise(exercise) {
    currentExerciseName.textContent = exercise.name;
    currentExerciseDuration.textContent = `Duration: ${exercise.duration} seconds`;
}

function closeTimerModal() {
    clearInterval(timerInterval);
    timerModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    isPaused = false;
    pauseTimerBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
}

// Start workout timer
startWorkoutBtn.addEventListener('click', function() {
    if (!startWorkoutBtn.dataset.workout) {
        alert('Please generate a workout first!');
        return;
    }
    
    const workout = JSON.parse(startWorkoutBtn.dataset.workout);
    startTimer(workout);
});

// Close timer modal
closeTimer.addEventListener('click', closeTimerModal);

// Pause/resume timer
pauseTimerBtn.addEventListener('click', function() {
    isPaused = !isPaused;
    pauseTimerBtn.innerHTML = isPaused 
        ? '<i class="fas fa-play"></i> Resume' 
        : '<i class="fas fa-pause"></i> Pause';
});

// Reset timer
resetTimerBtn.addEventListener('click', function() {
    clearInterval(timerInterval);
    totalSeconds = currentWorkout[currentExerciseIndex].duration;
    updateTimerDisplay();
    isPaused = false;
    pauseTimerBtn.innerHTML = '<i class="fas fa-pause"></i> Pause';
    
    if (!isPaused) {
        timerInterval = setInterval(() => {
            if (!isPaused) {
                totalSeconds--;
                
                if (totalSeconds < 0) {
                    currentExerciseIndex++;
                    
                    if (currentExerciseIndex >= currentWorkout.length) {
                        clearInterval(timerInterval);
                        alert('Workout complete! Great job!');
                        closeTimerModal();
                        return;
                    }
                    
                    totalSeconds = currentWorkout[currentExerciseIndex].duration;
                    updateCurrentExercise(currentWorkout[currentExerciseIndex]);
                }
                
                updateTimerDisplay();
            }
        }, 1000);
    }
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === timerModal) {
        closeTimerModal();
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Disable timer button initially
    startWorkoutBtn.disabled = true;
});