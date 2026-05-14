// Classic Hotel Management - Authentication JavaScript

// User Management
class UserManager {
    constructor() {
        this.users = this.loadUsers();
        this.currentUser = this.loadCurrentUser();
    }

    loadUsers() {
        const stored = localStorage.getItem('classichotel_users');
        return stored ? JSON.parse(stored) : this.getDefaultUsers();
    }

    getDefaultUsers() {
        return [
            {
                id: 1,
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@classichotel.com',
                password: 'admin123',
                role: 'General Manager',
                hotelName: 'Classic Hotel Headquarters',
                phone: '+1 (555) 123-4567',
                createdAt: new Date().toISOString()
            }
        ];
    }

    saveUsers() {
        localStorage.setItem('classichotel_users', JSON.stringify(this.users));
    }

    loadCurrentUser() {
        const stored = localStorage.getItem('classichotel_current_user');
        return stored ? JSON.parse(stored) : null;
    }

    saveCurrentUser(user) {
        if (user) {
            localStorage.setItem('classichotel_current_user', JSON.stringify(user));
        } else {
            localStorage.removeItem('classichotel_current_user');
        }
        this.currentUser = user;
    }

    authenticateUser(email, password) {
        const user = this.users.find(u => u.email === email && u.password === password);
        if (user) {
            this.saveCurrentUser(user);
            return { success: true, user };
        }
        return { success: false, error: 'Invalid email or password' };
    }

    registerUser(userData) {
        // Check if user already exists
        if (this.users.find(u => u.email === userData.email)) {
            return { success: false, error: 'User with this email already exists' };
        }

        const newUser = {
            id: Date.now(),
            ...userData,
            createdAt: new Date().toISOString()
        };

        this.users.push(newUser);
        this.saveUsers();
        
        return { success: true, user: newUser };
    }

    logout() {
        this.saveCurrentUser(null);
    }
}

const userManager = new UserManager();

// Form Validation
function validateLoginForm() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Clear previous errors
    hideError('loginError');
    hideSuccess('loginSuccess');

    // Basic validation
    if (!email || !password) {
        showError('loginError', 'Please enter both email and password');
        return false;
    }

    if (!validateEmail(email)) {
        showError('loginError', 'Please enter a valid email address');
        return false;
    }

    if (password.length < 6) {
        showError('loginError', 'Password must be at least 6 characters');
        return false;
    }

    return true;
}

function validateSignupForm() {
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const role = document.getElementById('role').value;
    const hotelName = document.getElementById('hotelName').value.trim();
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;

    // Clear previous errors
    hideError('signupError');
    hideSuccess('signupSuccess');

    // Validation
    const errors = [];

    if (!firstName) errors.push('First name is required');
    if (!lastName) errors.push('Last name is required');
    if (!email) errors.push('Email is required');
    if (!phone) errors.push('Phone number is required');
    if (!role) errors.push('Role is required');
    if (!hotelName) errors.push('Hotel/Company name is required');
    if (!password) errors.push('Password is required');
    if (!confirmPassword) errors.push('Password confirmation is required');

    if (!validateEmail(email)) {
        errors.push('Please enter a valid email address');
    }

    if (password.length < 8) {
        errors.push('Password must be at least 8 characters');
    }

    if (password !== confirmPassword) {
        errors.push('Passwords do not match');
    }

    if (!agreeTerms) {
        errors.push('You must agree to the Terms of Service');
    }

    if (errors.length > 0) {
        showError('signupError', errors.join('<br>'));
        return false;
    }

    return true;
}

function validateForgotPasswordForm() {
    const email = document.getElementById('resetEmail').value.trim();

    // Clear previous errors
    hideError('forgotError');
    hideSuccess('forgotSuccess');

    if (!email) {
        showError('forgotError', 'Please enter your email address');
        return false;
    }

    if (!validateEmail(email)) {
        showError('forgotError', 'Please enter a valid email address');
        return false;
    }

    return true;
}

// Utility Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.innerHTML = message;
        errorElement.classList.add('show');
    }
}

function hideError(elementId) {
    const errorElement = document.getElementById(elementId);
    if (errorElement) {
        errorElement.classList.remove('show');
    }
}

function showSuccess(elementId, message) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.innerHTML = message;
        successElement.classList.add('show');
    }
}

function hideSuccess(elementId) {
    const successElement = document.getElementById(elementId);
    if (successElement) {
        successElement.classList.remove('show');
    }
}

function togglePassword(inputId, button) {
    const input = document.getElementById(inputId);
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function setButtonLoading(buttonId, loading) {
    const button = document.getElementById(buttonId);
    if (button) {
        button.disabled = loading;
        if (loading) {
            button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        } else {
            // Restore original button text based on form
            if (buttonId === 'loginBtn') {
                button.innerHTML = '<i class="fas fa-sign-in-alt" style="margin-right: 8px;"></i>Sign In';
            } else if (buttonId === 'signupBtn') {
                button.innerHTML = '<i class="fas fa-user-plus" style="margin-right: 8px;"></i>Create Account';
            } else if (buttonId === 'resetBtn') {
                button.innerHTML = '<i class="fas fa-paper-plane" style="margin-right: 8px;"></i>Send Reset Link';
            }
        }
    }
}

// Login Handler
function doLogin() {
    if (!validateLoginForm()) return;

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    setButtonLoading('loginBtn', true);

    // Simulate API call
    setTimeout(() => {
        const result = userManager.authenticateUser(email, password);
        
        setButtonLoading('loginBtn', false);

        if (result.success) {
            showSuccess('loginSuccess', 'Login successful! Redirecting...');
            
            // Store remember me preference
            if (document.getElementById('rememberMe').checked) {
                localStorage.setItem('classichotel_remember_email', email);
            } else {
                localStorage.removeItem('classichotel_remember_email');
            }

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1500);
        } else {
            showError('loginError', result.error);
        }
    }, 1000);
}

