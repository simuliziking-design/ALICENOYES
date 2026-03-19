// ELIPROGAMING - Admin Panel JavaScript
// Handles admin dashboard functionality, CRUD operations, and data management

document.addEventListener('DOMContentLoaded', function() {
    if (document.querySelector('.admin-dashboard')) {
        initAdminPanel();
    }
});

// Sample data for admin panel
let adminProducts = [
    { id: 1, title: "Cyberpunk 2077", price: 49.99, oldPrice: 59.99, category: "pc-games", platform: "PC", stock: 15, featured: true, image: "🎮" },
    { id: 2, title: "PlayStation 5 Controller", price: 69.99, oldPrice: null, category: "accessories", platform: "PlayStation", stock: 25, featured: false, image: "🎯" },
    { id: 3, title: "Gaming Headset Pro", price: 89.99, oldPrice: 119.99, category: "accessories", platform: "Multi-platform", stock: 12, featured: true, image: "🎧" },
    { id: 4, title: "Steam Gift Card $50", price: 50.00, oldPrice: null, category: "gift-cards", platform: "PC", stock: 100, featured: false, image: "🎁" },
    { id: 5, title: "The Last of Us Part II", price: 39.99, oldPrice: 49.99, category: "playstation", platform: "PlayStation", stock: 8, featured: true, image: "🕹️" }
];

let adminOrders = [
    { id: 1, customer: "John Doe", product: "Cyberpunk 2077", amount: 49.99, date: "2024-01-15", status: "completed", payment: "paid" },
    { id: 2, customer: "Jane Smith", product: "Gaming Headset Pro", amount: 89.99, date: "2024-01-14", status: "processing", payment: "paid" },
    { id: 3, customer: "Mike Johnson", product: "PlayStation 5 Controller", amount: 69.99, date: "2024-01-13", status: "shipped", payment: "paid" },
    { id: 4, customer: "Sarah Wilson", product: "Steam Gift Card $50", amount: 50.00, date: "2024-01-12", status: "pending", payment: "pending" }
];

let adminUsers = [
    { id: 1, username: "johndoe", email: "john@example.com", role: "customer", status: "active", joinDate: "2024-01-01" },
    { id: 2, username: "janesmith", email: "jane@example.com", role: "customer", status: "active", joinDate: "2024-01-02" },
    { id: 3, username: "admin", email: "admin@eliprogaming.com", role: "admin", status: "active", joinDate: "2023-12-01" }
];

let adminTestimonials = [
    { id: 1, name: "John Doe", message: "Amazing selection of games and super fast delivery!", rating: 5, status: "approved" },
    { id: 2, name: "Jane Smith", message: "Great prices and excellent customer service.", rating: 5, status: "approved" },
    { id: 3, name: "Mike Johnson", message: "The flash sales are incredible!", rating: 5, status: "pending" }
];

function initAdminPanel() {
    loadDashboardStats();
    initNavigation();
    initCurrentPage();
}

function initNavigation() {
    const navLinks = document.querySelectorAll('.admin-nav a');
    const sections = document.querySelectorAll('.admin-section');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');

            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));

            // Show target section
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.classList.add('active');
                // Load content for the section
                loadSectionContent(targetId);
            }
        });
    });
}

function initCurrentPage() {
    // Check URL hash or default to dashboard
    const hash = window.location.hash.substring(1) || 'dashboard';
    const targetLink = document.querySelector(`.admin-nav a[href="#${hash}"]`);
    if (targetLink) {
        targetLink.click();
    } else {
        // Default to dashboard
        document.querySelector('.admin-nav a[href="#dashboard"]').click();
    }
}

