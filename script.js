/**
 * IEEE SB CEK Website - Optimized JavaScript
 *
 * This script handles all dynamic functionality including:
 * - Navigation (mobile, dropdowns, scroll effects)
 * - Chapter carousel initialization and interactions
 * - Scroll-based animations and active link highlighting
 * - Utility functions like smooth scrolling and back-to-top button
 */

document.addEventListener('DOMContentLoaded', () => {
    // This is the main entry point for all JavaScript functionality.
    // It ensures the DOM is fully loaded before any scripts run.

    // Initialize navigation features
    initNavbar();

    // Initialize the infinite scrolling chapters carousel
    initChaptersCarousel();

    // Initialize features that are triggered by scrolling
    initScrollFeatures();

    // Initialize miscellaneous interactive elements
    initInteractiveElements();

    console.log('IEEE SB CEK Website initialized successfully!');
});

/**
 * Initializes all navigation-related functionality.
 */
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const dropdown = document.querySelector('.dropdown');
    const dropdownToggle = document.querySelector('.dropdown-toggle');

    if (!navbar || !navToggle || !navMenu) return;

    // --- Mobile Navigation Toggle ---
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        // Close dropdown when mobile menu is closed
        if (!navMenu.classList.contains('active') && dropdown) {
            dropdown.classList.remove('active');
        }
    });

    // --- Dropdown Menu Logic (Desktop & Mobile) ---
    if (dropdown && dropdownToggle) {
        // Desktop hover behavior
        dropdown.addEventListener('mouseenter', () => {
            if (window.innerWidth > 768) dropdown.classList.add('active');
        });
        dropdown.addEventListener('mouseleave', () => {
            if (window.innerWidth > 768) dropdown.classList.remove('active');
        });

        // Mobile click behavior
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }

    // --- Close Menus on Link Click ---
    // Use event delegation for better performance
    navMenu.addEventListener('click', (e) => {
        if (e.target.matches('.nav-link:not(.dropdown-toggle)') || e.target.matches('.dropdown-item')) {
            // Close mobile menu
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            // Close dropdown
            if (dropdown) dropdown.classList.remove('active');
        }
    });


    // --- Navbar Style & Visibility on Scroll ---
    let lastScrollTop = 0;
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add 'scrolled' class for background/shadow
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hide/show navbar on scroll direction
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    }, { passive: true }); // Use passive listener for better scroll performance
}

/**
 * Initializes the infinite scrolling chapters carousel.
 * It clones the logo items to create a seamless loop.
 */
function initChaptersCarousel() {
    const carouselRows = document.querySelectorAll('.carousel-row');
    if (carouselRows.length === 0) return;

    // --- Create seamless loop by duplicating content ---
    carouselRows.forEach(row => {
        const content = Array.from(row.children);
        content.forEach(item => {
            const clone = item.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true'); // Hide clones from screen readers
            row.appendChild(clone);
        });
    });

    // --- Add interactive behaviors to logo items ---
    const logoItems = document.querySelectorAll('.logo-item');
    logoItems.forEach(item => {
        // Pause animation on hover/focus for accessibility and usability
        const parentRow = item.closest('.carousel-row');
        const setPlayState = (state) => {
            if (parentRow) parentRow.style.animationPlayState = state;
        };

        item.addEventListener('mouseenter', () => setPlayState('paused'));
        item.addEventListener('mouseleave', () => setPlayState('running'));
        item.addEventListener('focus', () => setPlayState('paused'));
        item.addEventListener('blur', () => setPlayState('running'));

        // Add keyboard accessibility for clicks
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                item.click();
            }
        });
    });
}


/**
 * Initializes all features triggered by scrolling.
 */
function initScrollFeatures() {
    // --- Smooth Scrolling for all anchor links ---
    document.addEventListener('click', (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (link) {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offset = 80; // Navbar height
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });

    // --- Active Nav Link Highlighting (Performance Optimized) ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu .nav-link, .nav-menu .dropdown-item');
    const observerOptions = {
        rootMargin: '-80px 0px -50% 0px' // Trigger when section is in the top part of the viewport
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}` || (id === 'about' && link.closest('.dropdown'))) {
                         link.classList.add('active');
                         if(id === 'about' && link.closest('.dropdown')){
                             document.querySelector('.dropdown-toggle').classList.add('active');
                         }
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => sectionObserver.observe(section));


    // --- Back to Top Button ---
    const backToTopButton = document.querySelector('.back-to-top');
    if (backToTopButton) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 500) {
                backToTopButton.classList.add('visible');
            } else {
                backToTopButton.classList.remove('visible');
            }
        }, { passive: true });

        // The smooth scroll handler above will automatically handle the click event.
    }
}


/**
 * Initializes other interactive elements and animations.
 */
function initInteractiveElements() {
    // --- Fade-in animations for elements on scroll ---
    const animatedElements = document.querySelectorAll('.about-content, .about-image, .event-card, .membership-card');
    if ('IntersectionObserver' in window) {
        const elementObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.animation = `slideUp 0.8s ease forwards`;
                    observer.unobserve(entry.target); // Animate only once
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach(el => {
            el.style.opacity = '0'; // Hide elements initially
            elementObserver.observe(el);
        });
    }
}

// Add necessary CSS for the back-to-top button visibility transition
const style = document.createElement('style');
style.textContent = `
    .back-to-top {
        opacity: 0;
        visibility: hidden;
        transition: opacity 0.3s ease, visibility 0.3s ease, transform 0.3s ease;
    }
    .back-to-top.visible {
        opacity: 1;
        visibility: visible;
    }
    .back-to-top:hover {
        transform: scale(1.1);
    }
`;
document.head.appendChild(style);