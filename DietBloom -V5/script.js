// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
    });
});

// Firebase Functions - These will be overridden by product pages
// Check if email exists in Realtime Database
async function checkEmailExists(collectionName, email) {
    // This function will be overridden by each product page
    console.log('checkEmailExists called but not implemented in script.js');
    return false;
}

// Save email to Realtime Database
async function saveEmailToDatabase(collectionName, name, email) {
    // This function will be overridden by each product page
    console.log('saveEmailToDatabase called but not implemented in script.js');
    return false;
}

// Download PDF function - opens in new window
function downloadPDF(pdfUrl) {
    try {
        // Open PDF in new window/tab with specific features
        const newWindow = window.open(pdfUrl, '_blank', 'width=800,height=600,scrollbars=yes,resizable=yes');
        
        // Check if popup was blocked
        if (!newWindow || newWindow.closed || typeof newWindow.closed == 'undefined') {
            console.log('Popup blocked, trying alternative method...');
            // Fallback: create a link and click it
            const link = document.createElement('a');
            link.href = pdfUrl;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } else {
            console.log('PDF opened successfully in new window');
        }
    } catch (error) {
        console.error('Error opening PDF:', error);
        // Final fallback: direct redirect
        window.open(pdfUrl, '_blank');
    }
}

// Show success popup with download and redirect
function showSuccessPopup(affiliateLink) {
    Swal.fire({
        title: '🎉 Success!',
        html: `
            <div style="text-align: left; line-height: 1.6;">
                <p><strong>Your Keto Recipes PDF is opening in a new window!</strong></p>
                <p>📄 <strong>PDF opens in other window</strong> - Your free 21 Keto Recipes</p>
                <p>🎥 <strong>Keto recipe video opens with this window</strong> - Watch the video and download the PDF</p>
                <p style="color: #666; font-size: 0.9em; margin-top: 15px;">
                    <i class="fas fa-info-circle"></i> You'll be redirected to exclusive offers in a moment...
                </p>
            </div>
        `,
        icon: 'success',
        showConfirmButton: true,
        confirmButtonText: 'Continue to Offers',
        confirmButtonColor: '#245431',
        timer: 8000,
        timerProgressBar: true,
        allowOutsideClick: false,
        allowEscapeKey: false,
        width: '500px'
    }).then((result) => {
        // Open PDF in new window immediately
        downloadPDF('https://www.docdroid.com/WyNmfZa/21-free-keto-recipes-pdf'); // Keto Recipes PDF
        
        // Redirect to affiliate page (either automatically or manually)
        if (result.isConfirmed || result.dismiss === Swal.DismissReason.timer) {
            window.location.href = affiliateLink;
        }
    });
}

// Handle form submission
async function handleFormSubmission(formData, productNumber) {
    const name = formData.get('name');
    const email = formData.get('email');
    const collectionName = `Product${productNumber}Emails`;
    
    // Save to Firebase (function will check for duplicates internally)
    const saveResult = await window.saveEmailToDatabase(collectionName, name, email);
    
    if (saveResult === false) {
        Swal.fire({
            title: 'Error',
            text: 'There was an error saving your information. Please try again.',
            icon: 'error'
        });
        return;
    }
    
    // Show success popup regardless of whether email existed or was new
    const affiliateLink = getAffiliateLink(productNumber);
    showSuccessPopup(affiliateLink);
}

// Get affiliate link based on product number
function getAffiliateLink(productNumber) {
    const affiliateLinks = {
        1: 'https://www.claudiacaldwell.com/oto-uf61a?el=splittest-1214-bradflow-control#aff=Sabeehahilmy', // Keto Recipes Affiliate Link
        2: 'https://example.com/affiliate/product2',
        3: 'https://example.com/affiliate/product3',
        4: 'https://example.com/affiliate/product4'
    };
    return affiliateLinks[productNumber] || '#';
}

// Form validation
function validateForm(name, email) {
    if (!name || name.trim().length < 2) {
        Swal.fire({
            title: 'Invalid Name',
            text: 'Please enter a valid name (at least 2 characters).',
            icon: 'warning'
        });
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        Swal.fire({
            title: 'Invalid Email',
            text: 'Please enter a valid email address.',
            icon: 'warning'
        });
        return false;
    }
    
    return true;
}

// Initialize product page functionality
function initProductPage(productNumber) {
    const form = document.getElementById('product-form');
    const submitBtn = document.getElementById('submit-btn');
    
    if (form && submitBtn) {
        form.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            
            // Validate form
            if (!validateForm(name, email)) {
                return;
            }
            
            // Disable submit button
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
            
    try {
        await handleFormSubmission(formData, productNumber);
        
        // Track form submission
        if (typeof trackFormSubmission === 'function') {
            trackFormSubmission(productNumber);
        }
    } catch (error) {
        console.error('Error:', error);
        Swal.fire({
            title: 'Error',
            text: 'Something went wrong. Please try again.',
            icon: 'error'
        });
    } finally {
        // Re-enable submit button
        submitBtn.disabled = false;
        submitBtn.textContent = 'Get Free PDF';
    }
        });
    }
}

// Export functions for use in product pages
window.DietBloom = {
    initProductPage,
    handleFormSubmission,
    validateForm,
    showSuccessPopup,
    downloadPDF
};