function loadSectionContent(sectionId) {
    switch (sectionId) {
        case 'dashboard':
            loadDashboardStats();
            break;
        case 'products':
            loadProductsManagement();
            break;
        case 'orders':
            loadOrdersManagement();
            break;
        case 'users':
            loadUsersManagement();
            break;
        case 'categories':
            loadCategoriesManagement();
            break;
        case 'offers':
            loadOffersManagement();
            break;
        case 'messages':
            loadMessagesManagement();
            break;
        case 'settings':
            loadSettingsManagement();
            break;
    }
}

function loadDashboardStats() {
    // Update dashboard statistics
    document.getElementById('total-products').textContent = adminProducts.length;
    document.getElementById('total-orders').textContent = adminOrders.length;
    document.getElementById('total-users').textContent = adminUsers.length;
    document.getElementById('total-revenue').textContent = '$' + adminOrders
        .filter(order => order.status === 'completed')
        .reduce((sum, order) => sum + order.amount, 0)
        .toFixed(2);

    // Load recent activities
    loadRecentActivities();
    loadRecentOrders();
}

function loadRecentActivities() {
    const activities = [
        { action: "New order received", time: "2 minutes ago", type: "order" },
        { action: "Product 'Cyberpunk 2077' updated", time: "1 hour ago", type: "product" },
        { action: "New user registered", time: "3 hours ago", type: "user" },
        { action: "Testimonial approved", time: "5 hours ago", type: "testimonial" }
    ];

    const activitiesList = document.getElementById('recent-activities');
    activitiesList.innerHTML = '';

    activities.forEach(activity => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="activity-icon ${activity.type}">${getActivityIcon(activity.type)}</div>
            <div class="activity-content">
                <p>${activity.action}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        `;
        activitiesList.appendChild(li);
    });
}

function getActivityIcon(type) {
    switch (type) {
        case 'order': return '📦';
        case 'product': return '🎮';
        case 'user': return '👤';
        case 'testimonial': return '💬';
        default: return '📝';
    }
}

function loadRecentOrders() {
    const recentOrders = adminOrders.slice(0, 5);
    const ordersTable = document.getElementById('recent-orders-table');

    ordersTable.innerHTML = `
        <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Amount</th>
            <th>Status</th>
        </tr>
    `;

    recentOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>$${order.amount}</td>
            <td><span class="status-badge ${order.status}">${order.status}</span></td>
        `;
        ordersTable.appendChild(row);
    });
}

