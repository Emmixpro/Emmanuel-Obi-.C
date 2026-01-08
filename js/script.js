// Basic interactions (Scroll effect, Mobile menu, Scroll Animations)

document.addEventListener('DOMContentLoaded', () => {
    // Dark Mode Logic
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'theme-toggle';
    toggleBtn.innerHTML = '☀'; // Default icon
    toggleBtn.title = "Toggle Dark Mode";

    // Insert after nav or inside header
    const navContainer = document.querySelector('.nav-container');
    if (navContainer) {
        navContainer.appendChild(toggleBtn);
    }

    const savedTheme = localStorage.getItem('theme');
    // Default to dark mode (per user high-tech request) if no save
    if (savedTheme === 'dark' || !savedTheme) {
        document.body.classList.add('dark-mode');
        toggleBtn.innerHTML = '☀'; // Shows sun (to switch to light)
    } else {
        document.body.classList.remove('dark-mode');
        toggleBtn.innerHTML = '☾'; // Shows moon (to switch to dark)
    }

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            toggleBtn.innerHTML = '☀';
        } else {
            localStorage.setItem('theme', 'light');
            toggleBtn.innerHTML = '☾';
        }
    });

    const header = document.querySelector('header');

    // Add scroll effect to header
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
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

    // Intersection Observer for Scroll Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // Mobile Menu Toggle
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-links");

    if (hamburger) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        document.querySelectorAll(".nav-links a").forEach(n => n.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navMenu.classList.remove("active");
        }));
    }

    // Lightbox Functionality
    const lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    document.body.appendChild(lightbox);

    const lightboxImg = document.createElement('img');
    lightbox.appendChild(lightboxImg);

    const closeBtn = document.createElement('span');
    closeBtn.className = 'lightbox-close';
    closeBtn.innerHTML = '&times;';
    lightbox.appendChild(closeBtn);

    // Open Lightbox
    const projectImages = document.querySelectorAll('.project-preview img');
    projectImages.forEach(img => {
        img.style.cursor = 'zoom-in'; // Visual cue
        img.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });

    // Close Lightbox (Click outside or X)
    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove('active');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            lightbox.classList.remove('active');
        }
    });
});
