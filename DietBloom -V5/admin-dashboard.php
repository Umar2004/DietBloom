<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - DietBloom</title>
    <link rel="stylesheet" href="admin-styles.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script type="module" src="https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js"></script>
    <script type="module" src="https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js"></script>
</head>
<body>
    <!-- Admin Header -->
    <header class="admin-header">
        <div class="header-content">
            <div class="header-left">
                <div class="admin-logo">
                    <img src="DietBloomLogo.png" alt="DietBloom Logo" class="logo">
                    <span class="brand-name">DietBloom Admin</span>
                </div>
            </div>
            <div class="header-right">
                <div class="admin-info">
                    <i class="fas fa-user-circle"></i>
                    <span id="admin-email">admin@dietbloom.com</span>
                </div>
                <button class="logout-btn" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    Logout
                </button>
            </div>
        </div>
    </header>

    <!-- Admin Sidebar -->
    <aside class="admin-sidebar">
        <nav class="sidebar-nav">
            <ul>
                <li class="nav-item active" data-section="dashboard">
                    <i class="fas fa-tachometer-alt"></i>
                    <span>Dashboard</span>
                </li>
                <li class="nav-item" data-section="emails">
                    <i class="fas fa-envelope"></i>
                    <span>Email Management</span>
                </li>
                <li class="nav-item" data-section="analytics">
                    <i class="fas fa-chart-bar"></i>
                    <span>Analytics</span>
                </li>
                <li class="nav-item" data-section="export">
                    <i class="fas fa-download"></i>
                    <span>Export Data</span>
                </li>
            </ul>
        </nav>
    </aside>

    <!-- Main Content -->
    <main class="admin-main">
        <!-- Dashboard Section -->
        <section id="dashboard-section" class="content-section active">
            <div class="section-header">
                <h1>Dashboard Overview</h1>
                <p>Welcome to DietBloom Admin Panel</p>
            </div>
            
            <div class="stats-grid">
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="total-emails">0</h3>
                        <p>Total Emails</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="product1-count">0</h3>
                        <p>Product 1 Leads</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="product2-count">0</h3>
                        <p>Product 2 Leads</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="product3-count">0</h3>
                        <p>Product 3 Leads</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-users"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="product4-count">0</h3>
                        <p>Product 4 Leads</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-calendar-day"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="today-count">0</h3>
                        <p>Today's Leads</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Email Management Section -->
        <section id="emails-section" class="content-section">
            <div class="section-header">
                <h1>Email Management</h1>
                <p>View and manage all collected emails</p>
            </div>
            
            <div class="email-filters">
                <select id="product-filter" class="filter-select">
                    <option value="all">All Products</option>
                    <option value="Product1Emails">Product 1</option>
                    <option value="Product2Emails">Product 2</option>
                    <option value="Product3Emails">Product 3</option>
                    <option value="Product4Emails">Product 4</option>
                </select>
                
                <input type="text" id="search-emails" class="search-input" placeholder="Search emails...">
                
                <button class="refresh-btn" onclick="loadEmails()">
                    <i class="fas fa-sync-alt"></i>
                    Refresh
                </button>
            </div>
            
            <div class="emails-table-container">
                <table class="emails-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Product</th>
                            <th>Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="emails-table-body">
                        <tr>
                            <td colspan="5" class="loading-row">
                                <i class="fas fa-spinner fa-spin"></i>
                                Loading emails...
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- Analytics Section -->
        <section id="analytics-section" class="content-section">
            <div class="section-header">
                <h1>Analytics</h1>
                <p>Website traffic, email collection statistics and trends</p>
            </div>
            
            <!-- Traffic Overview -->
            <div class="analytics-stats">
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-eye"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="total-visitors">0</h3>
                        <p>Total Visitors</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-mouse-pointer"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="total-page-views">0</h3>
                        <p>Page Views</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-percentage"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="conversion-rate">0%</h3>
                        <p>Conversion Rate</p>
                    </div>
                </div>
                
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="stat-content">
                        <h3 id="avg-session-time">0m</h3>
                        <p>Avg Session Time</p>
                    </div>
                </div>
            </div>
            
            <!-- Traffic Sources -->
            <div class="analytics-grid">
                <div class="chart-card">
                    <h3>Traffic Sources</h3>
                    <div class="chart-container">
                        <canvas id="traffic-sources-chart"></canvas>
                    </div>
                </div>
                
                <div class="chart-card">
                    <h3>Page Views by Page</h3>
                    <div class="chart-container">
                        <canvas id="page-views-chart"></canvas>
                    </div>
                </div>
            </div>
            
            <!-- Social Media Analytics -->
            <div class="analytics-grid">
                <div class="chart-card">
                    <h3>Social Media Traffic</h3>
                    <div class="chart-container">
                        <canvas id="social-media-chart"></canvas>
                    </div>
                </div>
                
                <div class="chart-card">
                    <h3>Device Types</h3>
                    <div class="chart-container">
                        <canvas id="device-types-chart"></canvas>
                    </div>
                </div>
            </div>
            
            <!-- Email Analytics -->
            <div class="analytics-grid">
                <div class="chart-card">
                    <h3>Emails by Product</h3>
                    <div class="chart-container">
                        <canvas id="product-chart"></canvas>
                    </div>
                </div>
                
                <div class="chart-card">
                    <h3>Daily Signups</h3>
                    <div class="chart-container">
                        <canvas id="daily-chart"></canvas>
                    </div>
                </div>
            </div>
            
            <!-- Detailed Analytics Table -->
            <div class="analytics-table-container">
                <h3>Recent Visitors</h3>
                <div class="analytics-table-wrapper">
                    <table class="analytics-table">
                        <thead>
                            <tr>
                                <th>Time</th>
                                <th>Page</th>
                                <th>Source</th>
                                <th>Device</th>
                                <th>Location</th>
                                <th>Duration</th>
                            </tr>
                        </thead>
                        <tbody id="visitors-table-body">
                            <tr>
                                <td colspan="6" class="loading-row">
                                    <i class="fas fa-spinner fa-spin"></i>
                                    Loading analytics data...
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </section>

        <!-- Export Section -->
        <section id="export-section" class="content-section">
            <div class="section-header">
                <h1>Export Data</h1>
                <p>Export emails to Excel or text files</p>
            </div>
            
            <div class="export-options">
                <div class="export-card">
                    <h3>Export All Emails</h3>
                    <p>Download all collected emails</p>
                    <div class="export-buttons">
                        <button type="button" class="export-btn excel-btn" onclick="exportAllEmailsExcel()">
                            <i class="fas fa-file-excel"></i>
                            Export to Excel
                        </button>
                        <button type="button" class="export-btn text-btn" onclick="exportAllEmails()">
                            <i class="fas fa-file-alt"></i>
                            Export to Text
                        </button>
                    </div>
                </div>
                
                <div class="export-card">
                    <h3>Export by Product</h3>
                    <p>Download emails for a specific product</p>
                    <select id="export-product-select" class="export-select">
                        <option value="Product1Emails">Product 1</option>
                        <option value="Product2Emails">Product 2</option>
                        <option value="Product3Emails">Product 3</option>
                        <option value="Product4Emails">Product 4</option>
                    </select>
                    <div class="export-buttons">
                        <button type="button" class="export-btn excel-btn" onclick="exportProductEmailsExcel()">
                            <i class="fas fa-file-excel"></i>
                            Export to Excel
                        </button>
                        <button type="button" class="export-btn text-btn" onclick="exportProductEmails()">
                            <i class="fas fa-file-alt"></i>
                            Export to Text
                        </button>
                    </div>
                </div>
                
                <div class="export-card">
                    <h3>Export by Date Range</h3>
                    <p>Download emails from a specific date range</p>
                    <div class="date-inputs">
                        <input type="date" id="start-date" class="date-input">
                        <input type="date" id="end-date" class="date-input">
                    </div>
                    <div class="export-buttons">
                        <button type="button" class="export-btn excel-btn" onclick="exportDateRangeEmailsExcel()">
                            <i class="fas fa-file-excel"></i>
                            Export to Excel
                        </button>
                        <button type="button" class="export-btn text-btn" onclick="exportDateRangeEmails()">
                            <i class="fas fa-file-alt"></i>
                            Export to Text
                        </button>
                    </div>
                </div>
                
                <div class="export-card">
                    <h3>Export Summary Report</h3>
                    <p>Download a comprehensive analytics report</p>
                    <button type="button" class="export-btn excel-btn" onclick="exportSummaryReportExcel()">
                        <i class="fas fa-chart-bar"></i>
                        Export Summary Excel
                    </button>
                </div>
            </div>
        </section>
    </main>

    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js"></script>
    <script type="module" src="admin-dashboard.js"></script>
</body>
</html>
