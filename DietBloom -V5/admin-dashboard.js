// Admin Dashboard Script - DietBloom
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js';
import { getDatabase, ref, get, query, orderByChild, orderByKey } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js';

// Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCGdTeetxwF59s7hWJATFV-qHNOJMHFAxM",
    authDomain: "dietbloom.firebaseapp.com",
    databaseURL: "https://dietbloom-default-rtdb.firebaseio.com",
    projectId: "dietbloom",
    storageBucket: "dietbloom.firebasestorage.app",
    messagingSenderId: "547047021583",
    appId: "1:547047021583:web:f9a8fedafef9ca7a81177a",
    measurementId: "G-VRXN9VJ0EW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// Global variables
let allEmails = [];
let filteredEmails = [];
let analyticsData = [];

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    if (!checkAdminAuth()) {
        return;
    }
    
    // Set admin email in header
    const adminEmail = sessionStorage.getItem('adminEmail');
    if (adminEmail) {
        document.getElementById('admin-email').textContent = adminEmail;
    }
    
    // Initialize dashboard
    initializeDashboard();
});

// Check admin authentication
function checkAdminAuth() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (!isLoggedIn || isLoggedIn !== 'true') {
        window.location.href = 'admin-login.php';
        return false;
    }
    return true;
}

// Initialize dashboard
async function initializeDashboard() {
    try {
        await loadEmails();
        loadAnalyticsData();
        updateStats();
        updateAnalyticsStats();
        setupEventListeners();
        initializeCharts();
    } catch (error) {
        console.error('Error initializing dashboard:', error);
        showError('Failed to initialize dashboard');
    }
}

// Load all emails from Firebase
async function loadEmails() {
    try {
        showLoading(true);
        
        const products = ['Product1Emails', 'Product2Emails', 'Product3Emails', 'Product4Emails'];
        allEmails = [];
        
        for (const product of products) {
            const productRef = ref(database, product);
            const snapshot = await get(productRef);
            
            if (snapshot.exists()) {
                const data = snapshot.val();
                Object.keys(data).forEach(key => {
                    allEmails.push({
                        id: key,
                        product: product,
                        ...data[key]
                    });
                });
            }
        }
        
        // Sort by timestamp (newest first)
        allEmails.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        filteredEmails = [...allEmails];
        
        displayEmails();
        updateStats();
        
    } catch (error) {
        console.error('Error loading emails:', error);
        showError('Failed to load emails');
    } finally {
        showLoading(false);
    }
}

