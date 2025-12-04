// Import shop offerings data
import { shopOfferings } from '../data/shop.js';

// Track items added to cart
const cartItems = new Set();

// Function to create a product card for the order page
function createOrderProductCard(product) {
    return `
        <div class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300">
            <div class="relative h-64 overflow-hidden">
                <img src="${product.image}" alt="${product.title}" class="w-full h-full object-cover">
            </div>
            <div class="p-6">
                <h3 class="text-2xl font-bold text-brand-dark mb-3">${product.title}</h3>
                <p class="text-gray-700 text-base leading-relaxed mb-4">${product.description}</p>
                <p class="text-3xl font-bold text-brand-lavender mb-6">$${product.price.toFixed(2)}</p>
                <div class="text-center">
                    <button 
                        data-product-id="${product.id}" 
                        class="add-to-cart-btn relative inline-flex items-center justify-center bg-brand-lavender hover:bg-brand-light-blue text-white font-bold px-6 py-3 rounded-lg transition-all duration-300 w-full"
                    >
                        <span class="btn-text">Add to Cart</span>
                        <span class="checkmark ml-2 transition-all duration-300 opacity-0 scale-0">✓</span>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Function to add item to cart
function addToCart(productId, buttonElement) {
    // Add to cart set
    cartItems.add(productId);
    
    // Update button appearance
    const btnText = buttonElement.querySelector('.btn-text');
    const checkmark = buttonElement.querySelector('.checkmark');
    
    // Change button style
    buttonElement.classList.remove('bg-brand-lavender', 'hover:bg-brand-light-blue');
    buttonElement.classList.add('bg-green-500', 'hover:bg-green-600');
    
    // Update text
    btnText.textContent = 'Added to Cart';
    
    // Show checkmark with animation
    checkmark.classList.remove('opacity-0', 'scale-0');
    checkmark.classList.add('opacity-100', 'scale-100');
    
    // Optional: Add a brief pulse effect
    buttonElement.classList.add('animate-pulse');
    setTimeout(() => {
        buttonElement.classList.remove('animate-pulse');
    }, 600);
    
    console.log('Added to cart:', productId);
    console.log('Current cart items:', Array.from(cartItems));
}

// Function to remove item from cart
function removeFromCart(productId, buttonElement) {
    // Remove from cart set
    cartItems.delete(productId);
    
    // Update button appearance
    const btnText = buttonElement.querySelector('.btn-text');
    const checkmark = buttonElement.querySelector('.checkmark');
    
    // Change button style back
    buttonElement.classList.remove('bg-green-500', 'hover:bg-green-600');
    buttonElement.classList.add('bg-brand-lavender', 'hover:bg-brand-light-blue');
    
    // Update text
    btnText.textContent = 'Add to Cart';
    
    // Hide checkmark with animation
    checkmark.classList.remove('opacity-100', 'scale-100');
    checkmark.classList.add('opacity-0', 'scale-0');
    
    console.log('Removed from cart:', productId);
    console.log('Current cart items:', Array.from(cartItems));
}

// Function to render all products
function renderOrderProducts() {
    const productsContainer = document.getElementById('order-products-container');
    
    if (!productsContainer) {
        console.error('Order products container not found');
        return;
    }
    
    console.log('Rendering order products:', shopOfferings);
    
    // Generate HTML for all products
    const productsHTML = shopOfferings.map(product => createOrderProductCard(product)).join('');
    
    // Insert products into the container
    productsContainer.innerHTML = productsHTML;
    
    console.log('Products inserted. Container children count:', productsContainer.children.length);
    
    // Add event listeners to all "Add to Cart" buttons
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.currentTarget.getAttribute('data-product-id'));
            
            // Toggle cart state
            if (cartItems.has(productId)) {
                removeFromCart(productId, e.currentTarget);
            } else {
                addToCart(productId, e.currentTarget);
            }
        });
    });
}

// Initialize products when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderOrderProducts);
} else {
    // DOM already loaded
    renderOrderProducts();
}
