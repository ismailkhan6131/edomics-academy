/**
 * Edomics Academy - Main JavaScript File
 * Handles interactive elements and DOM manipulation
 */

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
    initializeMobileMenu();
    initializeScrollEffects();
    attachEventListeners();
    initializeEnrollModal();
});

/**
 * Initialize Mobile Menu Toggle
 */
function initializeMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (!menuBtn || !mobileMenu) return;

    // Toggle menu on button click
    menuBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        mobileMenu.classList.toggle('hidden');
    });

    // Close menu when a link is clicked
    const menuLinks = mobileMenu.querySelectorAll('a');
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
            mobileMenu.classList.add('hidden');
        }
    });
}

/**
 * Add smooth scroll effects
 */
function initializeScrollEffects() {
    // Add active state to navigation links on scroll
    const sections = document.querySelectorAll('section[id], header');
    
    window.addEventListener('scroll', function() {
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 200) {
                currentSection = section.getAttribute('id');
            }
        });

        // Update active nav link
        document.querySelectorAll('nav a[href^="#"]').forEach(link => {
            link.classList.remove('text-blue-600', 'font-bold');
            if (currentSection && link.getAttribute('href') === '#' + currentSection) {
                link.classList.add('text-blue-600', 'font-bold');
            }
        });
    });
}

/**
 * Attach event listeners to buttons and interactive elements
 */
function attachEventListeners() {
    // Handle Enroll buttons
    document.querySelectorAll('button, a').forEach(btn => {
        if (btn.textContent.toLowerCase().includes('enroll')) {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                openEnrollModal();
            });
        }
    });

    // Handle action buttons
    const actionButtons = document.querySelectorAll('button');
    actionButtons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

/**
 * Smooth scroll to a specific section
 * @param {string} sectionId - The ID of the section to scroll to
 */
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

/**
 * Handle form submission (when form is added)
 */
function handleFormSubmit(e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(e.target);

    // Validate
    if (!formData.get('name') || !formData.get('email')) {
        alert('Please fill in all fields');
        return;
    }

    // Here you would send data to server
    console.log('Form submitted:', Object.fromEntries(formData));

    // Show success message
    alert('Thank you for your interest! We will contact you soon.');
    e.target.reset();
    closeEnrollModal();
}

/**
 * Initialize Enrollment Modal
 */
function initializeEnrollModal() {
    const modal = document.getElementById('enrollModal');
    const closeBtn = document.getElementById('closeModal');
    const cancelBtn = document.getElementById('cancelBtn');
    const enrollForm = document.getElementById('enrollForm');

    if (!modal) return;

    // Close modal on X button
    closeBtn.addEventListener('click', closeEnrollModal);

    // Close modal on Cancel button
    cancelBtn.addEventListener('click', closeEnrollModal);

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeEnrollModal();
        }
    });

    // Handle form submission
    if (enrollForm) {
        enrollForm.addEventListener('submit', handleFormSubmit);
    }

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeEnrollModal();
        }
    });
}

/**
 * Open Enrollment Modal
 */
function openEnrollModal() {
    const modal = document.getElementById('enrollModal');
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }
}

/**
 * Close Enrollment Modal
 */
function closeEnrollModal() {
    const modal = document.getElementById('enrollModal');
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

/**
 * Polyfill for older browsers
 */
if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = function() {
        this.parentElement.scrollTop = this.offsetTop;
    };
}

// Export functions for external use if needed
window.edomicsApp = {
    scrollToSection: scrollToSection,
    handleFormSubmit: handleFormSubmit,
    openEnrollModal: openEnrollModal,
    closeEnrollModal: closeEnrollModal
};
