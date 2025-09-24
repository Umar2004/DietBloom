<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DietBloom - Transform Your Life with Proven Health & Wealth Strategies</title>
    <link rel="stylesheet" href="styles.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    
    <!-- Google Analytics -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-VRXN9VJ0EW"></script>
    <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-VRXN9VJ0EW');
    </script>
    
    <!-- Custom Analytics Tracking -->
    <script>
        // Track page view
        function trackPageView(pageName) {
            // Google Analytics
            gtag('event', 'page_view', {
                page_title: pageName,
                page_location: window.location.href
            });
            
            // Custom tracking
            const visitData = {
                page: pageName,
                url: window.location.href,
                referrer: document.referrer,
                userAgent: navigator.userAgent,
                timestamp: new Date().toISOString(),
                screenResolution: screen.width + 'x' + screen.height,
                language: navigator.language,
                timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
            };
            
            // Store in localStorage for admin dashboard
            let analytics = JSON.parse(localStorage.getItem('dietbloom_analytics') || '[]');
            analytics.push(visitData);
            
            // Keep only last 1000 entries
            if (analytics.length > 1000) {
                analytics = analytics.slice(-1000);
            }
            
            localStorage.setItem('dietbloom_analytics', JSON.stringify(analytics));
        }
        
        // Track social media clicks
        function trackSocialClick(platform) {
            gtag('event', 'social_click', {
                social_network: platform,
                social_action: 'click'
            });
        }
        
        // Track product page visits
        function trackProductVisit(productNumber) {
            gtag('event', 'product_view', {
                product_id: 'product' + productNumber,
                product_name: 'Product ' + productNumber
            });
        }
        
        // Track form submissions
        function trackFormSubmission(productNumber) {
            gtag('event', 'form_submit', {
                form_id: 'product' + productNumber + '_form',
                form_name: 'Product ' + productNumber + ' Lead Form'
            });
        }
        
        // Initialize tracking
        document.addEventListener('DOMContentLoaded', function() {
            trackPageView('Home Page');
        });
    </script>
