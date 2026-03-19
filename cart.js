// ELIPROGAMING - Cart Page JavaScript
// Handles cart display, updates, and checkout

document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('cart-page')) {
        initCartPage();
    }
});

function initCartPage() {
    loadCartItems();
    initCartFunctionality();
}

// Sample products data (should match products.js)
const allProducts = [
    { id: 1, title: "Cyberpunk 2077", price: 49.99, oldPrice: 59.99, image: "🎮", stock: 15 },
    { id: 2, title: "PlayStation 5 Controller", price: 69.99, oldPrice: null, image: "🎯", stock: 25 },
    { id: 3, title: "Gaming Headset Pro", price: 89.99, oldPrice: 119.99, image: "🎧", stock: 12 },
    { id: 4, title: "Steam Gift Card $50", price: 50.00, oldPrice: null, image: "🎁", stock: 100 },
    { id: 5, title: "The Last of Us Part II", price: 39.99, oldPrice: 49.99, image: "🕹️", stock: 8 },
    { id: 6, title: "Mechanical Keyboard RGB", price: 129.99, oldPrice: null, image: "⌨️", stock: 18 },
    { id: 7, title: "FIFA 23", price: 59.99, oldPrice: 69.99, image: "⚽", stock: 22 },
    { id: 8, title: "Xbox Series X Controller", price: 59.99, oldPrice: null, image: "🎮", stock: 30 },
    { id: 9, title: "Call of Duty: Modern Warfare II", price: 69.99, oldPrice: 79.99, image: "🔫", stock: 14 },
    { id: 10, title: "Nintendo Switch OLED", price: 349.99, oldPrice: null, image: "🎯", stock: 5 },
    { id: 11, title: "PlayStation Gift Card $25", price: 25.00, oldPrice: null, image: "🎁", stock: 50 },
    { id: 12, title: "Gaming Mouse RGB", price: 49.99, oldPrice: 69.99, image: "🖱️", stock: 20 }
];

function loadCartItems() {
    const cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add some awesome games and accessories to get started!</p>
                <a href="products.html" class="btn-primary">Browse Products</a>
            </div>
        `;
        cartSummary.style.display = 'none';
        return;
    }

    cartSummary.style.display = 'block';
    cartItemsContainer.innerHTML = '';

    let total = 0;
    let itemCount = 0;

    cart.forEach(cartItem => {
        const product = allProducts.find(p => p.id === cartItem.id);
        if (product) {
            const itemTotal = product.price * cartItem.quantity;
            total += itemTotal;
            itemCount += cartItem.quantity;

            const cartItemElement = createCartItemElement(product, cartItem);
            cartItemsContainer.appendChild(cartItemElement);
        }
    });

    updateCartSummary(total, itemCount);
}

function createCartItemElement(product, cartItem) {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'cart-item';
    itemDiv.innerHTML = `
        <div class="cart-item-image">
            <div style="font-size: 3rem;">${product.image}</div>
        </div>
        <div class="cart-item-details">
            <h3 class="cart-item-title">${product.title}</h3>
            <p class="cart-item-price">$${product.price.toFixed(2)} each</p>
            <div class="cart-item-stock">Stock: ${product.stock} available</div>
        </div>
        <div class="cart-item-quantity">
            <button class="quantity-btn" onclick="updateQuantity(${product.id}, ${cartItem.quantity - 1})">-</button>
            <span class="quantity-value">${cartItem.quantity}</span>
            <button class="quantity-btn" onclick="updateQuantity(${product.id}, ${cartItem.quantity + 1})">+</button>
        </div>
        <div class="cart-item-total">
            <p>$${(product.price * cartItem.quantity).toFixed(2)}</p>
        </div>
        <div class="cart-item-actions">
            <button class="remove-btn" onclick="removeFromCart(${product.id})">Remove</button>
        </div>
    `;
    return itemDiv;
}

function updateCartSummary(total, itemCount) {
    const subtotalElement = document.getElementById('cart-subtotal');
    const taxElement = document.getElementById('cart-tax');
    const totalElement = document.getElementById('cart-total');
    const itemCountElement = document.getElementById('item-count');

    const tax = total * 0.08; // 8% tax
    const finalTotal = total + tax;

    subtotalElement.textContent = `$${total.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${finalTotal.toFixed(2)}`;
    itemCountElement.textContent = `${itemCount} item${itemCount !== 1 ? 's' : ''}`;
}

function updateQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;

    const product = allProducts.find(p => p.id === productId);
    if (newQuantity > product.stock) {
        showToast(`Only ${product.stock} items available in stock.`, 'error');
        return;
    }

    let cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const cartItem = cart.find(item => item.id === productId);

    if (cartItem) {
        cartItem.quantity = newQuantity;
        localStorage.setItem('eliprogaming_cart', JSON.stringify(cart));
        loadCartItems();
        updateCartCount();
        showToast('Cart updated!', 'success');
    }
}

function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('eliprogaming_cart', JSON.stringify(cart));
    loadCartItems();
    updateCartCount();
    showToast('Item removed from cart.', 'info');
}

function initCartFunctionality() {
    // Coupon functionality
    const couponInput = document.getElementById('coupon-input');
    const applyCouponBtn = document.getElementById('apply-coupon');

    applyCouponBtn.addEventListener('click', function() {
        const couponCode = couponInput.value.trim().toUpperCase();
        if (couponCode === 'GAMING10') {
            applyDiscount(10); // 10% discount
            showToast('Coupon applied! 10% discount added.', 'success');
        } else if (couponCode === 'WELCOME20') {
            applyDiscount(20); // 20% discount
            showToast('Welcome coupon applied! 20% discount added.', 'success');
        } else if (couponCode) {
            showToast('Invalid coupon code.', 'error');
        }
    });

    // Checkout button
    const checkoutBtn = document.getElementById('checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        const cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
        if (cart.length === 0) {
            showToast('Your cart is empty. Add some items first!', 'error');
            return;
        }
        window.location.href = 'checkout.html';
    });
}

function applyDiscount(percentage) {
    const subtotalElement = document.getElementById('cart-subtotal');
    const discountElement = document.getElementById('cart-discount');
    const totalElement = document.getElementById('cart-total');

    const subtotal = parseFloat(subtotalElement.textContent.replace('$', ''));
    const discount = subtotal * (percentage / 100);
    const discountedSubtotal = subtotal - discount;
    const tax = discountedSubtotal * 0.08;
    const finalTotal = discountedSubtotal + tax;

    // Update discount display
    discountElement.textContent = `-$${discount.toFixed(2)} (${percentage}%)`;
    discountElement.style.display = 'block';

    // Update total
    totalElement.textContent = `$${finalTotal.toFixed(2)}`;

    // Store discount in localStorage for checkout
    localStorage.setItem('cart_discount', JSON.stringify({ percentage, amount: discount }));
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('eliprogaming_cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElement = document.getElementById('cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }
}

// Toast notification system
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || document.getElementById('toast-container');
    if (!toastContainer) {
        // Create toast container if it doesn't exist
        const container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    document.getElementById('toast-container').appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});