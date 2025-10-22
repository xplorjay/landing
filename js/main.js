document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const form = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('email');
    const formMessage = document.querySelector('.form-message');
    const themeToggle = document.getElementById('themeToggle');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // Theme toggle functionality
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Extract colors from logo (when logo is loaded)
    const logo = document.querySelector('.logo');
    logo.addEventListener('load', () => {
        try {
            extractColorsFromLogo(logo);
        } catch (error) {
            console.warn('Could not extract colors from logo:', error);
        }
    });

    // Form submission handling
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = emailInput.value.trim();

        // Basic email validation
        if (!isValidEmail(email)) {
            showMessage('Please enter a valid email address', 'error');
            return;
        }

        try {
            // If using Formspree, uncomment the following:
            /*
            const response = await fetch(form.action, {
                method: 'POST',
                body: JSON.stringify({ email }),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) throw new Error('Submission failed');
            */

            // For demo, just show success
            showMessage('Thanks for subscribing! We\'ll keep you updated.', 'success');
            emailInput.value = '';

        } catch (error) {
            showMessage('Something went wrong. Please try again.', 'error');
        }
    });

    // Helper functions
    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;

        // Clear message after 5 seconds
        setTimeout(() => {
            formMessage.className = 'form-message';
        }, 5000);
    }

    function extractColorsFromLogo(logoImg) {
        // Create canvas to analyze logo colors
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = logoImg.naturalWidth;
        canvas.height = logoImg.naturalHeight;

        // Draw image to canvas
        ctx.drawImage(logoImg, 0, 0);

        // Get image data
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

        // Calculate dominant color (simple average for demo)
        let r = 0, g = 0, b = 0, count = 0;

        for (let i = 0; i < imageData.length; i += 4) {
            if (imageData[i + 3] > 128) { // Only consider mostly opaque pixels
                r += imageData[i];
                g += imageData[i + 1];
                b += imageData[i + 2];
                count++;
            }
        }

        if (count > 0) {
            r = Math.round(r / count);
            g = Math.round(g / count);
            b = Math.round(b / count);

            // Set CSS variables
            const root = document.documentElement;
            root.style.setProperty('--primary', `rgb(${r}, ${g}, ${b})`);
            root.style.setProperty('--primary-dark', `rgb(${r * 0.8}, ${g * 0.8}, ${b * 0.8})`);
            root.style.setProperty('--accent', `rgb(${Math.min(r + 40, 255)}, ${Math.min(g + 40, 255)}, ${Math.min(b + 40, 255)})`);
        }
    }
});