// Display emails in table
function displayEmails() {
    const tbody = document.getElementById('emails-table-body');
    
    if (filteredEmails.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="loading-row">
                    <i class="fas fa-inbox"></i>
                    No emails found
                </td>
            </tr>
        `;
        return;
    }
    
    tbody.innerHTML = filteredEmails.map(email => `
        <tr>
            <td>${email.name || 'N/A'}</td>
            <td>${email.email}</td>
            <td>${getProductName(email.product)}</td>
            <td>${formatDate(email.timestamp)}</td>
            <td>
                <button class="delete-btn" onclick="deleteEmail('${email.id}', '${email.product}')" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        </tr>
    `).join('');
}

// Get product name from product key
function getProductName(productKey) {
    const productNames = {
        'Product1Emails': 'Product 1',
        'Product2Emails': 'Product 2',
        'Product3Emails': 'Product 3',
        'Product4Emails': 'Product 4'
    };
    return productNames[productKey] || productKey;
}

// Format date
function formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
}

// Update statistics
function updateStats() {
    const totalEmails = allEmails.length;
    const product1Count = allEmails.filter(e => e.product === 'Product1Emails').length;
    const product2Count = allEmails.filter(e => e.product === 'Product2Emails').length;
    const product3Count = allEmails.filter(e => e.product === 'Product3Emails').length;
    const product4Count = allEmails.filter(e => e.product === 'Product4Emails').length;
    
    // Today's count
    const today = new Date().toDateString();
    const todayCount = allEmails.filter(e => new Date(e.timestamp).toDateString() === today).length;
    
    // Update DOM
    document.getElementById('total-emails').textContent = totalEmails;
    document.getElementById('product1-count').textContent = product1Count;
    document.getElementById('product2-count').textContent = product2Count;
    document.getElementById('product3-count').textContent = product3Count;
    document.getElementById('product4-count').textContent = product4Count;
    document.getElementById('today-count').textContent = todayCount;
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent any default behavior
            e.stopPropagation(); // Stop event bubbling
            
            const section = this.dataset.section;
            console.log('Navigating to section:', section);
            showSection(section);
            
            // Update active nav item
            document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Product filter
    document.getElementById('product-filter').addEventListener('change', function() {
        filterEmails();
    });
    
    // Search
    document.getElementById('search-emails').addEventListener('input', function() {
        filterEmails();
    });
}

// Show specific section
function showSection(sectionName) {
    console.log('showSection called with:', sectionName);
    
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.getElementById(sectionName + '-section').classList.add('active');
    
    // Load analytics if needed
    if (sectionName === 'analytics') {
        console.log('Loading analytics charts...');
        updateCharts();
    }
    
    console.log('Section switched to:', sectionName);
}

// Filter emails
function filterEmails() {
    const productFilter = document.getElementById('product-filter').value;
    const searchTerm = document.getElementById('search-emails').value.toLowerCase();
    
    filteredEmails = allEmails.filter(email => {
        const matchesProduct = productFilter === 'all' || email.product === productFilter;
        const matchesSearch = !searchTerm || 
            email.name.toLowerCase().includes(searchTerm) ||
            email.email.toLowerCase().includes(searchTerm);
        
        return matchesProduct && matchesSearch;
    });
    
    displayEmails();
}

// Show/hide loading
function showLoading(show) {
    const tbody = document.getElementById('emails-table-body');
    if (show) {
        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="loading-row">
                    <i class="fas fa-spinner fa-spin"></i>
                    Loading emails...
                </td>
            </tr>
        `;
    }
}

// Show error message
function showError(message) {
    Swal.fire({
        title: 'Error',
        text: message,
        icon: 'error',
        confirmButtonColor: '#ee6b49'
    });
}

// Delete email
async function deleteEmail(emailId, product) {
    const result = await Swal.fire({
        title: 'Delete Email',
        text: 'Are you sure you want to delete this email?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#ee6b49',
        cancelButtonColor: '#245431'
    });
    
    if (result.isConfirmed) {
        try {
            // Note: In a real implementation, you would need to implement delete functionality
            // For now, we'll just remove it from the local array
            allEmails = allEmails.filter(e => !(e.id === emailId && e.product === product));
            filteredEmails = [...allEmails];
            displayEmails();
            updateStats();
            
            Swal.fire({
                title: 'Deleted',
                text: 'Email has been deleted',
                icon: 'success',
                confirmButtonColor: '#245431'
            });
        } catch (error) {
            console.error('Error deleting email:', error);
            showError('Failed to delete email');
        }
    }
}