function loadProductsManagement() {
    const productsTable = document.getElementById('products-table');
    productsTable.innerHTML = '';

    adminProducts.forEach(product => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td>
                <div class="product-info">
                    <div class="product-image">${product.image}</div>
                    <span>${product.title}</span>
                </div>
            </td>
            <td>$${product.price}</td>
            <td>${product.category}</td>
            <td>${product.stock}</td>
            <td><span class="status-badge ${product.featured ? 'featured' : 'normal'}">${product.featured ? 'Featured' : 'Normal'}</span></td>
            <td class="actions">
                <button class="btn-small edit-btn" onclick="editProduct(${product.id})">Edit</button>
                <button class="btn-small delete-btn" onclick="deleteProduct(${product.id})">Delete</button>
            </td>
        `;
        productsTable.appendChild(row);
    });

    // Initialize add product form
    initAddProductForm();
}

function initAddProductForm() {
    const form = document.getElementById('add-product-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            addNewProduct();
        });
    }
}

function addNewProduct() {
    const title = document.getElementById('product-title').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const oldPrice = document.getElementById('product-old-price').value ? parseFloat(document.getElementById('product-old-price').value) : null;
    const category = document.getElementById('product-category').value;
    const platform = document.getElementById('product-platform').value;
    const stock = parseInt(document.getElementById('product-stock').value);
    const featured = document.getElementById('product-featured').checked;
    const image = document.getElementById('product-image').value || '🎮';

    const newProduct = {
        id: adminProducts.length + 1,
        title,
        price,
        oldPrice,
        category,
        platform,
        stock,
        featured,
        image
    };

    adminProducts.push(newProduct);
    loadProductsManagement();
    document.getElementById('add-product-form').reset();
    showToast('Product added successfully!', 'success');
}

function editProduct(productId) {
    const product = adminProducts.find(p => p.id === productId);
    if (!product) return;

    // Populate form with product data
    document.getElementById('product-title').value = product.title;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-old-price').value = product.oldPrice || '';
    document.getElementById('product-category').value = product.category;
    document.getElementById('product-platform').value = product.platform;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-featured').checked = product.featured;
    document.getElementById('product-image').value = product.image;

    // Change form to edit mode
    const form = document.getElementById('add-product-form');
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = 'Update Product';
    submitBtn.onclick = () => updateProduct(productId);

    // Scroll to form
    document.querySelector('.add-product-section').scrollIntoView({ behavior: 'smooth' });
}

function updateProduct(productId) {
    const product = adminProducts.find(p => p.id === productId);
    if (!product) return;

    product.title = document.getElementById('product-title').value;
    product.price = parseFloat(document.getElementById('product-price').value);
    product.oldPrice = document.getElementById('product-old-price').value ? parseFloat(document.getElementById('product-old-price').value) : null;
    product.category = document.getElementById('product-category').value;
    product.platform = document.getElementById('product-platform').value;
    product.stock = parseInt(document.getElementById('product-stock').value);
    product.featured = document.getElementById('product-featured').checked;
    product.image = document.getElementById('product-image').value || '🎮';

    loadProductsManagement();
    document.getElementById('add-product-form').reset();
    const submitBtn = document.querySelector('#add-product-form button[type="submit"]');
    submitBtn.textContent = 'Add Product';
    submitBtn.onclick = null;
    showToast('Product updated successfully!', 'success');
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        adminProducts = adminProducts.filter(p => p.id !== productId);
        loadProductsManagement();
        showToast('Product deleted successfully!', 'success');
    }
}

function loadOrdersManagement() {
    const ordersTable = document.getElementById('orders-table');
    ordersTable.innerHTML = '';

    adminOrders.forEach(order => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.product}</td>
            <td>$${order.amount}</td>
            <td>${order.date}</td>
            <td><span class="status-badge ${order.payment}">${order.payment}</span></td>
            <td><span class="status-badge ${order.status}">${order.status}</span></td>
            <td class="actions">
                <select onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="processing" ${order.status === 'processing' ? 'selected' : ''}>Processing</option>
                    <option value="shipped" ${order.status === 'shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                    <option value="cancelled" ${order.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
        `;
        ordersTable.appendChild(row);
    });
}

function updateOrderStatus(orderId, newStatus) {
    const order = adminOrders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        showToast(`Order #${orderId} status updated to ${newStatus}!`, 'success');
        loadOrdersManagement();
    }
}

function loadUsersManagement() {
    const usersTable = document.getElementById('users-table');
    usersTable.innerHTML = '';

    adminUsers.forEach(user => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td><span class="role-badge ${user.role}">${user.role}</span></td>
            <td><span class="status-badge ${user.status}">${user.status}</span></td>
            <td>${user.joinDate}</td>
            <td class="actions">
                <button class="btn-small edit-btn" onclick="editUser(${user.id})">Edit</button>
                <button class="btn-small delete-btn" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        `;
        usersTable.appendChild(row);
    });
}

function editUser(userId) {
    const user = adminUsers.find(u => u.id === userId);
    if (!user) return;

    const newRole = prompt('Enter new role (admin/customer):', user.role);
    if (newRole && (newRole === 'admin' || newRole === 'customer')) {
        user.role = newRole;
        loadUsersManagement();
        showToast('User role updated!', 'success');
    }
}

function deleteUser(userId) {
    if (confirm('Are you sure you want to delete this user?')) {
        adminUsers = adminUsers.filter(u => u.id !== userId);
        loadUsersManagement();
        showToast('User deleted successfully!', 'success');
    }
}

function loadCategoriesManagement() {
    // Simple categories management
    const categories = ['pc-games', 'android-games', 'playstation', 'xbox', 'gift-cards', 'accessories'];
    const categoriesList = document.getElementById('categories-list');

    categoriesList.innerHTML = '';
    categories.forEach(category => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${category.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
            <div class="actions">
                <button class="btn-small edit-btn" onclick="editCategory('${category}')">Edit</button>
                <button class="btn-small delete-btn" onclick="deleteCategory('${category}')">Delete</button>
            </div>
        `;
        categoriesList.appendChild(li);
    });
}

