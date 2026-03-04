// WayWatch Landing Page
console.log("WayWatch Landing Page Loaded.");

document.addEventListener('DOMContentLoaded', () => {

    // ── Theme Toggle ──
    const themeToggle = document.getElementById('theme-toggle');
    const root = document.documentElement;

    // Load saved preference or respect OS preference
    const savedTheme = localStorage.getItem('waywatch-theme');
    if (savedTheme) {
        root.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        root.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const current = root.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        localStorage.setItem('waywatch-theme', next);
    });

    // ── Hamburger Menu ──
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const overlay = document.getElementById('mobile-overlay');

    function openMenu() {
        hamburger.classList.add('active');
        navLinks.classList.add('open');
        overlay.classList.add('visible');
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    overlay.addEventListener('click', closeMenu);

    // Close menu when a nav link is tapped
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // Close menu on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMenu();
    });

    // ── Waitlist Form ──
    const form = document.querySelector('.waitlist-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput.value) {
                const btn = form.querySelector('button');
                const originalText = btn.textContent;
                btn.textContent = "JOINED!";
                btn.style.backgroundColor = "var(--color-success)";
                emailInput.value = "";
                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.backgroundColor = "var(--color-accent)";
                }, 3000);
            }
        });
    }
});
