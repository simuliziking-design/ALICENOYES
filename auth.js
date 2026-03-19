// ELIPROGAMING - Authentication JavaScript
// Handles login, register, and form validation

document.addEventListener('DOMContentLoaded', function() {
    // Initialize based on current page
    if (document.getElementById('login-form')) {
        initLoginForm();
    }
    if (document.getElementById('register-form')) {
        initRegisterForm();
    }
});

function initLoginForm() {
    const form = document.getElementById('login-form');
    const togglePassword = document.getElementById('toggle-login-password');
    const passwordInput = document.getElementById('login-password');

    // Password toggle
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const email = document.getElementById('login-email').value.trim();
        const password = passwordInput.value;
        const rememberMe = document.getElementById('remember-me').checked;

        if (validateLoginForm(email, password)) {
            // Simulate login process
            showLoading(this);
            setTimeout(() => {
                simulateLogin(email, password, rememberMe);
            }, 1500);
        }
    });
}

function initRegisterForm() {
    const form = document.getElementById('register-form');
    const togglePassword = document.getElementById('toggle-register-password');
    const passwordInput = document.getElementById('register-password');
    const confirmPasswordInput = document.getElementById('confirm-password');

    // Password toggle
    togglePassword.addEventListener('click', function() {
        const type = passwordInput.type === 'password' ? 'text' : 'password';
        passwordInput.type = type;
        this.textContent = type === 'password' ? '👁️' : '🙈';
    });

    // Real-time password confirmation validation
    confirmPasswordInput.addEventListener('input', function() {
        const password = passwordInput.value;
        const confirmPassword = this.value;

        if (confirmPassword && password !== confirmPassword) {
            this.setCustomValidity('Passwords do not match');
        } else {
            this.setCustomValidity('');
        }
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const username = document.getElementById('register-username').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        const agreeTerms = document.getElementById('agree-terms').checked;

        if (validateRegisterForm(username, email, password, confirmPassword, agreeTerms)) {
            // Simulate registration process
            showLoading(this);
            setTimeout(() => {
                simulateRegistration(username, email, password);
            }, 2000);
        }
    });
}

function validateLoginForm(email, password) {
    let isValid = true;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showFieldError('login-email', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showFieldError('login-email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('login-email');
    }

    // Password validation
    if (!password) {
        showFieldError('login-password', 'Password is required');
        isValid = false;
    } else if (password.length < 6) {
        showFieldError('login-password', 'Password must be at least 6 characters');
        isValid = false;
    } else {
        clearFieldError('login-password');
    }

    return isValid;
}

function validateRegisterForm(username, email, password, confirmPassword, agreeTerms) {
    let isValid = true;

    // Username validation
    if (!username) {
        showFieldError('register-username', 'Username is required');
        isValid = false;
    } else if (username.length < 3) {
        showFieldError('register-username', 'Username must be at least 3 characters');
        isValid = false;
    } else {
        clearFieldError('register-username');
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        showFieldError('register-email', 'Email is required');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        showFieldError('register-email', 'Please enter a valid email address');
        isValid = false;
    } else {
        clearFieldError('register-email');
    }

    // Password validation
    if (!password) {
        showFieldError('register-password', 'Password is required');
        isValid = false;
    } else if (password.length < 8) {
        showFieldError('register-password', 'Password must be at least 8 characters');
        isValid = false;
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        showFieldError('register-password', 'Password must contain at least one uppercase letter, one lowercase letter, and one number');
        isValid = false;
    } else {
        clearFieldError('register-password');
    }

    // Confirm password validation
    if (!confirmPassword) {
        showFieldError('confirm-password', 'Please confirm your password');
        isValid = false;
    } else if (password !== confirmPassword) {
        showFieldError('confirm-password', 'Passwords do not match');
        isValid = false;
    } else {
        clearFieldError('confirm-password');
    }

    // Terms agreement
    if (!agreeTerms) {
        showFieldError('agree-terms', 'You must agree to the terms and conditions');
        isValid = false;
    } else {
        clearFieldError('agree-terms');
    }

    return isValid;
}

function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const existingError = field.parentNode.querySelector('.error-message');

    if (existingError) {
        existingError.textContent = message;
    } else {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        field.parentNode.appendChild(errorDiv);
    }

    field.style.borderColor = 'var(--accent-color)';
}

