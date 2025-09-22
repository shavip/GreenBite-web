// DOM Elements
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const currentDateElement = document.getElementById('current-date');
const newsletterForm = document.getElementById('newsletter-form');
const slogans = document.querySelectorAll('.slogan');

// Menu toggle functionality
if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
}

// Display current date
function updateDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    currentDateElement.textContent = now.toLocaleDateString('en-US', options);
}

// Rotate slogans
let currentSloganIndex = 0;

function rotateSlogans() {
    // Hide all slogans
    slogans.forEach(slogan => {
        slogan.classList.remove('active');
    });
    
    // Show current slogan
    slogans[currentSloganIndex].classList.add('active');
    
    // Move to next slogan
    currentSloganIndex = (currentSloganIndex + 1) % slogans.length;
}

// Newsletter form submission
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            alert(`Thank you for subscribing with ${email}! You'll receive our wellness tips soon.`);
            emailInput.value = '';
        }
    });
}

// Health tips data (for potential future expansion)
const healthTips = [
    {
        title: "Stay Hydrated",
        icon: "fas fa-glass-water",
        content: "Drink at least 8 glasses of water daily to maintain optimal body function and energy levels."
    },
    {
        title: "Quality Sleep",
        icon: "fas fa-bed",
        content: "Aim for 7-9 hours of quality sleep each night to support recovery and mental clarity."
    },
    {
        title: "Eat Whole Foods",
        icon: "fas fa-apple-alt",
        content: "Focus on whole, unprocessed foods like fruits, vegetables, and whole grains for better nutrition."
    },
    {
        title: "Move Daily",
        icon: "fas fa-walking",
        content: "Incorporate at least 30 minutes of physical activity into your daily routine for better health."
    },
    {
        title: "Eat More Plants",
        icon: "fas fa-seedling",
        content: "Include a variety of plant-based foods in your diet for diverse nutrients and antioxidants."
    },
    {
        title: "Practice Mindfulness",
        icon: "fas fa-brain",
        content: "Take time each day for meditation or deep breathing to reduce stress and improve focus."
    }
];

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    updateDate();
    
    // Start rotating slogans every 5 seconds
    setInterval(rotateSlogans, 5000);
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navMenu && navMenu.classList.contains('active') && 
            !e.target.closest('nav') && 
            !e.target.closest('#menu-toggle')) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});