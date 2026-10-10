document.addEventListener('DOMContentLoaded', () => {

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function viewTransitionHelper(callback) {
        if (prefersReducedMotion || !document.startViewTransition) {
            callback();
            return;
        }
        document.startViewTransition(() => {
            callback();
        });
    }

    /* ---------------------------------------------------------
       Mobile navigation toggle
    --------------------------------------------------------- */
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');

    function closeNav() {
        if (!mainNav || !navToggle) return;
        mainNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = mainNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', String(isOpen));
        });

        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeNav);
        });

        document.addEventListener('click', (e) => {
            if (mainNav.classList.contains('open') &&
                !mainNav.contains(e.target) &&
                !navToggle.contains(e.target)) {
                closeNav();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeNav();
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 992) closeNav();
        });
    }

    /* ---------------------------------------------------------
       FAQ Accordion
    --------------------------------------------------------- */
    document.querySelectorAll('.faq-question').forEach(item => {
        item.addEventListener('click', () => {
            const parent = item.parentElement;
            const wasActive = parent.classList.contains('active');

            viewTransitionHelper(() => {
                document.querySelectorAll('.faq-item').forEach(faq => {
                    faq.classList.remove('active');
                    const span = faq.querySelector('span:last-child');
                    if (span) span.textContent = '+';
                });

                if (!wasActive) {
                    parent.classList.add('active');
                    const span = item.querySelector('span:last-child');
                    if (span) span.textContent = '\u2212';
                }
            });
        });
    });

    /* ---------------------------------------------------------
       Services Pull Request Logic
    --------------------------------------------------------- */
    const pullBtn = document.getElementById('pull-services-btn');
    const servicesContent = document.getElementById('services-content');

    if (pullBtn && servicesContent) {
        pullBtn.addEventListener('click', () => {
            viewTransitionHelper(() => {
                const isHidden = servicesContent.classList.toggle('hidden');
                pullBtn.textContent = isHidden
                    ? 'View Services (Pull Request)'
                    : 'Hide Services';
                pullBtn.setAttribute('aria-expanded', String(!isHidden));
            });
        });
    }

    /* ---------------------------------------------------------
       Contact Form
       Static-friendly handling: validates the fields and opens the
       user's mail client addressed to the firm's inbox.
    --------------------------------------------------------- */
    document.querySelectorAll('.contact-form').forEach(form => {
        const feedback = form.querySelector('.form-feedback');
        const submitBtn = form.querySelector('button[type="submit"]');
        const recipient = form.dataset.recipient || 'hello@f9xr.org';

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = (form.querySelector('[name="name"]') || {}).value || '';
            const email = (form.querySelector('[name="email"]') || {}).value || '';
            const subject = (form.querySelector('[name="subject"]') || {}).value || '';
            const message = (form.querySelector('[name="message"]') || {}).value || '';

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
                if (feedback) {
                    feedback.textContent = 'Please complete all fields before submitting.';
                    feedback.className = 'form-feedback error';
                }
                return;
            }

            if (!emailPattern.test(email)) {
                if (feedback) {
                    feedback.textContent = 'Please enter a valid email address.';
                    feedback.className = 'form-feedback error';
                }
                return;
            }

            const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
            const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            if (feedback) {
                feedback.textContent = 'Opening your email client to send the inquiry\u2026';
                feedback.className = 'form-feedback success';
            }
            window.location.href = mailto;

            window.setTimeout(() => {
                if (feedback) {
                    feedback.textContent = 'Thank you. If your email client did not open, please write to ' + recipient + '.';
                    feedback.className = 'form-feedback success';
                }
                form.reset();
                if (submitBtn) submitBtn.disabled = false;
            }, 1200);
        });
    });

    /* ---------------------------------------------------------
       Dynamic Dates
    --------------------------------------------------------- */
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    const lastUpdateSpan = document.getElementById('last-update');
    if (lastUpdateSpan) {
        lastUpdateSpan.textContent = new Date().toLocaleDateString('en-IN', {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    }

    /* ---------------------------------------------------------
       Team Carousel
    --------------------------------------------------------- */
    const track = document.getElementById('carousel-track');
    const cards = track ? track.querySelectorAll('.carousel-card') : [];
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const drawer = document.getElementById('carousel-drawer');

    const memberData = [
        { exp: '21+ Years', location: 'New Delhi', email: 'hello@f9xr.org' },
        { exp: '16+ Years', location: 'New Delhi', email: 'hello@f9xr.org' },
        { exp: '11+ Years', location: 'New Delhi', email: 'hello@f9xr.org' },
        { exp: '6+ Years', location: 'New Delhi', email: 'hello@f9xr.org' }
    ];

    let currentIdx = 0;

    function setActiveMember(index) {
        if (!cards.length) return;
        if (index < 0) index = cards.length - 1;
        if (index >= cards.length) index = 0;
        currentIdx = index;

        cards.forEach((c, i) => {
            c.classList.toggle('active', i === index);
            const offset = i - index;
            c.style.transform = offset === 0 ? 'scale(1)' : 'scale(0.88)';
        });

        const data = memberData[index];
        if (drawer && data) {
            drawer.innerHTML = `
                <div class="drawer-item"><span class="drawer-label">Experience</span><span class="drawer-value">${data.exp}</span></div>
                <div class="drawer-item"><span class="drawer-label">Location</span><span class="drawer-value">${data.location}</span></div>
                <div class="drawer-item"><span class="drawer-label">Email</span><span class="drawer-value">${data.email}</span></div>
            `;
        }
    }

    if (prevBtn && cards.length) {
        prevBtn.addEventListener('click', () => setActiveMember(currentIdx - 1));
    }
    if (nextBtn && cards.length) {
        nextBtn.addEventListener('click', () => setActiveMember(currentIdx + 1));
    }

    cards.forEach((card, i) => {
        card.addEventListener('click', () => setActiveMember(i));
    });

    setActiveMember(0);

    /* ---------------------------------------------------------
       Scroll-triggered Fade-in Animations
    --------------------------------------------------------- */
    const fadeElements = document.querySelectorAll(
        '.section-header, .about-grid, .news-grid, .bottom-cta, .due-date-banner, .team-header-split, .carousel-wrap, .team-cta'
    );

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        fadeElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            observer.observe(el);
        });
    }
});
