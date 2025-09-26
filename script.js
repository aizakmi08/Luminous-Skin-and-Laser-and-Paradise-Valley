// Form handling and interactive features
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const ctaButtons = document.querySelectorAll('.cta-button');

    // Smooth scroll for anchor links
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Contact form handling
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const message = formData.get('message');

            // Basic validation
            if (!name || !email || !phone) {
                alert('Please fill in all required fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }

            // Show loading state
            const submitButton = this.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            // Simulate form submission (replace with actual form handling)
            setTimeout(() => {
                // Success message
                alert('Thank you for your interest! We will contact you soon to schedule your free consultation.');
                
                // Reset form
                this.reset();
                
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 1500);
        });
    }

    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 20) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'saturate(180%) blur(20px)';
            navbar.style.borderBottom = '0.5px solid rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.8)';
            navbar.style.backdropFilter = 'saturate(180%) blur(20px)';
            navbar.style.borderBottom = '0.5px solid rgba(0, 0, 0, 0.04)';
        }
    });

    // Add animation on scroll for benefit cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe benefit cards for animation
    const benefitCards = document.querySelectorAll('.benefit-card');
    benefitCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Phone number click tracking (for analytics)
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    phoneLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Track phone clicks (replace with actual analytics)
            console.log('Phone number clicked:', this.href);
        });
    });

    // Add Apple-style hover effects to CTA buttons
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Special offer countdown (optional feature)
    function createCountdown() {
        const offerSection = document.querySelector('.special-offer');
        if (!offerSection) return;

        // Create countdown element
        const countdownElement = document.createElement('div');
        countdownElement.className = 'countdown';
        countdownElement.innerHTML = `
            <div class="countdown-text">Limited spots remaining:</div>
            <div class="countdown-number">7</div>
        `;
        
        // Add countdown styles
        const countdownStyles = `
            .countdown {
                margin-top: 40px;
                text-align: center;
            }
            .countdown-text {
                font-size: 17px;
                opacity: 0.8;
                margin-bottom: 8px;
                font-weight: 400;
            }
            .countdown-number {
                font-size: 32px;
                font-weight: 600;
                color: #34c759;
                letter-spacing: -0.003em;
            }
        `;
        
        // Add styles to head if not already present
        if (!document.querySelector('#countdown-styles')) {
            const styleSheet = document.createElement('style');
            styleSheet.id = 'countdown-styles';
            styleSheet.textContent = countdownStyles;
            document.head.appendChild(styleSheet);
        }
        
        // Insert countdown after offer description
        const offerDescription = offerSection.querySelector('.offer-description');
        if (offerDescription) {
            offerDescription.parentNode.insertBefore(countdownElement, offerDescription.nextSibling);
        }
    }

    // Initialize countdown
    createCountdown();
});

// Utility function for form validation
function validateForm(formData) {
    const errors = [];
    
    if (!formData.get('name')?.trim()) {
        errors.push('Name is required');
    }
    
    if (!formData.get('email')?.trim()) {
        errors.push('Email is required');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.get('email'))) {
        errors.push('Please enter a valid email address');
    }
    
    if (!formData.get('phone')?.trim()) {
        errors.push('Phone number is required');
    }
    
    return errors;
}

// Function to show success message
function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.innerHTML = `
        <div class="success-content">
            <h3>Thank You!</h3>
            <p>We've received your message and will contact you soon to schedule your free consultation.</p>
            <button onclick="this.parentElement.parentElement.remove()">Close</button>
        </div>
    `;
    
    // Add success message styles
    const successStyles = `
        .success-message {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10000;
        }
        .success-content {
            background: white;
            padding: 2rem;
            border-radius: 15px;
            text-align: center;
            max-width: 400px;
            margin: 0 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
        }
        .success-content h3 {
            color: #4a90e2;
            margin-bottom: 1rem;
        }
        .success-content button {
            background: #4a90e2;
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            margin-top: 1rem;
        }
    `;
    
    if (!document.querySelector('#success-styles')) {
        const styleSheet = document.createElement('style');
        styleSheet.id = 'success-styles';
        styleSheet.textContent = successStyles;
        document.head.appendChild(styleSheet);
    }
    
    document.body.appendChild(successDiv);
}
