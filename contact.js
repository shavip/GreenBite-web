// DOM elements
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formStatus = document.getElementById('form-status');
const faqQuestions = document.querySelectorAll('.faq-question');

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

// Form validation
function validateName() {
    const name = nameInput.value.trim();
    
    if (name === '') {
        nameError.textContent = 'Name is required';
        return false;
    }
    
    if (name.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        return false;
    }
    
    nameError.textContent = '';
    return true;
}

function validateEmail() {
    const email = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (email === '') {
        emailError.textContent = 'Email is required';
        return false;
    }
    
    if (!emailRegex.test(email)) {
        emailError.textContent = 'Please enter a valid email address';
        return false;
    }
    
    emailError.textContent = '';
    return true;
}

function validateMessage() {
    const message = messageInput.value.trim();
    
    if (message === '') {
        messageError.textContent = 'Message is required';
        return false;
    }
    
    if (message.length < 10) {
        messageError.textContent = 'Message must be at least 10 characters';
        return false;
    }
    
    messageError.textContent = '';
    return true;
}

// Real-time validation
nameInput.addEventListener('input', validateName);
emailInput.addEventListener('input', validateEmail);
messageInput.addEventListener('blur', validateMessage);

// Form submission
contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();
    
    if (isNameValid && isEmailValid && isMessageValid) {
        // Simulate form submission
        formStatus.textContent = 'Sending your message...';
        formStatus.className = '';
        formStatus.style.display = 'block';
        
        setTimeout(() => {
            // Save to localStorage
            const feedback = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                subject: document.getElementById('subject').value.trim(),
                message: messageInput.value.trim(),
                date: new Date().toISOString()
            };
            
            let submissions = JSON.parse(localStorage.getItem('contactSubmissions') || '[]');
            submissions.push(feedback);
            localStorage.setItem('contactSubmissions', JSON.stringify(submissions));
            
            // Show success message
            formStatus.textContent = 'Thank you for your message! We\'ll get back to you soon.';
            formStatus.className = 'success';
            
            // Reset form
            contactForm.reset();
            
            // Hide status message after 5 seconds
            setTimeout(() => {
                formStatus.style.display = 'none';
            }, 5000);
        }, 1500);
    } else {
        formStatus.textContent = 'Please fix the errors above.';
        formStatus.className = 'error';
        formStatus.style.display = 'block';
    }
});

// FAQ accordion functionality
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const isActive = answer.classList.contains('active');
        
        // Close all answers
        document.querySelectorAll('.faq-answer').forEach(ans => {
            ans.classList.remove('active');
        });
        
        document.querySelectorAll('.faq-question').forEach(q => {
            q.classList.remove('active');
        });
        
        // Open clicked answer if it wasn't already active
        if (!isActive) {
            question.classList.add('active');
            answer.classList.add('active');
        }
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Any initialization code can go here
});