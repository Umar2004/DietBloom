<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Product 3 - DietBloom</title>
    <link rel="stylesheet" href="styles.css">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
    <script type="module" src="https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js"></script>
    <script type="module" src="https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js"></script>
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
                <a href="index.php" class="nav-link">Home</a>
                <a href="index.php#about" class="nav-link">About</a>
                <a href="index.php#testimonials" class="nav-link">Testimonials</a>
            </div>
            <div class="hamburger">
                <span class="bar"></span>
                <span class="bar"></span>
                <span class="bar"></span>
            </div>
        </div>
    </nav>

    <!-- Product Hero Section -->
    <section class="product-hero">
        <div class="product-hero-background">
            <div class="product-hero-overlay"></div>
        </div>
        <div class="container">
            <div class="product-hero-content">
                <div class="product-hero-text">
                    <h1>Product 3: Digital Marketing Blueprint</h1>
                    <p>Master the art of digital marketing and build a thriving online business with our comprehensive blueprint!</p>
                    <div class="product-benefits">
                        <div class="benefit-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Complete Blueprint</span>
                        </div>
                        <div class="benefit-item">
                            <i class="fas fa-check-circle"></i>
                            <span>Instant Download</span>
                        </div>
                        <div class="benefit-item">
                            <i class="fas fa-check-circle"></i>
                            <span>100% Free</span>
                        </div>
                    </div>
                </div>
                <div class="product-hero-image">
                    <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" alt="Digital Marketing Strategy" class="product-hero-img">
                    <div class="product-badge">
                        <i class="fas fa-download"></i>
                        <span>Free PDF</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Form Section -->
    <section class="form-section">
        <div class="container">
            <div class="form-container">
                <h2 style="text-align: center; margin-bottom: 30px; color: #333;">Get Your Free PDF Guide</h2>
                <p style="text-align: center; margin-bottom: 30px; color: #666;">Enter your details below to receive your free Digital Marketing Blueprint instantly!</p>
                
                <form id="product-form">
                    <div class="form-group">
                        <label for="name">Full Name *</label>
                        <input type="text" id="name" name="name" required placeholder="Enter your full name">
                    </div>
                    
                    <div class="form-group">
                        <label for="email">Email Address *</label>
                        <input type="email" id="email" name="email" required placeholder="Enter your email address">
                    </div>
                    
                    <button type="submit" id="submit-btn" class="submit-btn">
                        <i class="fas fa-download"></i> Get Free PDF
                    </button>
                </form>
                
                <div style="margin-top: 20px; text-align: center; color: #666; font-size: 0.9rem;">
                    <p><i class="fas fa-lock"></i> Your information is secure and will never be shared.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Product Features Section -->
    <section style="padding: 80px 0; background: white;">
        <div class="container">
            <h2 class="section-title">What You'll Discover in Your Free Guide</h2>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-search"></i>
                    </div>
                    <h3>SEO Mastery</h3>
                    <p>Learn advanced SEO techniques to rank your content higher in search results and drive organic traffic to your business.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-share-alt"></i>
                    </div>
                    <h3>Social Media Strategy</h3>
                    <p>Build a powerful social media presence that engages your audience and converts followers into loyal customers.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-envelope"></i>
                    </div>
                    <h3>Email Marketing</h3>
                    <p>Create high-converting email campaigns that nurture leads and drive consistent sales for your business.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">
                        <i class="fas fa-ad"></i>
                    </div>
                    <h3>Paid Advertising</h3>
                    <p>Master Facebook, Google, and other advertising platforms to scale your business with profitable ad campaigns.</p>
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
                        <a href="#"><i class="fab fa-facebook"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 DietBloom. All rights reserved.</p>
            </div>
        </div>
    </footer>

    <script type="module" src="script.js"></script>
    <script type="module">
        // Initialize Firebase
        import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-app.js';
        import { getDatabase, ref, push, get, query, orderByChild, equalTo } from 'https://www.gstatic.com/firebasejs/9.0.0/firebase-database.js';
        
        // Firebase configuration for DietBloom project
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
        
        const app = initializeApp(firebaseConfig);
        const database = getDatabase(app);
        
        // Initialize product page
        DietBloom.initProductPage(3);
        
        // Override the Firebase functions for this page
        window.checkEmailExists = async function(collectionName, email) {
            try {
                console.log('Checking if email exists:', email, 'in collection:', collectionName);
                const emailsRef = ref(database, collectionName);
                const snapshot = await get(emailsRef);
                
                if (!snapshot.exists()) {
                    console.log('Collection is empty, email does not exist');
                    return false;
                }
                
                const emails = snapshot.val();
                console.log('All emails in collection:', emails);
                
                // Check if email exists in any of the records
                for (let key in emails) {
                    if (emails[key].email === email) {
                        console.log('Email found in existing record:', key);
                        return true;
                    }
                }
                
                console.log('Email not found in collection');
                return false;
            } catch (error) {
                console.error('Error checking email:', error);
                return false;
            }
        };
        
        window.saveEmailToDatabase = async function(collectionName, name, email) {
            try {
                console.log('Saving email:', email, 'for name:', name, 'to collection:', collectionName);
                
                // First check if email already exists in this collection
                const emailExists = await window.checkEmailExists(collectionName, email);
                if (emailExists) {
                    console.log('Email already exists in this collection, skipping save');
                    return 'exists'; // Return 'exists' to indicate email was already in database
                }
                
                // If email doesn't exist, save it
                const emailsRef = ref(database, collectionName);
                const newEmailRef = push(emailsRef, {
                    name: name,
                    email: email,
                    timestamp: new Date().toISOString()
                });
                console.log('Email saved successfully with key: ', newEmailRef.key);
                return true;
            } catch (error) {
                console.error('Error saving email: ', error);
                return false;
            }
        };
    </script>
</body>
</html>
