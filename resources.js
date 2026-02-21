document.addEventListener("DOMContentLoaded", () => {
    // Initialize mobile menu
    initMobileMenu()
  
    // Initialize language selector
    initLanguageSelector()
  
    // Initialize contact form validation
    initContactForm()
  
    // Initialize FAQ accordion
    initFaqAccordion()
  })
// Modal functionality

function setupModals() {
    const modalTriggers = document.querySelectorAll('[data-modal-trigger]');
    const modals = document.querySelectorAll('.modal');

    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const modalId = trigger.getAttribute('data-modal-trigger');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.classList.add('active');
            }
        });
    });

    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
    });
}

// Scroll animations
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize all interactive elements
document.addEventListener('DOMContentLoaded', () => {
    setupModals();
    setupScrollAnimations();
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Mobile menu toggle
const mobileMenuButton = document.querySelector('.mobile-menu-button');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuButton && navLinks) {
    mobileMenuButton.addEventListener('click', () => {
        navLinks.classList.toggle('hidden');
    });
}

// Resource card hover effects
document.querySelectorAll('.resource-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.classList.add('scale-hover');
        card.classList.add('glow');
    });

    card.addEventListener('mouseleave', () => {
        card.classList.remove('scale-hover');
        card.classList.remove('glow');
    });
});

// Feature card animations
document.querySelectorAll('.feature-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.classList.add('translate-hover');
    });

    card.addEventListener('mouseleave', () => {
        card.classList.remove('translate-hover');
    });
});

// Search functionality
const searchInput = document.querySelector('.search-input');
const resourceCards = document.querySelectorAll('.resource-card');

if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        
        resourceCards.forEach(card => {
            const title = card.querySelector('.resource-title').textContent.toLowerCase();
            const description = card.querySelector('.resource-description').textContent.toLowerCase();
            
            if (title.includes(searchTerm) || description.includes(searchTerm)) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    });
}