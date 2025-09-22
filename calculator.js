const calorieForm = document.getElementById('calorie-form');
const bmrResult = document.getElementById('bmr-result');
const calorieResult = document.getElementById('calorie-result');
const carbsValue = document.getElementById('carbs-value');
const proteinValue = document.getElementById('protein-value');
const fatValue = document.getElementById('fat-value');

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

function calculateBMR(age, gender, height, weight) {
    if (gender === 'male') {
        return (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
        return (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }
}

function calculateTDEE(bmr, activityLevel) {
    return bmr * activityLevel;
}

function calculateMacros(tdee) {
    const carbsCalories = tdee * 0.5;
    const proteinCalories = tdee * 0.2;
    const fatCalories = tdee * 0.3;
    
    return {
        carbs: Math.round(carbsCalories / 4),
        protein: Math.round(proteinCalories / 4),
        fat: Math.round(fatCalories / 9)
    };
}
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function updateResults(bmr, tdee, macros) {
    bmrResult.textContent = formatNumber(Math.round(bmr)) + ' kcal';
    calorieResult.textContent = formatNumber(Math.round(tdee)) + ' kcal';
    carbsValue.textContent = formatNumber(macros.carbs) + ' g';
    proteinValue.textContent = formatNumber(macros.protein) + ' g';
    fatValue.textContent = formatNumber(macros.fat) + ' g';
}

calorieForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const age = parseInt(document.getElementById('age').value);
    const gender = document.querySelector('input[name="gender"]:checked').value;
    const height = parseInt(document.getElementById('height').value);
    const weight = parseInt(document.getElementById('weight').value);
    const activityLevel = parseFloat(document.getElementById('activity').value);
    
    if (!age || !height || !weight) {
        alert('Please fill in all fields');
        return;
    }
    
    const bmr = calculateBMR(age, gender, height, weight);
    const tdee = calculateTDEE(bmr, activityLevel);
    const macros = calculateMacros(tdee);
    
    updateResults(bmr, tdee, macros);
});

document.addEventListener('DOMContentLoaded', function() {
});