<?php
// Admin Configuration - DietBloom
// Change these credentials for security

// Admin Login Credentials
define('ADMIN_EMAIL', 'admin@dietbloom.com');
define('ADMIN_PASSWORD', 'DietBloom2024!');

// Database Configuration (if using PHP backend)
define('DB_HOST', 'localhost');
define('DB_NAME', 'dietbloom');
define('DB_USER', 'root');
define('DB_PASS', '');

// Security Settings
define('SESSION_TIMEOUT', 3600); // 1 hour in seconds
define('MAX_LOGIN_ATTEMPTS', 5);
define('LOGIN_LOCKOUT_TIME', 900); // 15 minutes in seconds

// File Upload Settings
define('MAX_FILE_SIZE', 5242880); // 5MB in bytes
define('ALLOWED_FILE_TYPES', ['txt', 'csv', 'xlsx']);

// Export Settings
define('EXPORT_DIR', 'exports/');
define('EXPORT_RETENTION_DAYS', 30);

// Email Settings (for notifications)
define('SMTP_HOST', 'smtp.gmail.com');
define('SMTP_PORT', 587);
define('SMTP_USERNAME', 'your-email@gmail.com');
define('SMTP_PASSWORD', 'your-app-password');
define('ADMIN_NOTIFICATION_EMAIL', 'admin@dietbloom.com');

// Firebase Configuration (same as frontend)
define('FIREBASE_API_KEY', 'AIzaSyCGdTeetxwF59s7hWJATFV-qHNOJMHFAxM');
define('FIREBASE_AUTH_DOMAIN', 'dietbloom.firebaseapp.com');
define('FIREBASE_DATABASE_URL', 'https://dietbloom-default-rtdb.firebaseio.com');
define('FIREBASE_PROJECT_ID', 'dietbloom');
define('FIREBASE_STORAGE_BUCKET', 'dietbloom.firebasestorage.app');
define('FIREBASE_MESSAGING_SENDER_ID', '547047021583');
define('FIREBASE_APP_ID', '1:547047021583:web:f9a8fedafef9ca7a81177a');

// Security Headers
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');
header('Strict-Transport-Security: max-age=31536000; includeSubDomains');

// Start session if not already started
if (session_status() == PHP_SESSION_NONE) {
    session_start();
}

// Check if admin is logged in (for PHP-based authentication)
function isAdminLoggedIn() {
    return isset($_SESSION['admin_logged_in']) && $_SESSION['admin_logged_in'] === true;
}

// Logout admin
function adminLogout() {
    session_destroy();
    header('Location: admin-login.php');
    exit();
}

// Validate admin credentials
function validateAdminCredentials($email, $password) {
    return $email === ADMIN_EMAIL && $password === ADMIN_PASSWORD;
}

// Log admin activity
function logAdminActivity($action, $details = '') {
    $logFile = 'admin-logs/' . date('Y-m-d') . '.log';
    $logEntry = date('Y-m-d H:i:s') . " - " . $_SESSION['admin_email'] . " - " . $action . " - " . $details . "\n";
    
    // Create logs directory if it doesn't exist
    if (!file_exists('admin-logs')) {
        mkdir('admin-logs', 0755, true);
    }
    
    file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);
}

// Sanitize input
function sanitizeInput($input) {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

// Generate secure token
function generateSecureToken() {
    return bin2hex(random_bytes(32));
}

// Validate CSRF token
function validateCSRFToken($token) {
    return isset($_SESSION['csrf_token']) && hash_equals($_SESSION['csrf_token'], $token);
}

// Set CSRF token
function setCSRFToken() {
    if (!isset($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = generateSecureToken();
    }
    return $_SESSION['csrf_token'];
}
?>