// Signup Handler
function doRegister() {
    if (!validateSignupForm()) return;

    const userData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('signupEmail').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        role: document.getElementById('role').value,
        hotelName: document.getElementById('hotelName').value.trim(),
        password: document.getElementById('signupPassword').value,
        newsletter: document.getElementById('newsletter').checked
    };

    setButtonLoading('signupBtn', true);

    // Simulate API call
    setTimeout(() => {
        const result = userManager.registerUser(userData);
        
        setButtonLoading('signupBtn', false);

        if (result.success) {
            showSuccess('signupSuccess', 'Account created successfully! Redirecting to login...');
            
            setTimeout(() => {
                window.location.href = 'login.html';
            }, 2000);
        } else {
            showError('signupError', result.error);
        }
    }, 1500);
}

// Forgot Password Handler
function doForgotPassword() {
    if (!validateForgotPasswordForm()) return;

    const email = document.getElementById('resetEmail').value.trim();

    setButtonLoading('resetBtn', true);

    // Simulate API call
    setTimeout(() => {
        setButtonLoading('resetBtn', false);
        
        // Show success state
        document.getElementById('forgotPasswordForm').style.display = 'none';
        document.getElementById('successState').classList.add('active');
        
        // Store reset request (in real app, this would be handled by backend)
        const resetRequests = JSON.parse(localStorage.getItem('classichotel_reset_requests') || '[]');
        resetRequests.push({
            email: email,
            token: 'reset_' + Date.now(),
            createdAt: new Date().toISOString(),
            expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours
        });
        localStorage.setItem('classichotel_reset_requests', JSON.stringify(resetRequests));
    }, 1500);
}

function resendEmail() {
    const email = document.getElementById('resetEmail').value.trim();
    showToast('Resending reset email...', 'info');
    
    setTimeout(() => {
        showToast('Reset email sent successfully!', 'success');
    }, 1000);
}

function resetWithPhone() {
    showToast('Phone reset coming soon!', 'info');
}

function contactSupport() {
    showToast('Redirecting to support...', 'info');
    setTimeout(() => {
        window.location.href = 'contact.html';
    }, 1000);
}

// Social Login (Mock)
function socialLogin(provider) {
    showToast(`Connecting to ${provider}...`, 'info');
    
    setTimeout(() => {
        showToast(`${provider} login coming soon!`, 'warning');
    }, 1500);
}

function socialSignup(provider) {
    showToast(`Connecting to ${provider}...`, 'info');
    
    setTimeout(() => {
        showToast(`${provider} signup coming soon!`, 'warning');
    }, 1500);
}

// Logout Handler
function doLogout() {
    if (confirm('Are you sure you want to logout?')) {
        userManager.logout();
        showToast('Logging out...', 'info');
        
        setTimeout(() => {
            window.location.href = 'hotels.html';
        }, 1000);
    }
}

// Toast Notification (reused from main.js but included for standalone auth pages)
function showToast(message, type = 'info', duration = 3000) {
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container';
        toastContainer.style.cssText = `
            position: fixed; top: 20px; right: 20px; z-index: 200;
            display: flex; flex-direction: column; gap: 8px;
        `;
        document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.style.cssText = `
        padding: 14px 20px;
        border-radius: 10px;
        font-size: 13px;
        font-weight: 500;
        display: flex; align-items: center; gap: 10px;
        animation: toastIn 0.3s ease;
        min-width: 280px;
        border: 1px solid var(--border);
        background: var(--card);
        box-shadow: var(--shadow-lg);
    `;

    const icon = getToastIcon(type);
    toast.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;

    toastContainer.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.3s ease';
        setTimeout(() => {
            if (toast.parentNode) {
                toast.parentNode.removeChild(toast);
            }
        }, 300);
    }, duration);
}

function getToastIcon(type) {
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    return icons[type] || icons.info;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Load remember me email if exists
    const rememberedEmail = localStorage.getItem('classichotel_remember_email');
    if (rememberedEmail) {
        const emailField = document.getElementById('loginEmail');
        if (emailField) {
            emailField.value = rememberedEmail;
            document.getElementById('rememberMe').checked = true;
        }
    }

    // Set up form submissions
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            doLogin();
        });
    }

    const signupForm = document.getElementById('signupForm');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            doRegister();
        });
    }

    const forgotForm = document.getElementById('forgotPasswordForm');
    if (forgotForm) {
        forgotForm.addEventListener('submit', function(e) {
            e.preventDefault();
            doForgotPassword();
        });
    }

    // Add enter key support for login
    const loginPassword = document.getElementById('loginPassword');
    if (loginPassword) {
        loginPassword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                doLogin();
            }
        });
    }

    // Add enter key support for signup
    const confirmPassword = document.getElementById('confirmPassword');
    if (confirmPassword) {
        confirmPassword.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                doRegister();
            }
        });
    }

    // Check if user is already logged in
    if (userManager.currentUser && window.location.pathname.includes('login.html')) {
        window.location.href = 'dashboard.html';
    }
});

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes toastIn {
        from { opacity: 0; transform: translateX(40px); }
        to { opacity: 1; transform: translateX(0); }
    }
    
    @keyframes toastOut {
        from { opacity: 1; transform: translateX(0); }
        to { opacity: 0; transform: translateX(40px); }
    }
`;
document.head.appendChild(style);