function loadOffersManagement() {
    // Simple offers management interface
    const offersContent = document.getElementById('offers-content');
    offersContent.innerHTML = `
        <div class="offer-item">
            <h3>Flash Sale Banner</h3>
            <p>Current: "Up to 50% Off!"</p>
            <button class="btn-small edit-btn" onclick="editOffer('flash-sale')">Edit</button>
        </div>
        <div class="offer-item">
            <h3>Hero Section Content</h3>
            <p>Current: "Level Up Your Gaming Experience"</p>
            <button class="btn-small edit-btn" onclick="editOffer('hero')">Edit</button>
        </div>
    `;
}

function loadMessagesManagement() {
    const messagesList = document.getElementById('messages-list');
    messagesList.innerHTML = '';

    // Sample messages
    const messages = [
        { id: 1, name: "John Doe", email: "john@example.com", subject: "Shipping Question", message: "When will my order be shipped?", date: "2024-01-15", status: "unread" },
        { id: 2, name: "Jane Smith", email: "jane@example.com", subject: "Product Inquiry", message: "Do you have this game in stock?", date: "2024-01-14", status: "read" }
    ];

    messages.forEach(message => {
        const div = document.createElement('div');
        div.className = `message-item ${message.status}`;
        div.innerHTML = `
            <div class="message-header">
                <h4>${message.subject}</h4>
                <span class="message-date">${message.date}</span>
            </div>
            <div class="message-sender">
                <strong>${message.name}</strong> (${message.email})
            </div>
            <p class="message-content">${message.message}</p>
            <div class="message-actions">
                <button class="btn-small" onclick="markAsRead(${message.id})">${message.status === 'unread' ? 'Mark as Read' : 'Mark as Unread'}</button>
                <button class="btn-small delete-btn" onclick="deleteMessage(${message.id})">Delete</button>
            </div>
        `;
        messagesList.appendChild(div);
    });
}

function loadSettingsManagement() {
    // Settings form is already in HTML, just initialize if needed
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveSettings();
        });
    }
}

function saveSettings() {
    const siteName = document.getElementById('site-name').value;
    const contactEmail = document.getElementById('contact-email').value;
    const phone = document.getElementById('phone').value;
    const footerText = document.getElementById('footer-text').value;

    // In a real app, this would save to backend
    showToast('Settings saved successfully!', 'success');
}

// Utility functions
function showToast(message, type = 'info') {
    const toastContainer = document.querySelector('.toast-container') || document.getElementById('toast-container');
    if (!toastContainer) {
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

// Additional admin functions
function editCategory(category) {
    const newName = prompt('Enter new category name:', category);
    if (newName) {
        showToast('Category updated!', 'success');
    }
}

function deleteCategory(category) {
    if (confirm('Are you sure you want to delete this category?')) {
        showToast('Category deleted!', 'success');
    }
}

function editOffer(offerType) {
    const currentContent = offerType === 'flash-sale' ? 'Up to 50% Off!' : 'Level Up Your Gaming Experience';
    const newContent = prompt('Enter new content:', currentContent);
    if (newContent) {
        showToast('Offer updated!', 'success');
    }
}

function markAsRead(messageId) {
    showToast('Message marked as read!', 'success');
}

function deleteMessage(messageId) {
    if (confirm('Are you sure you want to delete this message?')) {
        showToast('Message deleted!', 'success');
    }
}