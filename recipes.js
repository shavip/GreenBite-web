// DOM elements
const recipeGrid = document.getElementById('recipe-grid');
const categoryFilter = document.getElementById('category-filter');
const searchInput = document.getElementById('search-input');
const modal = document.getElementById('recipe-modal');
const closeModal = document.getElementById('close-modal');

let recipes = [];

// Fetch recipes from JSON file
async function fetchRecipes() {
    try {
        const response = await fetch('recipes.json');
        const data = await response.json();
        recipes = data.recipes;
        displayRecipes(recipes);
    } catch (error) {
        console.error('Error loading recipes:', error);
        recipeGrid.innerHTML = '<p class="error-message">Unable to load recipes. Please try again later.</p>';
    }
}

// Display recipes
function displayRecipes(recipesToShow) {
    recipeGrid.innerHTML = '';
    
    if (recipesToShow.length === 0) {
        recipeGrid.innerHTML = '<p class="no-results">No recipes found. Try a different search.</p>';
        return;
    }
    
    recipesToShow.forEach(recipe => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.innerHTML = `
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.title}">
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.title}</h3>
                <p class="recipe-description">${recipe.description}</p>
                <div class="recipe-meta">
                    <span class="recipe-category">${recipe.category}</span>
                </div>
            </div>
        `;
        
        recipeCard.addEventListener('click', () => openModal(recipe));
        recipeGrid.appendChild(recipeCard);
    });
}

// Filter recipes
function filterRecipes() {
    const category = categoryFilter.value;
    const searchText = searchInput.value.toLowerCase();
    
    let filteredRecipes = recipes;
    
    if (category !== 'all') {
        filteredRecipes = filteredRecipes.filter(recipe => recipe.category === category);
    }
    
    if (searchText) {
        filteredRecipes = filteredRecipes.filter(recipe => 
            recipe.title.toLowerCase().includes(searchText) || 
            recipe.description.toLowerCase().includes(searchText) ||
            recipe.category.toLowerCase().includes(searchText)
        );
    }
    
    displayRecipes(filteredRecipes);
}

// Open modal with recipe details
function openModal(recipe) {
    document.getElementById('modal-title').textContent = recipe.title;
    document.getElementById('modal-category').textContent = recipe.category;
    document.getElementById('modal-image').src = recipe.image;
    document.getElementById('modal-image').alt = recipe.title;
    
    // Populate ingredients
    const ingredientsList = document.getElementById('modal-ingredients');
    ingredientsList.innerHTML = '';
    recipe.ingredients.forEach(ingredient => {
        const li = document.createElement('li');
        li.textContent = ingredient;
        ingredientsList.appendChild(li);
    });
    
    // Populate steps
    const stepsList = document.getElementById('modal-steps');
    stepsList.innerHTML = '';
    recipe.steps.forEach(step => {
        const li = document.createElement('li');
        li.textContent = step;
        stepsList.appendChild(li);
    });
    
    // Populate nutrition
    const nutritionTable = document.getElementById('modal-nutrition');
    nutritionTable.innerHTML = '';
    recipe.nutrition.forEach(nutrient => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${nutrient.nutrient}</td>
            <td>${nutrient.amount}</td>
            <td>${nutrient.dailyValue}</td>
        `;
        nutritionTable.appendChild(tr);
    });
    
    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeRecipeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners
categoryFilter.addEventListener('change', filterRecipes);
searchInput.addEventListener('input', filterRecipes);
closeModal.addEventListener('click', closeRecipeModal);

// Close modal when clicking outside
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeRecipeModal();
    }
});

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

// Initialize
document.addEventListener('DOMContentLoaded', fetchRecipes);