function clearFieldError(fieldId) {
    const field = document.getElementById(fieldId);
    const errorMessage = field.parentNode.querySelector('.error-message');

    if (errorMessage) {
        errorMessage.remove();
    }

    field.style.borderColor = 'var(--border-color)';
}

function showLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Processing...';

    // Store original text for later restoration
    submitBtn.dataset.originalText = originalText;
}

function hideLoading(form) {
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = false;
    submitBtn.innerHTML = submitBtn.dataset.originalText;
}

function simulateLogin(email, password, rememberMe) {
    // Simulate API call - in real app, this would be an actual API request
    const form = document.getElementById('login-form');

    // For demo purposes, accept any email/password combination
    // In a real app, this would validate against a backend

    // Simulate successful login
    localStorage.setItem('user_logged_in', 'true');
    localStorage.setItem('user_email', email);

    if (rememberMe) {
        localStorage.setItem('remember_user', 'true');
    }

    showToast('Login successful! Welcome back!', 'success');

    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

function simulateRegistration(username, email, password) {
    // Simulate API call - in real app, this would be an actual API request
    const form = document.getElementById('register-form');

    // Simulate successful registration
    localStorage.setItem('user_registered', 'true');
    localStorage.setItem('user_email', email);
    localStorage.setItem('user_username', username);

    showToast('Registration successful! Welcome to ELIPROGAMING!', 'success');

    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

// Check if user is already logged in
function checkAuthStatus() {
    const isLoggedIn = localStorage.getItem('user_logged_in') === 'true';
    const userEmail = localStorage.getItem('user_email');

    if (isLoggedIn && userEmail) {
        // User is logged in, redirect to home if on login/register page
        if (window.location.pathname.includes('login.html') || window.location.pathname.includes('register.html')) {
            window.location.href = 'index.html';
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('user_logged_in');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_username');
    localStorage.removeItem('remember_user');

    showToast('Logged out successfully.', 'info');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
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

// Forgot password functionality
function initForgotPassword() {
    const forgotPasswordLink = document.getElementById('forgot-password-link');
    const forgotPasswordForm = document.getElementById('forgot-password-form');

    if (forgotPasswordLink && forgotPasswordForm) {
        forgotPasswordLink.addEventListener('click', function(e) {
            e.preventDefault();
            document.getElementById('login-form').style.display = 'none';
            forgotPasswordForm.style.display = 'block';
        });

        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('forgot-email').value.trim();

            if (email) {
                // Simulate password reset
                showToast('Password reset link sent to your email!', 'success');
                setTimeout(() => {
                    document.getElementById('login-form').style.display = 'block';
                    forgotPasswordForm.style.display = 'none';
                }, 2000);
            } else {
                showToast('Please enter your email address.', 'error');
            }
        });
    }
}

// Initialize forgot password on login page
document.addEventListener('DOMContentLoaded', function() {
    initForgotPassword();
    checkAuthStatus();
});

// Add CSS for error messages and loading spinner
const style = document.createElement('style');
style.textContent = `
    .error-message {
        color: var(--accent-color);
        font-size: 0.9rem;
        margin-top: 5px;
        animation: shake 0.3s ease;
    }

    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }

    .loading-spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        border-top-color: var(--text-light);
        animation: spin 1s ease-in-out infinite;
        margin-right: 8px;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .auth-form input:focus {
        border-color: var(--primary-color);
        box-shadow: 0 0 10px rgba(0, 212, 255, 0.3);
    }
`;
document.head.appendChild(style);