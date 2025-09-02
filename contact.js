// Add this new function to your script.js file
function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const formStatus = document.getElementById('form-status');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Create a FormData object from the form
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        // Show a "sending" message
        formStatus.innerHTML = 'Sending...';
        formStatus.style.color = 'var(--text-light)';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (result.success) {
                formStatus.innerHTML = 'Message sent successfully!';
                formStatus.style.color = 'var(--green)';
                form.reset(); // Clear the form fields
            } else {
                console.error('Submission error:', result);
                formStatus.innerHTML = result.message || 'An error occurred. Please try again.';
                formStatus.style.color = 'var(--red)';
            }
        } catch (error) {
            console.error('Fetch error:', error);
            formStatus.innerHTML = 'A network error occurred. Please check your connection.';
            formStatus.style.color = 'var(--red)';
        }

        // Hide the status message after 5 seconds
        setTimeout(() => {
            formStatus.innerHTML = '';
        }, 5000);
    });
}

// Now, update your main DOMContentLoaded listener to call this new function
document.addEventListener('DOMContentLoaded', () => {
    // This is the main entry point for all JavaScript functionality.
    // It ensures the DOM is fully loaded before any scripts run.

    // Initialize navigation features
    initNavbar();

    // Initialize the infinite scrolling chapters carousel (if on the home page)
    if (document.querySelector('.carousel-row')) {
        initChaptersCarousel();
    }
    
    // Initialize the contact form (if on the contact page)
    initContactForm();

    // Initialize features that are triggered by scrolling
    initScrollFeatures();

    // Initialize miscellaneous interactive elements
    initInteractiveElements();

    console.log('IEEE SB CEK Website initialized successfully!');
});