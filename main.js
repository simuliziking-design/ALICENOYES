// ELIPROGAMING - Main JavaScript
// Handles navigation, testimonials, countdown, and general interactions

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initTestimonials();
    initCountdown();
    initNewsletter();
    loadFeaturedProducts();
    initScrollAnimations();
    initToastSystem();
});

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const searchToggle = document.getElementById('search-toggle');
    const searchBar = document.getElementById('search-bar');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    // Mobile menu toggle
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Search bar toggle
    searchToggle.addEventListener('click', function() {
        searchBar.style.display = searchBar.style.display === 'block' ? 'none' : 'block';
        if (searchBar.style.display === 'block') {
            searchInput.focus();
        }
    });

    // Search functionality
    searchBtn.addEventListener('click', function() {
        performSearch(searchInput.value);
    });

    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch(this.value);
        }
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
            hamburger.textContent = '☰';
        }
    });
}

function performSearch(query) {
    if (query.trim()) {
        showToast('Search functionality coming soon! Searched for: ' + query, 'info');
        // In a real app, this would redirect to search results page
        // window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Testimonial slider
function initTestimonials() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const prevBtn = document.getElementById('prev-testimonial');
    const nextBtn = document.getElementById('next-testimonial');
    let currentIndex = 0;

    function showTestimonial(index) {
        testimonials.forEach((testimonial, i) => {
            testimonial.classList.remove('active');
        });
        testimonials[index].classList.add('active');
        currentIndex = index;
    }

    function nextTestimonial() {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
    }

    function prevTestimonial() {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
    }

    // Auto slide every 5 seconds
    setInterval(nextTestimonial, 5000);

    // Manual controls
    nextBtn.addEventListener('click', nextTestimonial);
    prevBtn.addEventListener('click', prevTestimonial);

    // Show first testimonial
    showTestimonial(0);
}

// Countdown timer for flash sale
function initCountdown() {
    const countdownElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    // Set the date we're counting down to (7 days from now)
    const countDownDate = new Date().getTime() + (7 * 24 * 60 * 60 * 1000);

    function updateCountdown() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        if (distance > 0) {
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdownElements.days.textContent = days.toString().padStart(2, '0');
            countdownElements.hours.textContent = hours.toString().padStart(2, '0');
            countdownElements.minutes.textContent = minutes.toString().padStart(2, '0');
            countdownElements.seconds.textContent = seconds.toString().padStart(2, '0');
        } else {
            // Countdown finished
            Object.values(countdownElements).forEach(el => el.textContent = '00');
            showToast('Flash sale has ended!', 'info');
        }
    }

    // Update countdown every second
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// Newsletter subscription
function initNewsletter() {
    const form = document.getElementById('newsletter-form');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;

        if (email) {
            // Simulate API call
            showToast('Thank you for subscribing! Check your email for confirmation.', 'success');
            this.reset();
        } else {
            showToast('Please enter a valid email address.', 'error');
        }
    });
}

// Load featured products
function loadFeaturedProducts() {
    const productsGrid = document.getElementById('featured-products');

    // Sample product data
    const products = [
        {
            id: 1,
            title: "Cyberpunk 2077",
            category: "PC Games",
            price: 49.99,
            oldPrice: 59.99,
            rating: 4.5,
            image: "🎮",
            discount: true
        },
        {
            id: 2,
            title: "PlayStation 5 Controller",
            category: "Accessories",
            price: 69.99,
            oldPrice: null,
            rating: 4.8,
            image: "🎯",
            discount: false
        },
        {
            id: 3,
            title: "Gaming Headset Pro",
            category: "Accessories",
            price: 89.99,
            oldPrice: 119.99,
            rating: 4.7,
            image: "🎧",
            discount: true
        },
        {
            id: 4,
            title: "Steam Gift Card $50",
            category: "Gift Cards",
            price: 50.00,
            oldPrice: null,
            rating: 5.0,
            image: "🎁",
            discount: false
        },
        {
            id: 5,
            title: "The Last of Us Part II",
            category: "PlayStation",
            price: 39.99,
            oldPrice: 49.99,
            rating: 4.9,
            image: "🕹️",
            discount: true
        },
        {
            id: 6,
            title: "Mechanical Keyboard RGB",
            category: "Accessories",
            price: 129.99,
            oldPrice: null,
            rating: 4.6,
            image: "⌨️",
            discount: false
        }
    ];

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card fade-in-up';
    card.innerHTML = `
        <div class="product-image">
            ${product.discount ? '<div class="discount-badge">-' + Math.round((1 - product.price / product.oldPrice) * 100) + '%</div>' : ''}
            <div style="font-size: 4rem;">${product.image}</div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-category">${product.category}</p>
            <div class="product-price">
                <span class="price">$${product.price}</span>
                ${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ''}
            </div>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span class="rating-text">(${product.rating})</span>
            </div>
            <div class="product-buttons">
                <button class="btn-primary btn-small" onclick="addToCart(${product.id})">Add to Cart</button>
                <button class="btn-secondary btn-small" onclick="viewProduct(${product.id})">View Details</button>
            </div>
        </div>
    `;
    return card;
}

// Cart functionality
function addToCart(productId) {
    let cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem('eliprogaming_cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!', 'success');

    // Add button animation
    event.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
        event.target.style.transform = 'scale(1)';
    }, 150);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    cartCountElement.textContent = totalItems;
}

// Initialize cart count on page load
updateCartCount();

function viewProduct(productId) {
    // In a real app, this would navigate to product details page
    window.location.href = `product-details.html?id=${productId}`;
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

// Toast notification system
function initToastSystem() {
    // Toast container is already in HTML
}

function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    // Remove toast after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add loading animation to buttons
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-primary') || e.target.classList.contains('btn-secondary')) {
        e.target.style.position = 'relative';
        e.target.style.overflow = 'hidden';

        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = (e.offsetX - 10) + 'px';
        ripple.style.top = (e.offsetY - 10) + 'px';
        ripple.style.width = '20px';
        ripple.style.height = '20px';

        e.target.appendChild(ripple);

        setTimeout(() => {
            ripple.remove();
        }, 600);
    }
});

// Add ripple animation CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Re-initialize cart count
    updateCartCount();
});