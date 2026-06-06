document.addEventListener('DOMContentLoaded', () => {

    function viewTransitionHelper(callback) {
        if (!document.startViewTransition) {
            callback();
            return;
        }
        document.startViewTransition(() => {
            callback();
        });
    }

    // FAQ Accordion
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
                    if (span) span.textContent = '-';
                }
            });
        });
    });

    // Services Pull Request Logic
    const pullBtn = document.getElementById('pull-services-btn');
    const servicesContent = document.getElementById('services-content');

    if (pullBtn && servicesContent) {
        pullBtn.addEventListener('click', () => {
            viewTransitionHelper(() => {
                const isHidden = servicesContent.classList.toggle('hidden');
                pullBtn.textContent = isHidden
                    ? 'View Services (Pull Request)'
                    : 'Hide Services';
            });
        });
    }

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you. Your inquiry has been submitted successfully.');
            contactForm.reset();
        });
    }

    // Dynamic Dates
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

    // Team Carousel
    const track = document.getElementById('carousel-track');
    const cards = track ? track.querySelectorAll('.carousel-card') : [];
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const drawer = document.getElementById('carousel-drawer');

    const memberData = [
        { exp: '21+ Years', location: 'New Delhi', email: 'aman@xyzassociatesca.com' },
        { exp: '16+ Years', location: 'New Delhi', email: 'vivek@xyzassociatesca.com' },
        { exp: '11+ Years', location: 'New Delhi', email: 'popatlal@xyzassociatesca.com' },
        { exp: '6+ Years', location: 'New Delhi', email: 'aliyaz@xyzassociatesca.com' }
    ];

    let currentIdx = 0;

    function setActiveMember(index) {
        if (index < 0) index = cards.length - 1;
        if (index >= cards.length) index = 0;
        currentIdx = index;

        cards.forEach((c, i) => {
            c.classList.toggle('active', i === index);
            const offset = i - index;
            c.style.transform = offset === 0 ? 'scale(1)' : offset === -1 || offset === cards.length - 1 ? 'scale(0.88)' : 'scale(0.88)';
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

    // Scroll-triggered Fade-in Animations
    const fadeElements = document.querySelectorAll(
        '.section-header, .about-grid, .news-grid, .bottom-cta, .due-date-banner, .team-header-split, .carousel-wrap, .team-cta'
    );

    if ('IntersectionObserver' in window) {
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
    } else {
        fadeElements.forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        });
    }
});
