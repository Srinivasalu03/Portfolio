document.addEventListener('DOMContentLoaded', function () {
    // --- Scroll to top on page refresh ---
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);

    // --- Element Selections ---
    const header = document.getElementById('header');
    const navToggle = document.getElementById('nav-toggle');
    const navLinksContainer = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    const themeToggle = document.getElementById('checkbox');
    const backToTopButton = document.getElementById('back-to-top');
    const sections = document.querySelectorAll('main section');

    // --- Dark Mode Functionality ---
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        document.body.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeToggle.checked = true;
        }
    }

    function switchTheme(e) {
        if (e.target.checked) {
            document.body.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
        }
    }
    themeToggle.addEventListener('change', switchTheme, false);

    // --- Typed.js Hero Animation ---
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: ['Developer', 'AI Builder', 'Problem Solver'],
            typeSpeed: 100,
            backSpeed: 50,
            loop: true,
            backDelay: 2000,
        });
    }

    // --- Scroll-based Functionality ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    // --- Mobile Navigation ---
    navToggle.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (link.closest('.theme-switch-wrapper')) return;
            navLinksContainer.classList.remove('active');
        });
    });

    // --- Intersection Observer for Animations & Nav Highlighting ---
    const observerCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Active Nav Link Highlighting
                const id = entry.target.getAttribute('id');
                const navLink = document.querySelector(`.nav-link[href="#${id}"]`);

                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }

                // Fade-in animation
                if (entry.target.classList.contains('fade-in')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    };

    // --- THE FIX IS HERE ---
    // We are changing the rootMargin to be more forgiving at the bottom of the page.
    const observerOptions = {
        rootMargin: "0px 0px -20% 0px" // Old value was "-40% 0px -60% 0px"
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    document.querySelectorAll('main section, .fade-in').forEach(el => {
        observer.observe(el);
    });
});