// Main JavaScript for Revnotech Research Website

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize theme
    initTheme();
    
    // Initialize mobile menu
    initMobileMenu();
    
    // Initialize animated counters
    initCounters();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize contact form if exists
    if (document.getElementById('contact-form')) {
        initContactForm();
    }
    
    // Initialize Google Map if exists
    if (document.getElementById('map')) {
        initMap();
    }
});

// Theme Toggle Functionality
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIconMoon = themeToggle?.querySelector('.fa-moon');
    const themeIconSun = themeToggle?.querySelector('.fa-sun');
    
    // Check for saved theme or prefer-color-scheme
    const savedTheme = localStorage.getItem('theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply the saved theme
    if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        if (themeIconMoon) themeIconMoon.classList.add('hidden');
        if (themeIconSun) themeIconSun.classList.remove('hidden');
    } else {
        document.documentElement.classList.remove('dark');
        if (themeIconMoon) themeIconMoon.classList.remove('hidden');
        if (themeIconSun) themeIconSun.classList.add('hidden');
    }
    
    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.documentElement.classList.contains('dark');
            
            if (isDark) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
                if (themeIconMoon) themeIconMoon.classList.remove('hidden');
                if (themeIconSun) themeIconSun.classList.add('hidden');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
                if (themeIconMoon) themeIconMoon.classList.add('hidden');
                if (themeIconSun) themeIconSun.classList.remove('hidden');
            }
        });
    }
}

// Mobile Menu Functionality
function initMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            
            // Toggle icon between bars and times
            const icon = mobileMenuButton.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
        
        // Close mobile menu when clicking on a link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                const icon = mobileMenuButton.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }
}

// Animated Counters
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    
    if (counters.length === 0) return;
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    // Function to animate counter
    function animateCounter(counter) {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const step = target / (duration / 16); // 60fps
        
        let current = 0;
        
        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current);
        }, 16);
        
        // Mark as animated
        counter.setAttribute('data-animated', 'true');
    }
    
    // Check counters on scroll
    function checkCounters() {
        counters.forEach(counter => {
            if (isInViewport(counter) && counter.getAttribute('data-animated') !== 'true') {
                animateCounter(counter);
            }
        });
    }
    
    // Initial check
    checkCounters();
    
    // Check on scroll
    window.addEventListener('scroll', checkCounters);
}

// Scroll Animations for Sections
function initScrollAnimations() {
    const animatedSections = document.querySelectorAll('.section-transition');
    
    if (animatedSections.length === 0) return;
    
    // Function to check if element is in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
            rect.bottom >= 0
        );
    }
    
    // Function to add visible class
    function showSection(section) {
        section.classList.add('section-visible');
    }
    
    // Check sections on scroll
    function checkSections() {
        animatedSections.forEach(section => {
            if (isInViewport(section)) {
                showSection(section);
            }
        });
    }
    
    // Initial check
    checkSections();
    
    // Check on scroll
    window.addEventListener('scroll', checkSections);
}

// Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const formObject = Object.fromEntries(formData);
        
        // Simple validation
        let isValid = true;
        const requiredFields = contactForm.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.classList.add('border-red-500');
            } else {
                field.classList.remove('border-red-500');
            }
        });
        
        if (!isValid) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }
        
        // Email validation
        const emailField = contactForm.querySelector('input[type="email"]');
        if (emailField && !isValidEmail(emailField.value)) {
            showFormMessage('Please enter a valid email address.', 'error');
            emailField.classList.add('border-red-500');
            return;
        }
        
        // Show success message (in a real app, you would send data to a server here)
        showFormMessage('Thank you for your message. We will get back to you soon!', 'success');
        
        // Reset form
        contactForm.reset();
        
        // Remove success message after 5 seconds
        setTimeout(() => {
            const messageDiv = contactForm.querySelector('.form-message');
            if (messageDiv) {
                messageDiv.remove();
            }
        }, 5000);
    });
}

// Email validation helper
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Show form message
function showFormMessage(message, type) {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    // Remove existing message
    const existingMessage = contactForm.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message p-4 rounded-lg mb-4 ${
        type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`;
    messageDiv.textContent = message;
    
    // Insert message at the top of the form
    contactForm.insertBefore(messageDiv, contactForm.firstChild);
}

// Initialize Google Map
function initMap() {
    // In a real implementation, you would initialize Google Maps API here
    // For this demo, we'll create a placeholder with a static image
    
    const mapElement = document.getElementById('map');
    if (!mapElement) return;
    
    // Create a placeholder map image
    mapElement.innerHTML = `
        <div class="w-full h-full bg-gray-200 dark:bg-gray-800 flex flex-col items-center justify-center">
            <i class="fas fa-map-marked-alt text-4xl text-gray-400 mb-4"></i>
            <p class="text-gray-500 dark:text-gray-400">Google Maps Integration</p>
            <p class="text-sm text-gray-400 dark:text-gray-500 mt-2">Location: 47 A, Pandey Villa, Bharat Nagar, Lucknow</p>
        </div>
    `;
    
    // Note: For actual Google Maps integration, you would need:
    // 1. A Google Maps API key
    // 2. Include the Google Maps script in your HTML
    // 3. Initialize the map with coordinates
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only process internal page anchors
        if (href === '#') return;
        
        if (href.startsWith('#') && document.querySelector(href)) {
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
    });
});