// Contact Form Handler
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        // Validate form
        if (!name || !email || !subject || !message) {
            alert('Bitte füllen Sie alle erforderlichen Felder aus!');
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Bitte geben Sie eine gültige E-Mail-Adresse ein!');
            return;
        }

        // Require explicit privacy-policy consent before sending
        const privacyConsent = document.getElementById('privacyConsent');
        if (privacyConsent && !privacyConsent.checked) {
            alert('Bitte bestätigen Sie, dass Sie mit der Verarbeitung Ihrer Daten einverstanden sind.');
            return;
        }

        // Honeypot spam trap – if filled, silently drop
        const honey = document.querySelector('input[name="_honey"]');
        if (honey && honey.value) {
            return;
        }

        // Send the form data by e-mail to SusanneMula@hotmail.com via FormSubmit
        const submitButton = contactForm.querySelector('button[type="submit"]');
        const originalButtonText = submitButton ? submitButton.innerHTML : '';
        if (submitButton) {
            submitButton.disabled = true;
            submitButton.innerHTML = 'Wird gesendet...';
        }

        const formData = new FormData(contactForm);

        fetch('https://formsubmit.co/ajax/SusanneMula@hotmail.com', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: formData
        })
        .then(response => response.json())
        .then(() => {
            // Hide the form
            contactForm.style.display = 'none';

            // Show success message
            successMessage.style.display = 'flex';

            // Reset form after a few seconds
            setTimeout(() => {
                contactForm.reset();
                contactForm.style.display = 'flex';
                contactForm.style.flexDirection = 'column';
                successMessage.style.display = 'none';
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.innerHTML = originalButtonText;
                }
            }, 5000);
        })
        .catch(() => {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.innerHTML = originalButtonText;
            }
            alert('Ihre Nachricht konnte leider nicht gesendet werden. Bitte versuchen Sie es erneut oder rufen Sie uns unter 02166 / 6726736 an.');
        });
    });
}

// Privacy-friendly Google Maps: only load the embed (and contact Google's
// servers) after the visitor explicitly clicks the button.
const loadMapBtn = document.getElementById('loadMapBtn');
if (loadMapBtn) {
    loadMapBtn.addEventListener('click', function() {
        const container = document.getElementById('mapContainer');
        const placeholder = document.getElementById('mapPlaceholder');
        const src = container ? container.getAttribute('data-map-src') : '';
        if (!container || !src) return;

        const iframe = document.createElement('iframe');
        iframe.src = src;
        iframe.width = '100%';
        iframe.height = '450';
        iframe.style.border = '0';
        iframe.loading = 'lazy';
        iframe.referrerPolicy = 'no-referrer-when-downgrade';
        iframe.setAttribute('allowfullscreen', '');
        iframe.title = 'Google Maps – Die Engel, Friedrichstraße 42, Mönchengladbach';

        container.innerHTML = '';
        container.appendChild(iframe);
        if (placeholder) placeholder.remove();
    });
}

// Navigation Active Link
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});

// Smooth Scroll for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            const element = document.querySelector(href);
            if (element) {
                e.preventDefault();
                element.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});


// Premium mobile navigation
function initMobileNavigation() {
    const navbarContainer = document.querySelector('.navbar-container');
    const navMenu = document.querySelector('.nav-menu');
    if (!navbarContainer || !navMenu || navbarContainer.querySelector('.mobile-menu-toggle')) return;

    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'mobile-menu-toggle';
    toggle.setAttribute('aria-label', 'Menü öffnen');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = '<span></span>';

    navbarContainer.insertBefore(toggle, navMenu);

    const closeMenu = () => {
        navMenu.classList.remove('mobile-open');
        toggle.classList.remove('active');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Menü öffnen');
    };

    toggle.addEventListener('click', () => {
        const open = navMenu.classList.toggle('mobile-open');
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    });

    navMenu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
        if (!navbarContainer.contains(event.target)) closeMenu();
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) closeMenu();
    });
}

function initMobileCallButton() {
    if (window.innerWidth > 768 || document.querySelector('.mobile-call-fab')) return;
    const phone = document.querySelector('.nav-contact a[href^="tel:"]');
    if (!phone) return;
    const fab = document.createElement('a');
    fab.className = 'mobile-call-fab';
    fab.href = phone.getAttribute('href');
    fab.setAttribute('aria-label', 'Jetzt anrufen');
    fab.title = 'Jetzt anrufen';
    fab.textContent = '☎';
    document.body.appendChild(fab);
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileNavigation();
    initMobileCallButton();
});

// Mobile Navigation Toggle (legacy compatibility)
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.classList.toggle('active');
    });
}

// Scroll to Top Button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '↑';
scrollTopBtn.className = 'scroll-top-btn';
scrollTopBtn.style.display = 'none';
scrollTopBtn.style.position = 'fixed';
scrollTopBtn.style.bottom = '20px';
scrollTopBtn.style.right = '20px';
scrollTopBtn.style.width = '50px';
scrollTopBtn.style.height = '50px';
scrollTopBtn.style.background = 'linear-gradient(135deg, #0066cc 0%, #00d4ff 100%)';
scrollTopBtn.style.color = 'white';
scrollTopBtn.style.border = 'none';
scrollTopBtn.style.borderRadius = '50%';
scrollTopBtn.style.cursor = 'pointer';
scrollTopBtn.style.fontSize = '24px';
scrollTopBtn.style.zIndex = '999';
scrollTopBtn.style.boxShadow = '0 4px 12px rgba(0, 102, 204, 0.3)';
scrollTopBtn.style.transition = 'all 0.3s ease';

document.body.appendChild(scrollTopBtn);

window.addEventListener('scroll', function() {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.display = 'block';
    } else {
        scrollTopBtn.style.display = 'none';
    }
});

scrollTopBtn.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

scrollTopBtn.addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.1)';
});

scrollTopBtn.addEventListener('mouseout', function() {
    this.style.transform = 'scale(1)';
});

// Add animation classes on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
        }
    });
}, observerOptions);

// Observe all service items and cards
document.querySelectorAll('.service-item, .service-detail-card, .pricing-card, .team-member, .reason-card, .faq-item').forEach(item => {
    item.style.opacity = '0';
    observer.observe(item);
});

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Phone number formatting (optional)
const phoneInputs = document.querySelectorAll('input[type="tel"]');
phoneInputs.forEach(input => {
    input.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = value;
            } else if (value.length <= 6) {
                value = value.slice(0, 3) + ' / ' + value.slice(3);
            } else {
                value = value.slice(0, 4) + ' / ' + value.slice(4, 7) + ' ' + value.slice(7, 10);
            }
        }
        this.value = value;
    });
});

console.log('Die Engel Website - All scripts loaded successfully!');
