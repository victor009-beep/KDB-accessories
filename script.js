/* ===================================================
   KDB ACCESSORIES - MAIN SCRIPT
   Handles Dark Mode, Navigation, Cart, Contact Form
=================================================== */

/* ============================
   1. DARK MODE TOGGLE
============================ */

// Get the dark mode button
const darkModeToggle = document.getElementById('darkModeToggle');

if (darkModeToggle) {

    // Load saved dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark');
    }

    // Toggle dark mode on button click
    darkModeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');

        // Save the preference to localStorage
        if (document.body.classList.contains('dark')) {
            localStorage.setItem('darkMode', 'enabled');
        } else {
            localStorage.setItem('darkMode', 'disabled');
        }
    });

} else {
    console.warn("⚠ Dark Mode toggle button not found!");
}


/* ============================
   2. MOBILE NAVIGATION (HAMBURGER)
============================ */

// Grab the elements safely
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {

    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');

        // Prevent body scrolling when menu is open
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (event) => {
        const isClickInside = navLinks.contains(event.target) || hamburger.contains(event.target);
        if (!isClickInside && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            hamburger.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

} else {
    console.warn("⚠ Hamburger or nav-links not found!");
}


/* ============================
   3. CONTACT FORM HANDLING
============================ */

const contactForm = document.getElementById('contactform');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent page refresh

        // Gather form data
        const formData = {
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim(),
            newsletter: document.getElementById('newsletter').checked
        };

        // Basic validation
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
            alert('Please fill in all the required fields (*)');
            return;
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            alert('Please enter a valid email address');
            return;
        }

        // Show loading state on submit button
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            console.log('Form submitted:', formData);
            alert(`Thank you, ${formData.firstName}! Your message has been sent. We will respond within 24 hours.`);
            
            // Reset form
            contactForm.reset();
            
            // Reset button
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 1500);
    });
}


/* ============================
   4. TOAST NOTIFICATIONS
============================ */

function showToast(message, type = "success") {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type}`;

    setTimeout(() => {
        toast.className = 'toast';
    }, 2500);
}


/* ============================
   5. CART SYSTEM
============================ */

// Load cart from localStorage or start empty
let cartItems = JSON.parse(localStorage.getItem("cart")) || [];

// Grab cart link in navbar
const cartLink = document.getElementById("cart-link");

// Update cart count in navbar
function updateCartCount() {
    if (cartLink) {
        cartLink.textContent = `Cart (${cartItems.length})`;
    }
}

// Run immediately
updateCartCount();

// Add-to-Cart button functionality
const addToCartButtons = document.querySelectorAll(".add-to-cart-btn");

addToCartButtons.forEach(button => {
    button.addEventListener("click", function () {
        const productCard = this.closest(".product-card");
        const productName = productCard.querySelector("h3").textContent;
        const priceText = productCard.querySelector(".product-price").textContent;
        const productPrice = Number(priceText.replace("$", ""));

        // Check if item already exists
        const existingItem = cartItems.find(item => item.name === productName);
        if (existingItem) {
            showToast("⚠ Item already in cart", "error");
            return;
        }

        // Add item to cart
        cartItems.push({ name: productName, price: productPrice, quantity: 1 });

        // Save cart
        localStorage.setItem("cart", JSON.stringify(cartItems));

        // Update navbar count
        updateCartCount();

        // Show success toast
        showToast(`✔ ${productName} added to cart`, "success");

        // Button feedback
        button.textContent = "Added!";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = "Add to Cart";
            button.disabled = false;
        }, 1500);
    });
});

console.log("✅ Script loaded successfully!");
