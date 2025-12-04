// Import shop offerings data
import { shopOfferings } from '../data/shop.js';

// Function to create a product card
function createProductCard(product) {
    return `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="relative h-64 overflow-hidden">
                <img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-110">
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold text-brand-dark mb-3">${product.title}</h3>
                <p class="text-gray-700 text-base leading-relaxed mb-6">${product.description}</p>
                <div class="text-center">
                    <button data-product-id="${product.id}" class="learn-more-btn inline-block bg-brand-lavender hover:bg-brand-light-blue text-white font-bold px-6 py-3 rounded-lg transition-colors duration-300">
                        Learn More
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to open dialog with product information
function openDialog(productId) {
    const product = shopOfferings.find(p => p.id === productId);
    if (!product) return;
    
    const dialog = document.getElementById('productDialog');
    const dialogImage = document.getElementById('dialogImage');
    const dialogTitle = document.getElementById('dialogTitle');
    const dialogDescription = document.getElementById('dialogDescription');
    
    // Populate dialog with product data
    dialogImage.src = product.image;
    dialogImage.alt = product.title;
    dialogTitle.textContent = product.title;
    dialogDescription.textContent = product.description;
    
    // Show the dialog
    dialog.showModal();
}

// Function to close dialog
function closeDialog() {
    const dialog = document.getElementById('productDialog');
    dialog.close();
}

// Function to setup dialog event listeners
function setupDialogListeners() {
    const closeBtn = document.getElementById('closeDialog');
    const closeBtnBottom = document.getElementById('closeDialogBtn');
    const dialog = document.getElementById('productDialog');
    
    // Close button (X)
    closeBtn.addEventListener('click', closeDialog);
    
    // Close button (bottom)
    closeBtnBottom.addEventListener('click', closeDialog);
    
    // Close when clicking outside the dialog
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            closeDialog();
        }
    });
    
    // Close with Escape key (handled automatically by dialog element)
}

// Function to render all products
function renderProducts() {
    const productsContainer = document.getElementById('products-container');
    
    if (!productsContainer) {
        console.error('Products container not found');
        return;
    }
    
    console.log('Rendering products:', shopOfferings);
    
    // Generate HTML for all products
    const productsHTML = shopOfferings.map(product => createProductCard(product)).join('');
    
    // Insert products into the container
    productsContainer.innerHTML = productsHTML;
    
    console.log('Products inserted. Container children count:', productsContainer.children.length);
    
    // Add event listeners to all "Learn More" buttons
    const learnMoreButtons = document.querySelectorAll('.learn-more-btn');
    learnMoreButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-product-id'));
            openDialog(productId);
        });
    });
}

// Initialize products when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        renderProducts();
        setupDialogListeners();
    });
} else {
    // DOM already loaded
    renderProducts();
    setupDialogListeners();
}
