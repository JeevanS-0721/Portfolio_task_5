import { renderCatalog, renderProductDetails, renderCart, attachProductListeners } from './components.js';

const appRoot = document.getElementById('app-root');

// The Core Router Logic
const router = () => {
    // Get the current hash, default to 'home' if empty
    const hash = window.location.hash.substring(1) || 'home';
    
    // Route matching
    if (hash === 'home') {
        appRoot.innerHTML = renderCatalog();
    } 
    else if (hash === 'cart') {
        appRoot.innerHTML = renderCart();
    } 
    else if (hash.startsWith('product-')) {
        // Extract ID from hash (e.g., "product-2" -> 2)
        const id = parseInt(hash.split('-')[1]);
        appRoot.innerHTML = renderProductDetails(id);
        // After DOM is updated, attach the button listener
        attachProductListeners(id);
    } 
    else {
        appRoot.innerHTML = `<div class="hero"><h2>404 - Page Not Found</h2><a href="#home">Go Home</a></div>`;
    }
};

// Listen for back/forward navigation or hash changes
window.addEventListener('hashchange', router);

// Run router on initial page load
window.addEventListener('DOMContentLoaded', router);