// Admin Script - DietBloom
// Admin credentials (in production, use proper authentication)
const ADMIN_CREDENTIALS = {
    email: 'admin@dietbloom.com',
    password: 'DietBloom2024!'
};

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.toggle-password i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleBtn.classList.remove('fa-eye');
        toggleBtn.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleBtn.classList.remove('fa-eye-slash');
        toggleBtn.classList.add('fa-eye');
    }
}

// Handle admin login
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('admin-login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Validate credentials
            if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
                // Store admin session
                sessionStorage.setItem('adminLoggedIn', 'true');
                sessionStorage.setItem('adminEmail', email);
                
                // Show success message
                Swal.fire({
                    title: 'Login Successful!',
                    text: 'Welcome to DietBloom Admin Dashboard',
                    icon: 'success',
                    confirmButtonColor: '#245431'
                }).then(() => {
                    // Redirect to dashboard
                    window.location.href = 'admin-dashboard.php';
                });
            } else {
                // Show error message
                Swal.fire({
                    title: 'Login Failed',
                    text: 'Invalid email or password. Please try again.',
                    icon: 'error',
                    confirmButtonColor: '#ee6b49'
                });
            }
        });
    }
});

// Check if admin is logged in
function checkAdminAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'admin-login.php';
        return false;
    }
    return true;
}

// Logout function
function logout() {
    Swal.fire({
        title: 'Logout',
        text: 'Are you sure you want to logout?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#ee6b49',
        cancelButtonColor: '#245431'
    }).then((result) => {
        if (result.isConfirmed) {
            sessionStorage.removeItem('adminLoggedIn');
            sessionStorage.removeItem('adminEmail');
            window.location.href = 'admin-login.php';
        }
    });
}

// Export functions
function exportAllEmails() {
    // This will be implemented in admin-dashboard.js
    console.log('Export all emails');
}

function exportProductEmails() {
    // This will be implemented in admin-dashboard.js
    console.log('Export product emails');
}

function exportDateRange() {
    // This will be implemented in admin-dashboard.js
    console.log('Export date range');
}
