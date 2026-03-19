// ELIPROGAMING - Products Page JavaScript
// Handles product filtering, searching, and display

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('products-page')) {
        initProductsPage();
    }
});

function initProductsPage() {
    loadAllProducts();
    initFilters();
    initSearch();
    initSorting();
    initPagination();
}

// Sample products data
const allProducts = [
    {
        id: 1,
        title: "Cyberpunk 2077",
        category: "pc-games",
        platform: "PC",
        genre: "RPG",
        price: 49.99,
        oldPrice: 59.99,
        rating: 4.5,
        image: "🎮",
        discount: true,
        stock: 15,
        featured: true,
        description: "An open-world, action-adventure RPG set in the dark future of Night City."
    },
    {
        id: 2,
        title: "PlayStation 5 Controller",
        category: "accessories",
        platform: "PlayStation",
        genre: "Accessory",
        price: 69.99,
        oldPrice: null,
        rating: 4.8,
        image: "🎯",
        discount: false,
        stock: 25,
        featured: false,
        description: "Official DualSense wireless controller for PS5 with haptic feedback."
    },
    {
        id: 3,
        title: "Gaming Headset Pro",
        category: "accessories",
        platform: "Multi-platform",
        genre: "Accessory",
        price: 89.99,
        oldPrice: 119.99,
        rating: 4.7,
        image: "🎧",
        discount: true,
        stock: 12,
        featured: true,
        description: "Premium gaming headset with 7.1 surround sound and noise cancellation."
    },
    {
        id: 4,
        title: "Steam Gift Card $50",
        category: "gift-cards",
        platform: "PC",
        genre: "Gift Card",
        price: 50.00,
        oldPrice: null,
        rating: 5.0,
        image: "🎁",
        discount: false,
        stock: 100,
        featured: false,
        description: "Digital Steam gift card for purchasing games and content on Steam."
    },
    {
        id: 5,
        title: "The Last of Us Part II",
        category: "playstation",
        platform: "PlayStation",
        genre: "Action-Adventure",
        price: 39.99,
        oldPrice: 49.99,
        rating: 4.9,
        image: "🕹️",
        discount: true,
        stock: 8,
        featured: true,
        description: "Experience the expanding universe of The Last of Us with this gripping narrative."
    },
    {
        id: 6,
        title: "Mechanical Keyboard RGB",
        category: "accessories",
        platform: "PC",
        genre: "Accessory",
        price: 129.99,
        oldPrice: null,
        rating: 4.6,
        image: "⌨️",
        discount: false,
        stock: 18,
        featured: false,
        description: "RGB backlit mechanical keyboard with Cherry MX switches."
    },
    {
        id: 7,
        title: "FIFA 23",
        category: "playstation",
        platform: "PlayStation",
        genre: "Sports",
        price: 59.99,
        oldPrice: 69.99,
        rating: 4.4,
        image: "⚽",
        discount: true,
        stock: 22,
        featured: false,
        description: "The most realistic football simulation with updated rosters and gameplay."
    },
    {
        id: 8,
        title: "Xbox Series X Controller",
        category: "accessories",
        platform: "Xbox",
        genre: "Accessory",
        price: 59.99,
        oldPrice: null,
        rating: 4.7,
        image: "🎮",
        discount: false,
        stock: 30,
        featured: false,
        description: "Wireless controller for Xbox Series X/S with enhanced comfort."
    },
    {
        id: 9,
        title: "Call of Duty: Modern Warfare II",
        category: "pc-games",
        platform: "PC",
        genre: "FPS",
        price: 69.99,
        oldPrice: 79.99,
        rating: 4.6,
        image: "🔫",
        discount: true,
        stock: 14,
        featured: true,
        description: "Fast-paced multiplayer action and an intense single-player campaign."
    },
    {
        id: 10,
        title: "Nintendo Switch OLED",
        category: "accessories",
        platform: "Nintendo",
        genre: "Console",
        price: 349.99,
        oldPrice: null,
        rating: 4.8,
        image: "🎯",
        discount: false,
        stock: 5,
        featured: true,
        description: "Handheld gaming console with vibrant 7-inch OLED screen."
    },
    {
        id: 11,
        title: "PlayStation Gift Card $25",
        category: "gift-cards",
        platform: "PlayStation",
        genre: "Gift Card",
        price: 25.00,
        oldPrice: null,
        rating: 5.0,
        image: "🎁",
        discount: false,
        stock: 50,
        featured: false,
        description: "Digital PlayStation Store gift card for games and add-ons."
    },
    {
        id: 12,
        title: "Gaming Mouse RGB",
        category: "accessories",
        platform: "PC",
        genre: "Accessory",
        price: 49.99,
        oldPrice: 69.99,
        rating: 4.5,
        image: "🖱️",
        discount: true,
        stock: 20,
        featured: false,
        description: "High-precision gaming mouse with customizable RGB lighting."
    }
];

let filteredProducts = [...allProducts];
let currentPage = 1;
const productsPerPage = 9;

function loadAllProducts() {
    displayProducts(filteredProducts.slice(0, productsPerPage));
    updatePagination();
}

