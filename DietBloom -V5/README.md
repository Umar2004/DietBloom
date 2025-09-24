# DietBloom Website - V5

A modern, responsive website for DietBloom with Firebase Firestore integration, featuring 4 product pages with email collection forms and automated PDF downloads.

## 🌐 Website Structure

### Pages
- **index.php** - Landing page with hero section, features, testimonials, and business logic
- **product1.php** - Ultimate Weight Loss Guide
- **product2.php** - Affiliate Marketing Mastery  
- **product3.php** - Digital Marketing Blueprint
- **product4.php** - Passive Income Systems

### Features
- ✅ Modern, responsive design with brand colors
- ✅ Firebase Firestore integration for email collection
- ✅ SweetAlert popups for user feedback
- ✅ Automatic PDF downloads
- ✅ Affiliate link redirects
- ✅ Mobile-friendly navigation
- ✅ Professional styling with CSS variables

## 🎨 Brand Colors

- **Primary Green**: `#245431` (Dark Green - main brand color)
- **Accent Green**: `#8ab818` (Fresh Green - accent color)  
- **CTA Orange**: `#ee6b49` (Orange-Red - highlight/CTA color)

## 🔥 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Realtime Database
4. Get your Firebase configuration

### 2. Update Configuration
Replace the placeholder values in all product pages:

```javascript
const firebaseConfig = {
    apiKey: "your-actual-api-key",
    authDomain: "your-project.firebaseapp.com",
    databaseURL: "https://your-project-id-default-rtdb.firebaseio.com",
    projectId: "your-actual-project-id",
    storageBucket: "your-project.appspot.com",
    messagingSenderId: "123456789",
    appId: "your-actual-app-id"
};
```

### 3. Realtime Database Structure
The system will automatically create these database nodes:
- `Product1Emails`
- `Product2Emails` 
- `Product3Emails`
- `Product4Emails`

Each email entry contains:
```json
{
    "name": "John Doe",
    "email": "john@email.com", 
    "timestamp": "2024-01-01T00:00:00Z"
}
```

## 📋 Workflow Per Product Page

1. **User visits product page** (e.g., product1.php)
2. **Fills out form** with Name + Email
3. **System checks** if email exists in that product's Realtime Database node
4. **If email doesn't exist**: Saves to Firebase
5. **If email exists**: Skips saving (no duplicate entries)
6. **Shows SweetAlert popup** with success message
7. **Auto-downloads PDF** when user clicks button
8. **Redirects to affiliate page** (if user chooses to continue)

## 🛠️ Setup Instructions

### 1. Upload Files
Upload all files to your web server:
- `index.php`
- `product1.php` - `product4.php`
- `styles.css`
- `script.js`
- `firebase-config.js`
- `DietBloomLogo.png`

### 2. Configure Firebase
1. Update Firebase config in all product pages
2. Set up Realtime Database security rules (allow read/write for your domain)
3. Test the connection

### 3. Customize Content
- Replace placeholder PDF URLs with actual PDF links
- Update affiliate links in `script.js`
- Modify product descriptions as needed
- Add your actual logo image

### 4. Test Functionality
1. Visit each product page
2. Submit test forms
3. Verify emails are saved to Realtime Database
4. Check PDF downloads work
5. Test affiliate redirects

## 🔐 Admin Dashboard

### **Admin Access:**
- **URL:** `admin-login.php`
- **Email:** `admin@dietbloom.com`
- **Password:** `DietBloom2024!`

### **Admin Features:**
- ✅ **Dashboard Overview** - Statistics and analytics
- ✅ **Email Management** - View all collected emails
- ✅ **Product Filtering** - Filter emails by product
- ✅ **Search Functionality** - Search through emails
- ✅ **Export Options** - Download emails as text files
- ✅ **Analytics Charts** - Visual data representation
- ✅ **Real-time Updates** - Live data from Firebase

### **Export Options:**
1. **Export All Emails** - Download all collected emails
2. **Export by Product** - Download emails for specific products
3. **Export by Date Range** - Download emails from specific dates

## 📁 File Structure

```
DietBloom-V5/
├── index.php              # Landing page
├── product1.php           # Product 1 page
├── product2.php           # Product 2 page  
├── product3.php           # Product 3 page
├── product4.php           # Product 4 page
├── styles.css             # Main stylesheet
├── script.js              # JavaScript functionality
├── firebase-config.js     # Firebase configuration
├── DietBloomLogo.png      # Logo image
├── admin-login.php        # Admin login page
├── admin-dashboard.php    # Admin dashboard
├── admin-styles.css       # Admin page styles
├── admin-script.js        # Admin login script
├── admin-dashboard.js     # Admin dashboard functionality
├── admin-config.php       # Admin configuration
└── README.md              # This file
```

## 🔧 Customization

### PDF Downloads
Update the PDF URL in `script.js`:
```javascript
downloadPDF('https://your-domain.com/your-pdf-file.pdf');
```

### Affiliate Links
Update affiliate links in `script.js`:
```javascript
const affiliateLinks = {
    1: 'https://your-affiliate-link-1.com',
    2: 'https://your-affiliate-link-2.com', 
    3: 'https://your-affiliate-link-3.com',
    4: 'https://your-affiliate-link-4.com'
};
```

### Styling
All colors are defined as CSS variables in `styles.css`:
```css
:root {
    --primary-green: #245431;
    --accent-green: #8ab818;
    --cta-orange: #ee6b49;
}
```

## 🚀 Deployment

1. **Upload to web server** (Apache/Nginx)
2. **Ensure PHP support** is enabled
3. **Configure Firebase** with your domain
4. **Test all functionality** before going live
5. **Set up SSL certificate** for secure form submissions

## 📞 Support

For technical support or customization requests, please contact your development team.

---

**© 2024 DietBloom. All rights reserved.**
