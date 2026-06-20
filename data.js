// --- Mock Database ---
export const products = [
    { 
        id: 1, 
        name: "VisionNet Pro", 
        price: 299, 
        category: "Computer Vision",
        desc: "State-of-the-art computer vision model pipeline for real-time object detection and feature extraction. Optimized for OpenCV and MediaPipe integration.", 
        image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 2, 
        name: "LexiGen NLP", 
        price: 199, 
        category: "Natural Language",
        desc: "Advanced multi-language NLP model capable of translating complex programming logic into regional languages with 98% accuracy.", 
        image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=600&q=80" 
    },
    { 
        id: 3, 
        name: "DataPredict AI", 
        price: 149, 
        category: "Analytics",
        desc: "Multi-agent predictive analytics system utilizing GitHub API data to generate targeted tutoring insights and user roadmaps.", 
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80" 
    }
];

// --- Global State ---
export let cart = [];

// --- State Modifiers ---
export const addToCart = (productId) => {
    const product = products.find(p => p.id === productId);
    if(product) {
        cart.push(product);
        updateCartUI();
    }
};

const updateCartUI = () => {
    const cartLink = document.getElementById('cart-link');
    cartLink.textContent = `Cart (${cart.length})`;
};