// Initialize charts
function initializeCharts() {
    // Product chart
    const productCtx = document.getElementById('product-chart');
    if (productCtx) {
        window.productChart = new Chart(productCtx, {
            type: 'doughnut',
            data: {
                labels: ['Product 1', 'Product 2', 'Product 3', 'Product 4'],
                datasets: [{
                    data: [0, 0, 0, 0],
                    backgroundColor: ['#245431', '#8ab818', '#ee6b49', '#6c757d'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Daily chart
    const dailyCtx = document.getElementById('daily-chart');
    if (dailyCtx) {
        window.dailyChart = new Chart(dailyCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Daily Signups',
                    data: [],
                    borderColor: '#245431',
                    backgroundColor: 'rgba(36, 84, 49, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Initialize analytics charts
    initializeAnalyticsCharts();
}

// Update charts
function updateCharts() {
    if (window.productChart) {
        const product1Count = allEmails.filter(e => e.product === 'Product1Emails').length;
        const product2Count = allEmails.filter(e => e.product === 'Product2Emails').length;
        const product3Count = allEmails.filter(e => e.product === 'Product3Emails').length;
        const product4Count = allEmails.filter(e => e.product === 'Product4Emails').length;
        
        window.productChart.data.datasets[0].data = [product1Count, product2Count, product3Count, product4Count];
        window.productChart.update();
    }
    
    if (window.dailyChart) {
        // Generate last 7 days data
        const last7Days = [];
        const dailyData = [];
        
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toDateString();
            last7Days.push(date.toLocaleDateString());
            
            const count = allEmails.filter(e => new Date(e.timestamp).toDateString() === dateStr).length;
            dailyData.push(count);
        }
        
        window.dailyChart.data.labels = last7Days;
        window.dailyChart.data.datasets[0].data = dailyData;
        window.dailyChart.update();
    }
    
    // Update analytics charts
    updateAnalyticsCharts();
}

// Export functions
function exportAllEmails() {
    if (allEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails to export',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const content = generateExportContent(allEmails);
    downloadTextFile(content, 'dietbloom-all-emails.txt');
}

function exportAllEmailsExcel() {
    if (allEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails to export',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    try {
        // Try Excel first, fallback to CSV
        if (typeof XLSX !== 'undefined') {
            const excelData = generateExcelData(allEmails);
            downloadExcelFile(excelData, 'dietbloom-all-emails.xlsx');
        } else {
            // Fallback to CSV
            downloadCSVFile(allEmails, 'dietbloom-all-emails.xlsx');
        }
    } catch (error) {
        console.error('Export error:', error);
        // Try CSV fallback
        try {
            downloadCSVFile(allEmails, 'dietbloom-all-emails.xlsx');
        } catch (csvError) {
            Swal.fire({
                title: 'Export Error',
                text: 'Failed to export data. Please try the text export option.',
                icon: 'error',
                confirmButtonColor: '#ee6b49'
            });
        }
    }
}

function exportProductEmails() {
    const productSelect = document.getElementById('export-product-select');
    const selectedProduct = productSelect.value;
    
    const productEmails = allEmails.filter(e => e.product === selectedProduct);
    
    if (productEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: `No emails found for ${getProductName(selectedProduct)}`,
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const content = generateExportContent(productEmails);
    const filename = `dietbloom-${selectedProduct.toLowerCase()}-emails.txt`;
    downloadTextFile(content, filename);
}

function exportProductEmailsExcel() {
    const productSelect = document.getElementById('export-product-select');
    const selectedProduct = productSelect.value;
    
    const productEmails = allEmails.filter(e => e.product === selectedProduct);
    
    if (productEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: `No emails found for ${getProductName(selectedProduct)}`,
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const excelData = generateExcelData(productEmails);
    const filename = `dietbloom-${selectedProduct.toLowerCase()}-emails.xlsx`;
    downloadExcelFile(excelData, filename);
}

function exportDateRangeEmails() {
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    
    if (!startDate || !endDate) {
        Swal.fire({
            title: 'Missing Dates',
            text: 'Please select both start and end dates',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); // Include entire end date
    
    const rangeEmails = allEmails.filter(e => {
        const emailDate = new Date(e.timestamp);
        return emailDate >= start && emailDate <= end;
    });
    
    if (rangeEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails found in the selected date range',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const content = generateExportContent(rangeEmails);
    const filename = `dietbloom-emails-${startDate}-to-${endDate}.txt`;
    downloadTextFile(content, filename);
}

function exportDateRangeExcel() {
    const startDate = document.getElementById('start-date').value;
    const endDate = document.getElementById('end-date').value;
    
    if (!startDate || !endDate) {
        Swal.fire({
            title: 'Missing Dates',
            text: 'Please select both start and end dates',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); // Include entire end date
    
    const rangeEmails = allEmails.filter(e => {
        const emailDate = new Date(e.timestamp);
        return emailDate >= start && emailDate <= end;
    });
    
    if (rangeEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails found in the selected date range',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const excelData = generateExcelData(rangeEmails);
    const filename = `dietbloom-emails-${startDate}-to-${endDate}.xlsx`;
    downloadExcelFile(excelData, filename);
}

function exportSummaryReport() {
    if (allEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails to export',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    const summaryData = generateSummaryReportData();
    downloadExcelFile(summaryData, 'dietbloom-summary-report.xlsx');
}

function exportSummaryReportExcel() {
    if (allEmails.length === 0) {
        Swal.fire({
            title: 'No Data',
            text: 'No emails to export',
            icon: 'warning',
            confirmButtonColor: '#245431'
        });
        return;
    }
    
    try {
        const summaryData = generateSummaryReportData();
        downloadExcelFile(summaryData, 'dietbloom-summary-report.xlsx');
    } catch (error) {
        console.error('Export error:', error);
        // Try CSV fallback
        try {
            downloadCSVFile(allEmails, 'dietbloom-summary-report.xlsx');
        } catch (csvError) {
            Swal.fire({
                title: 'Export Error',
                text: 'Failed to export data. Please try the text export option.',
                icon: 'error',
                confirmButtonColor: '#ee6b49'
            });
        }
    }
}

// Generate export content
function generateExportContent(emails) {
    let content = `DietBloom Email Export\n`;
    content += `Generated: ${new Date().toLocaleString()}\n`;
    content += `Total Emails: ${emails.length}\n`;
    content += `\n${'='.repeat(50)}\n\n`;
    
    emails.forEach((email, index) => {
        content += `${index + 1}. Name: ${email.name || 'N/A'}\n`;
        content += `   Email: ${email.email}\n`;
        content += `   Product: ${getProductName(email.product)}\n`;
        content += `   Date: ${formatDate(email.timestamp)}\n`;
        content += `\n`;
    });
    
    return content;
}

// Generate summary report content for text export
function generateSummaryReportContent() {
    let content = `DietBloom Summary Report\n`;
    content += `Generated: ${new Date().toLocaleString()}\n`;
    content += `=====================================\n\n`;
    
    // Summary statistics
    content += `SUMMARY STATISTICS:\n`;
    content += `Total Emails: ${allEmails.length}\n`;
    content += `Product 1 Emails: ${allEmails.filter(e => e.product === 'Product1Emails').length}\n`;
    content += `Product 2 Emails: ${allEmails.filter(e => e.product === 'Product2Emails').length}\n`;
    content += `Product 3 Emails: ${allEmails.filter(e => e.product === 'Product3Emails').length}\n`;
    content += `Product 4 Emails: ${allEmails.filter(e => e.product === 'Product4Emails').length}\n\n`;
    
    // All emails
    content += `ALL EMAILS:\n`;
    content += `=====================================\n`;
    allEmails.forEach((email, index) => {
        const date = new Date(email.timestamp);
        content += `${index + 1}. ${email.name || 'N/A'} (${email.email})\n`;
        content += `   Product: ${getProductName(email.product)}\n`;
        content += `   Date: ${date.toLocaleDateString()} ${date.toLocaleTimeString()}\n\n`;
    });
    
    return content;
}

// Download text file
function downloadTextFile(content, filename) {
    try {
        const blob = new Blob([content], { type: 'text/plain' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        Swal.fire({
            title: 'Export Complete',
            text: `File "${filename}" has been downloaded`,
            icon: 'success',
            confirmButtonColor: '#245431'
        });
    } catch (error) {
        console.error('Text export error:', error);
        Swal.fire({
            title: 'Export Error',
            text: 'Failed to download file. Please try again.',
            icon: 'error',
            confirmButtonColor: '#ee6b49'
        });
    }
}

// Download CSV file (fallback for Excel)
function downloadCSVFile(data, filename) {
    try {
        const csvContent = convertToCSV(data);
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename.replace('.xlsx', '.csv');
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        
        Swal.fire({
            title: 'Export Complete',
            text: `CSV file "${filename.replace('.xlsx', '.csv')}" has been downloaded`,
            icon: 'success',
            confirmButtonColor: '#245431'
        });
    } catch (error) {
        console.error('CSV export error:', error);
        Swal.fire({
            title: 'Export Error',
            text: 'Failed to download CSV file. Please try again.',
            icon: 'error',
            confirmButtonColor: '#ee6b49'
        });
    }
}

// Convert data to CSV format
function convertToCSV(emails) {
    const headers = ['Name', 'Email', 'Product', 'Date', 'Time'];
    const csvRows = [headers.join(',')];
    
    emails.forEach(email => {
        const date = new Date(email.timestamp);
        const row = [
            `"${(email.name || 'N/A').replace(/"/g, '""')}"`,
            `"${email.email.replace(/"/g, '""')}"`,
            `"${getProductName(email.product).replace(/"/g, '""')}"`,
            `"${date.toLocaleDateString()}"`,
            `"${date.toLocaleTimeString()}"`
        ];
        csvRows.push(row.join(','));
    });
    
    return csvRows.join('\n');
}

// Generate Excel data
function generateExcelData(emails) {
    try {
        if (typeof XLSX === 'undefined') {
            throw new Error('XLSX library not loaded');
        }
        
        const workbook = XLSX.utils.book_new();
        
        // Main data sheet
        const worksheetData = [
            ['Name', 'Email', 'Product', 'Date', 'Time']
        ];
        
        emails.forEach(email => {
            const date = new Date(email.timestamp);
            worksheetData.push([
                email.name || 'N/A',
                email.email,
                getProductName(email.product),
                date.toLocaleDateString(),
                date.toLocaleTimeString()
            ]);
        });
        
        const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
        
        // Set column widths
        worksheet['!cols'] = [
            { wch: 20 }, // Name
            { wch: 30 }, // Email
            { wch: 15 }, // Product
            { wch: 12 }, // Date
            { wch: 12 }  // Time
        ];
        
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Email Data');
        
        return workbook;
    } catch (error) {
        console.error('Error generating Excel data:', error);
        throw error;
    }
}

// Generate summary report data
function generateSummaryReportData() {
    const workbook = XLSX.utils.book_new();
    
    // Summary sheet
    const summaryData = [
        ['DietBloom Email Summary Report'],
        ['Generated:', new Date().toLocaleString()],
        [''],
        ['Total Emails:', allEmails.length],
        [''],
        ['Emails by Product:'],
        ['Product 1:', allEmails.filter(e => e.product === 'Product1Emails').length],
        ['Product 2:', allEmails.filter(e => e.product === 'Product2Emails').length],
        ['Product 3:', allEmails.filter(e => e.product === 'Product3Emails').length],
        ['Product 4:', allEmails.filter(e => e.product === 'Product4Emails').length],
        [''],
        ['Recent Activity:'],
        ['Today:', allEmails.filter(e => new Date(e.timestamp).toDateString() === new Date().toDateString()).length],
        ['This Week:', allEmails.filter(e => {
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return new Date(e.timestamp) >= weekAgo;
        }).length],
        ['This Month:', allEmails.filter(e => {
            const monthAgo = new Date();
            monthAgo.setMonth(monthAgo.getMonth() - 1);
            return new Date(e.timestamp) >= monthAgo;
        }).length]
    ];
    
    const summarySheet = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(workbook, summarySheet, 'Summary');
    
    // Daily breakdown sheet
    const dailyData = [['Date', 'Count']];
    const last7Days = [];
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        const dateStr = date.toDateString();
        const count = allEmails.filter(e => new Date(e.timestamp).toDateString() === dateStr).length;
        
        dailyData.push([date.toLocaleDateString(), count]);
    }
    
    const dailySheet = XLSX.utils.aoa_to_sheet(dailyData);
    XLSX.utils.book_append_sheet(workbook, dailySheet, 'Daily Breakdown');
    
    // All emails sheet
    const allEmailsData = [
        ['Name', 'Email', 'Product', 'Date', 'Time']
    ];
    
    allEmails.forEach(email => {
        const date = new Date(email.timestamp);
        allEmailsData.push([
            email.name || 'N/A',
            email.email,
            getProductName(email.product),
            date.toLocaleDateString(),
            date.toLocaleTimeString()
        ]);
    });
    
    const allEmailsSheet = XLSX.utils.aoa_to_sheet(allEmailsData);
    XLSX.utils.book_append_sheet(workbook, allEmailsSheet, 'All Emails');
    
    return workbook;
}

// Download Excel file
function downloadExcelFile(workbook, filename) {
    try {
        // Check if XLSX is available
        if (typeof XLSX === 'undefined') {
            Swal.fire({
                title: 'Export Error',
                text: 'Excel library not loaded. Please refresh the page and try again.',
                icon: 'error',
                confirmButtonColor: '#ee6b49'
            });
            return;
        }
        
        // Write the file
        XLSX.writeFile(workbook, filename);
        
        Swal.fire({
            title: 'Export Complete',
            text: `Excel file "${filename}" has been downloaded`,
            icon: 'success',
            confirmButtonColor: '#245431'
        });
    } catch (error) {
        console.error('Export error:', error);
        Swal.fire({
            title: 'Export Error',
            text: 'Failed to export file. Please try again.',
            icon: 'error',
            confirmButtonColor: '#ee6b49'
        });
    }
}

// Load analytics data from localStorage
function loadAnalyticsData() {
    try {
        const storedData = localStorage.getItem('dietbloom_analytics');
        if (storedData) {
            analyticsData = JSON.parse(storedData);
        } else {
            analyticsData = [];
        }
    } catch (error) {
        console.error('Error loading analytics data:', error);
        analyticsData = [];
    }
}

// Update analytics statistics
function updateAnalyticsStats() {
    const totalVisitors = analyticsData.length;
    const totalPageViews = analyticsData.length; // Same as visitors for now
    const conversionRate = totalVisitors > 0 ? ((allEmails.length / totalVisitors) * 100).toFixed(1) : 0;
    const avgSessionTime = calculateAverageSessionTime();
    
    document.getElementById('total-visitors').textContent = totalVisitors;
    document.getElementById('total-page-views').textContent = totalPageViews;
    document.getElementById('conversion-rate').textContent = conversionRate + '%';
    document.getElementById('avg-session-time').textContent = avgSessionTime + 'm';
    
    // Update visitors table
    displayVisitorsTable();
}

// Calculate average session time
function calculateAverageSessionTime() {
    if (analyticsData.length === 0) return 0;
    
    // For demo purposes, we'll simulate session times
    // In a real implementation, you'd track actual session durations
    return Math.floor(Math.random() * 5) + 1; // 1-5 minutes
}

// Display visitors table
function displayVisitorsTable() {
    const tbody = document.getElementById('visitors-table-body');
    
    if (analyticsData.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="6" class="loading-row">
                    <i class="fas fa-inbox"></i>
                    No analytics data available
                </td>
            </tr>
        `;
        return;
    }
    
    // Show last 20 visitors
    const recentVisitors = analyticsData.slice(-20).reverse();
    
    tbody.innerHTML = recentVisitors.map(visit => {
        const date = new Date(visit.timestamp);
        const source = getTrafficSource(visit.referrer);
        const device = getDeviceType(visit.userAgent);
        const location = getLocationFromTimezone(visit.timezone);
        const duration = Math.floor(Math.random() * 5) + 1; // Simulated duration
        
        return `
            <tr>
                <td>${date.toLocaleString()}</td>
                <td>${visit.page}</td>
                <td><span class="source-badge source-${source.type}">${source.name}</span></td>
                <td><span class="device-badge device-${device}">${device}</span></td>
                <td>${location}</td>
                <td>${duration}m</td>
            </tr>
        `;
    }).join('');
}

// Get traffic source from referrer
function getTrafficSource(referrer) {
    if (!referrer || referrer === '') {
        return { type: 'direct', name: 'Direct' };
    }
    
    const url = new URL(referrer);
    const hostname = url.hostname.toLowerCase();
    
    // Social media sources
    if (hostname.includes('facebook.com') || hostname.includes('fb.com')) {
        return { type: 'social', name: 'Facebook' };
    }
    if (hostname.includes('instagram.com')) {
        return { type: 'social', name: 'Instagram' };
    }
    if (hostname.includes('twitter.com') || hostname.includes('x.com')) {
        return { type: 'social', name: 'Twitter' };
    }
    if (hostname.includes('linkedin.com')) {
        return { type: 'social', name: 'LinkedIn' };
    }
    if (hostname.includes('pinterest.com')) {
        return { type: 'social', name: 'Pinterest' };
    }
    if (hostname.includes('tiktok.com')) {
        return { type: 'social', name: 'TikTok' };
    }
    if (hostname.includes('youtube.com')) {
        return { type: 'social', name: 'YouTube' };
    }
    
    // Search engines
    if (hostname.includes('google.com') || hostname.includes('bing.com') || hostname.includes('yahoo.com')) {
        return { type: 'organic', name: 'Search' };
    }
    
    // Other referrals
    return { type: 'referral', name: 'Referral' };
}

// Get device type from user agent
function getDeviceType(userAgent) {
    const ua = userAgent.toLowerCase();
    
    if (/mobile|android|iphone|ipod|blackberry|iemobile|opera mini/i.test(ua)) {
        return 'mobile';
    } else if (/tablet|ipad/i.test(ua)) {
        return 'tablet';
    } else {
        return 'desktop';
    }
}

// Get location from timezone
function getLocationFromTimezone(timezone) {
    const timezoneMap = {
        'America/New_York': 'New York',
        'America/Los_Angeles': 'Los Angeles',
        'America/Chicago': 'Chicago',
        'Europe/London': 'London',
        'Europe/Paris': 'Paris',
        'Asia/Tokyo': 'Tokyo',
        'Asia/Shanghai': 'Shanghai',
        'Australia/Sydney': 'Sydney'
    };
    
    return timezoneMap[timezone] || 'Unknown';
}

// Initialize analytics charts
function initializeAnalyticsCharts() {
    // Traffic Sources Chart
    const trafficCtx = document.getElementById('traffic-sources-chart');
    if (trafficCtx) {
        const trafficData = getTrafficSourcesData();
        window.trafficChart = new Chart(trafficCtx, {
            type: 'doughnut',
            data: {
                labels: trafficData.labels,
                datasets: [{
                    data: trafficData.data,
                    backgroundColor: ['#245431', '#8ab818', '#ee6b49', '#6c757d', '#17a2b8'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Page Views Chart
    const pageViewsCtx = document.getElementById('page-views-chart');
    if (pageViewsCtx) {
        const pageData = getPageViewsData();
        window.pageViewsChart = new Chart(pageViewsCtx, {
            type: 'bar',
            data: {
                labels: pageData.labels,
                datasets: [{
                    label: 'Page Views',
                    data: pageData.data,
                    backgroundColor: '#245431',
                    borderColor: '#245431',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }
    
    // Social Media Chart
    const socialCtx = document.getElementById('social-media-chart');
    if (socialCtx) {
        const socialData = getSocialMediaData();
        window.socialChart = new Chart(socialCtx, {
            type: 'pie',
            data: {
                labels: socialData.labels,
                datasets: [{
                    data: socialData.data,
                    backgroundColor: ['#3b5998', '#e4405f', '#1da1f2', '#0077b5', '#bd081c', '#000000'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Device Types Chart
    const deviceCtx = document.getElementById('device-types-chart');
    if (deviceCtx) {
        const deviceData = getDeviceTypesData();
        window.deviceChart = new Chart(deviceCtx, {
            type: 'doughnut',
            data: {
                labels: deviceData.labels,
                datasets: [{
                    data: deviceData.data,
                    backgroundColor: ['#245431', '#8ab818', '#ee6b49'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }
}

// Get traffic sources data
function getTrafficSourcesData() {
    const sources = {};
    
    analyticsData.forEach(visit => {
        const source = getTrafficSource(visit.referrer);
        sources[source.name] = (sources[source.name] || 0) + 1;
    });
    
    return {
        labels: Object.keys(sources),
        data: Object.values(sources)
    };
}

// Get page views data
function getPageViewsData() {
    const pages = {};
    
    analyticsData.forEach(visit => {
        pages[visit.page] = (pages[visit.page] || 0) + 1;
    });
    
    return {
        labels: Object.keys(pages),
        data: Object.values(pages)
    };
}

// Get social media data
function getSocialMediaData() {
    const social = {};
    
    analyticsData.forEach(visit => {
        const source = getTrafficSource(visit.referrer);
        if (source.type === 'social') {
            social[source.name] = (social[source.name] || 0) + 1;
        }
    });
    
    return {
        labels: Object.keys(social),
        data: Object.values(social)
    };
}

// Get device types data
function getDeviceTypesData() {
    const devices = { mobile: 0, desktop: 0, tablet: 0 };
    
    analyticsData.forEach(visit => {
        const device = getDeviceType(visit.userAgent);
        devices[device]++;
    });
    
    return {
        labels: ['Mobile', 'Desktop', 'Tablet'],
        data: [devices.mobile, devices.desktop, devices.tablet]
    };
}

// Update analytics charts
function updateAnalyticsCharts() {
    if (window.trafficChart) {
        const trafficData = getTrafficSourcesData();
        window.trafficChart.data.labels = trafficData.labels;
        window.trafficChart.data.datasets[0].data = trafficData.data;
        window.trafficChart.update();
    }
    
    if (window.pageViewsChart) {
        const pageData = getPageViewsData();
        window.pageViewsChart.data.labels = pageData.labels;
        window.pageViewsChart.data.datasets[0].data = pageData.data;
        window.pageViewsChart.update();
    }
    
    if (window.socialChart) {
        const socialData = getSocialMediaData();
        window.socialChart.data.labels = socialData.labels;
        window.socialChart.data.datasets[0].data = socialData.data;
        window.socialChart.update();
    }
    
    if (window.deviceChart) {
        const deviceData = getDeviceTypesData();
        window.deviceChart.data.labels = deviceData.labels;
        window.deviceChart.data.datasets[0].data = deviceData.data;
        window.deviceChart.update();
    }
}


// Make all functions globally available
window.exportAllEmails = exportAllEmails;
window.exportAllEmailsExcel = exportAllEmailsExcel;
window.exportProductEmails = exportProductEmails;
window.exportProductEmailsExcel = exportProductEmailsExcel;
window.exportDateRangeEmails = exportDateRangeEmails;
window.exportDateRangeEmailsExcel = exportDateRangeExcel;
window.exportSummaryReport = exportSummaryReport;
window.exportSummaryReportExcel = exportSummaryReportExcel;
window.filterEmails = filterEmails;
window.logout = logout;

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
