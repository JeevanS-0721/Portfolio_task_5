import { products, cart, addToCart } from './data.js';

// View: Home/Catalog
export const renderCatalog = () => {
    let html = `
        <div class="hero">
            <h1>Discover Premium AI Models</h1>
            <p>Production-ready machine learning architectures for your next full-stack project.</p>
        </div>
        <div class="catalog-grid">
    `;
    
    products.forEach(p => {
        html += `
        <div class="product-card">
            <img src="${p.image}" alt="${p.name}" loading="lazy">
            <div class="card-content">
                <h3>${p.name}</h3>
                <p class="price">$${p.price}</p>
                <a href="#product-${p.id}" class="btn-outline">View Details</a>
            </div>
        </div>`;
    });
    
    html += `</div>`;
    return html;
};

// View: Single Product Details
export const renderProductDetails = (id) => {
    const p = products.find(prod => prod.id === id);
    if (!p) return `<h2>Product not found</h2><a href="#home">Back Home</a>`;
    
    return `
    <div class="product-details">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <div class="details-info">
            <h2>${p.name}</h2>
            <span class="badge">${p.category}</span>
            <p class="price">$${p.price}</p>
            <p class="description">${p.desc}</p>
            <button id="add-btn-${p.id}" class="btn-primary">Add to Cart</button>
            <br>
            <a href="#home" class="back-link">← Back to Catalog</a>
        </div>
    </div>`;
};

// View: Shopping Cart
export const renderCart = () => {
    if (cart.length === 0) {
        return `
        <div class="hero">
            <h2>Your Cart is Empty</h2>
            <br>
            <a href="#home" class="btn-primary" style="width: auto;">Browse Models</a>
        </div>`;
    }
    
    let total = cart.reduce((sum, item) => sum + item.price, 0);
    let html = `
        <div class="cart-container">
            <h2>Your Cart</h2>
            <ul class="cart-list">
    `;
    
    cart.forEach(item => {
        html += `<li class="cart-item"><span>${item.name}</span><span>$${item.price}</span></li>`;
    });
    
    html += `
            </ul>
            <div class="cart-total">
                <h3>Total: $${total}</h3>
                <button class="btn-primary" style="width: 200px;">Checkout</button>
            </div>
        </div>`;
    return html;
};

// Helper: Attach Event Listeners to dynamic buttons
export const attachProductListeners = (id) => {
    const btn = document.getElementById(`add-btn-${id}`);
    if(btn) {
        btn.addEventListener('click', () => {
            addToCart(id);
            btn.textContent = "Added to Cart!";
            btn.style.background = "#10b981"; // Success green
            setTimeout(() => {
                btn.textContent = "Add to Cart";
                btn.style.background = "var(--accent)";
            }, 1500);
        });
    }
};