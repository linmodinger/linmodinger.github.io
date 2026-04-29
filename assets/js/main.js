/* ============================================
   Portfolio — Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll-based fade-in animations ---
    const fadeElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -20px 0px'
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach((el, index) => {
        el.style.transitionDelay = `${index % 3 * 0.1}s`;

        // Elements already in viewport get shown immediately
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            el.classList.add('visible');
        } else {
            fadeObserver.observe(el);
        }
    });

    // --- Navigation scroll effect ---
    const nav = document.getElementById('nav');

    const handleNavScroll = () => {
        if (window.scrollY > 50) {
            nav.classList.add('nav--scrolled');
        } else {
            nav.classList.remove('nav--scrolled');
        }
    };

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // --- Mobile menu toggle ---
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    navToggle.addEventListener('click', () => {
        const isOpen = navToggle.classList.toggle('active');
        navLinks.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
        });
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

// --- Active nav link highlighting ---
    const sections = document.querySelectorAll('section[id]');

    const highlightNav = () => {
        const scrollPos = window.scrollY + 120;

        sections.forEach((section) => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            const link = document.querySelector(`.nav__links a[href="#${id}"]`);

            if (link) {
                if (scrollPos >= top && scrollPos < top + height) {
                    link.style.color = 'var(--color-accent)';
                    link.setAttribute('aria-current', 'page');
                } else {
                    link.style.color = '';
                    link.removeAttribute('aria-current');
                }
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    // --- Projects carousel nav buttons ---
    const carousel = document.querySelector('.projects__grid');
    const btnPrev = document.querySelector('.projects__nav--prev');
    const btnNext = document.querySelector('.projects__nav--next');

    if (carousel && btnPrev && btnNext) {
        const scrollByCard = (direction) => {
            const card = carousel.querySelector('article');
            if (!card) return;
            const gap = parseFloat(getComputedStyle(carousel).gap) || 16;
            const delta = (card.offsetWidth + gap) * direction;
            carousel.scrollBy({ left: delta, behavior: 'smooth' });
        };

        btnPrev.addEventListener('click', () => scrollByCard(-1));
        btnNext.addEventListener('click', () => scrollByCard(1));

        const updateNavState = () => {
            const atStart = carousel.scrollLeft <= 4;
            const atEnd = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 4;
            btnPrev.disabled = atStart;
            btnNext.disabled = atEnd;
        };

        carousel.addEventListener('scroll', updateNavState, { passive: true });
        window.addEventListener('resize', updateNavState);
        updateNavState();
    }
});