function displayProducts(products) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';

    if (products.length === 0) {
        productsGrid.innerHTML = '<div class="no-products">No products found matching your criteria.</div>';
        return;
    }

    products.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            ${product.discount ? '<div class="discount-badge">-' + Math.round((1 - product.price / product.oldPrice) * 100) + '%</div>' : ''}
            <div style="font-size: 4rem;">${product.image}</div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.title}</h3>
            <p class="product-category">${product.platform} • ${product.genre}</p>
            <div class="product-price">
                <span class="price">$${product.price}</span>
                ${product.oldPrice ? `<span class="old-price">$${product.oldPrice}</span>` : ''}
            </div>
            <div class="product-rating">
                <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                <span class="rating-text">(${product.rating})</span>
            </div>
            <div class="product-stock">
                ${product.stock > 0 ? `<span class="in-stock">In Stock (${product.stock})</span>` : '<span class="out-of-stock">Out of Stock</span>'}
            </div>
            <div class="product-buttons">
                <button class="btn-primary btn-small" onclick="addToCart(${product.id})" ${product.stock === 0 ? 'disabled' : ''}>
                    ${product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                </button>
                <button class="btn-secondary btn-small" onclick="viewProduct(${product.id})">View Details</button>
            </div>
        </div>
    `;
    return card;
}

function initFilters() {
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');

    // Populate category filter
    const categories = [...new Set(allProducts.map(p => p.category))];
    categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase());
        categoryFilter.appendChild(option);
    });

    // Filter event listeners
    categoryFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
}

function applyFilters() {
    const categoryFilter = document.getElementById('category-filter').value;
    const priceFilter = document.getElementById('price-filter').value;

    filteredProducts = allProducts.filter(product => {
        let matchesCategory = !categoryFilter || product.category === categoryFilter;
        let matchesPrice = true;

        switch (priceFilter) {
            case 'under-50':
                matchesPrice = product.price < 50;
                break;
            case '50-100':
                matchesPrice = product.price >= 50 && product.price <= 100;
                break;
            case 'over-100':
                matchesPrice = product.price > 100;
                break;
        }

        return matchesCategory && matchesPrice;
    });

    currentPage = 1;
    displayProducts(filteredProducts.slice(0, productsPerPage));
    updatePagination();
}

function initSearch() {
    const searchInput = document.getElementById('product-search');
    const searchBtn = document.getElementById('search-btn');

    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (query) {
            filteredProducts = allProducts.filter(product =>
                product.title.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query) ||
                product.platform.toLowerCase().includes(query) ||
                product.genre.toLowerCase().includes(query)
            );
        } else {
            filteredProducts = [...allProducts];
        }

        currentPage = 1;
        displayProducts(filteredProducts.slice(0, productsPerPage));
        updatePagination();
    }

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function initSorting() {
    const sortSelect = document.getElementById('sort-select');

    sortSelect.addEventListener('change', function() {
        const sortBy = this.value;

        filteredProducts.sort((a, b) => {
            switch (sortBy) {
                case 'newest':
                    return b.id - a.id; // Assuming higher ID = newer
                case 'popular':
                    return b.rating - a.rating;
                case 'price-low':
                    return a.price - b.price;
                case 'price-high':
                    return b.price - a.price;
                default:
                    return 0;
            }
        });

        currentPage = 1;
        displayProducts(filteredProducts.slice(0, productsPerPage));
        updatePagination();
    });
}

function initPagination() {
    const paginationContainer = document.getElementById('pagination');

    function updatePaginationButtons() {
        const totalPages = Math.ceil(filteredProducts.length / productsPerPage);
        paginationContainer.innerHTML = '';

        if (totalPages <= 1) return;

        // Previous button
        const prevBtn = document.createElement('button');
        prevBtn.textContent = '‹';
        prevBtn.className = 'pagination-btn';
        prevBtn.disabled = currentPage === 1;
        prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
        paginationContainer.appendChild(prevBtn);

        // Page numbers
        const startPage = Math.max(1, currentPage - 2);
        const endPage = Math.min(totalPages, currentPage + 2);

        for (let i = startPage; i <= endPage; i++) {
            const pageBtn = document.createElement('button');
            pageBtn.textContent = i;
            pageBtn.className = `pagination-btn ${i === currentPage ? 'active' : ''}`;
            pageBtn.addEventListener('click', () => goToPage(i));
            paginationContainer.appendChild(pageBtn);
        }

        // Next button
        const nextBtn = document.createElement('button');
        nextBtn.textContent = '›';
        nextBtn.className = 'pagination-btn';
        nextBtn.disabled = currentPage === totalPages;
        nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
        paginationContainer.appendChild(nextBtn);
    }

    function goToPage(page) {
        currentPage = page;
        const startIndex = (page - 1) * productsPerPage;
        const endIndex = startIndex + productsPerPage;
        displayProducts(filteredProducts.slice(startIndex, endIndex));
        updatePaginationButtons();
    }

    updatePaginationButtons();
}

function updatePagination() {
    initPagination();
}

// Add to cart function (reuse from main.js)
function addToCart(productId) {
    const product = allProducts.find(p => p.id === productId);
    if (!product || product.stock === 0) return;

    let cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        if (existingItem.quantity < product.stock) {
            existingItem.quantity += 1;
        } else {
            showToast('Maximum stock reached for this product.', 'error');
            return;
        }
    } else {
        cart.push({ id: productId, quantity: 1 });
    }

    localStorage.setItem('eliprogaming_cart', JSON.stringify(cart));
    updateCartCount();
    showToast('Product added to cart!', 'success');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

function viewProduct(productId) {
    window.location.href = `product-details.html?id=${productId}`;
}

function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}