</head>
<body>
    <!-- Navbar -->
    <nav class="navbar">
        <div class="nav-container">
            <div class="nav-logo">
                <img src="DietBloomLogo.png" alt="DietBloom Logo" class="logo">
                <span class="brand-name">DietBloom</span>
            </div>
            <div class="nav-menu">
                <div class="nav-item dropdown">
                    <a href="#" class="nav-link">Products <i class="fas fa-chevron-down"></i></a>
                    <div class="dropdown-content">
                        <a href="product1.php">Product 1</a>
                        <a href="product2.php">Product 2</a>
                        <a href="product3.php">Product 3</a>
                        <a href="product4.php">Product 4</a>
                    </div>
                </div>
                <a href="#about" class="nav-link">About</a>
                <a href="#testimonials" class="nav-link">Testimonials</a>
                <a href="#contact" class="nav-link">Contact</a>
            </div>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero">
        <div class="hero-background">
            <div class="hero-overlay"></div>
        </div>
        <div class="hero-container">
            <div class="hero-content">
                <h1 class="hero-title">Transform Your Life with <span class="highlight">DietBloom</span></h1>
                <p class="hero-subtitle">Discover proven health & wealth strategies — handpicked to deliver results.</p>
                <div class="hero-buttons">
                    <a href="#products" class="btn btn-primary">Get Started Today →</a>
                    <a href="#about" class="btn btn-secondary">Learn More</a>
                </div>
                <div class="hero-stats">
                    <div class="stat-item">
                        <div class="stat-number">10K+</div>
                        <div class="stat-label">Happy Customers</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">85%</div>
                        <div class="stat-label">Success Rate</div>
                    </div>
                    <div class="stat-item">
                        <div class="stat-number">24/7</div>
                        <div class="stat-label">Support</div>
                    </div>
                </div>
            </div>
            <div class="hero-image">
                <div class="hero-image-container">
                    <img src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Healthy Lifestyle Transformation" class="hero-img">
                    <div class="floating-elements">
                        <div class="floating-card card-1">
                            <i class="fas fa-chart-line"></i>
                            <span>+300% Income</span>
                        </div>
                        <div class="floating-card card-2">
                            <i class="fas fa-heart"></i>
                            <span>Better Health</span>
                        </div>
                        <div class="floating-card card-3">
                            <i class="fas fa-clock"></i>
                            <span>Time Freedom</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why DietBloom Section -->
    <section id="about" class="why-section">
        <div class="container">
            <h2 class="section-title">Why Choose DietBloom?</h2>
            <p style="text-align: center; font-size: 1.2rem; margin-bottom: 50px; color: #666; max-width: 800px; margin-left: auto; margin-right: auto;">
                DietBloom isn't just about products — it's about real, measurable success.
            </p>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-check" style="color: var(--accent-green);"></i>
                    </div>
                    <h3>Exclusive Strategies</h3>
                    <p>Strategies that actually work, tested and proven by thousands of successful users.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-check" style="color: var(--accent-green);"></i>
                    </div>
                    <h3>Affordable & High Value</h3>
                    <p>Get maximum value for your investment with our carefully curated, high-quality products.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-check" style="color: var(--accent-green);"></i>
                    </div>
                    <h3>Automated Systems</h3>
                    <p>Less effort, more income with our automated systems that work for you 24/7.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-check" style="color: var(--accent-green);"></i>
                    </div>
                    <h3>Proven Customer Results</h3>
                    <p>Join thousands of satisfied customers who have achieved their goals with DietBloom.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section id="testimonials" class="testimonials-section">
        <div class="container">
            <h2 class="section-title">What Our Customers Say</h2>
            <div class="testimonials-grid">
                <div class="testimonial-card" style="border: 2px solid var(--primary-green);">
                    <div class="testimonial-content">
                        <div class="rating" style="margin-bottom: 15px;">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p>"I achieved my first affiliate income within 2 weeks using DietBloom strategies!"</p>
                    </div>
                    <div class="testimonial-author">
                        <div class="author-info">
                            <h4>Amal</h4>
                            <span>Dubai</span>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card" style="border: 2px solid var(--primary-green);">
                    <div class="testimonial-content">
                        <div class="rating" style="margin-bottom: 15px;">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p>"The automated systems work perfectly. I'm earning passive income while I sleep!"</p>
                    </div>
                    <div class="testimonial-author">
                        <div class="author-info">
                            <h4>Sarah</h4>
                            <span>New York</span>
                        </div>
                    </div>
                </div>
                <div class="testimonial-card" style="border: 2px solid var(--primary-green);">
                    <div class="testimonial-content">
                        <div class="rating" style="margin-bottom: 15px;">
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                            <i class="fas fa-star"></i>
                        </div>
                        <p>"Best investment I've made. The strategies are simple but incredibly effective."</p>
                    </div>
                    <div class="testimonial-author">
                        <div class="author-info">
                            <h4>Michael</h4>
                            <span>London</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Business Logic Section -->
    <section class="business-logic-section">
        <div class="container">
            <h2 class="section-title">Why settle for average when success is predictable?</h2>
            <div class="business-logic-grid">
                <div class="business-card">
                    <h3>📈 85% Commissions</h3>
                    <p>vs 30% industry average - Get paid what you're worth with our premium commission structure</p>
                </div>
                <div class="business-card">
                    <h3>🔄 Rebill Products</h3>
                    <p>= Recurring income - Build sustainable passive income streams that grow over time</p>
                </div>
                <div class="business-card">
                    <h3>🧪 Split-tested Funnels</h3>
                    <p>= Higher conversions - Our proven funnels maximize your earning potential</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-content">
                <div class="footer-section">
                    <div class="footer-logo">
                        <img src="DietBloomLogo.png" alt="DietBloom Logo" class="logo">
                        <span class="brand-name">DietBloom</span>
                    </div>
                    <p>Transforming lives through personalized nutrition and wellness solutions.</p>
                </div>
                <div class="footer-section">
                    <h4>Products</h4>
                    <ul>
                        <li><a href="product1.php">Product 1</a></li>
                        <li><a href="product2.php">Product 2</a></li>
                        <li><a href="product3.php">Product 3</a></li>
                        <li><a href="product4.php">Product 4</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#privacy">Privacy Policy</a></li>
                        <li><a href="#legal">Legal Disclosure</a></li>
                        <li><a href="#support">Support</a></li>
                    </ul>
                </div>
                <div class="footer-section">
                    <h4>Connect</h4>
                    <div class="social-links">
                        <a href="#" onclick="trackSocialClick('Facebook')"><i class="fab fa-facebook"></i></a>
                        <a href="#" onclick="trackSocialClick('Twitter')"><i class="fab fa-twitter"></i></a>
                        <a href="#" onclick="trackSocialClick('Instagram')"><i class="fab fa-instagram"></i></a>
                        <a href="#" onclick="trackSocialClick('LinkedIn')"><i class="fab fa-linkedin"></i></a>
                        <a href="#" onclick="trackSocialClick('Pinterest')"><i class="fab fa-pinterest"></i></a>
                        <a href="#" onclick="trackSocialClick('TikTok')"><i class="fab fa-tiktok"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 DietBloom. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>
