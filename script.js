document.addEventListener('DOMContentLoaded', () => {
    
    // View Transitions Helper
    function viewTransitionHelper(callback) {
        if (!document.startViewTransition) {
            callback();
            return;
        }
        document.startViewTransition(() => {
            callback();
        });
    }

    // FAQ / Circular Accordion
    document.querySelectorAll('.faq-question').forEach(item => {
        item.addEventListener('click', () => {
            const parent = item.parentElement;
            const wasActive = parent.classList.contains('active');
            
            viewTransitionHelper(() => {
                // Close all
                document.querySelectorAll('.faq-item').forEach(faq => {
                    faq.classList.remove('active');
                    faq.querySelector('span:last-child').textContent = '+';
                });

                // Toggle clicked
                if (!wasActive) {
                    parent.classList.add('active');
                    item.querySelector('span:last-child').textContent = '-';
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
                servicesContent.classList.toggle('hidden');
                if (servicesContent.classList.contains('hidden')) {
                    pullBtn.textContent = 'Request Access to Services List (Pull Request)';
                } else {
                    pullBtn.textContent = 'Hide Services List';
                }
            });
        });
    }

    // Contact Form Prevent Default
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you. Your inquiry has been submitted successfully.");
            contactForm.reset();
        });
    }

    // Set Dates
    const currentYearSpan = document.getElementById('current-year');
    if(currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }
    const lastUpdateSpan = document.getElementById('last-update');
    if(lastUpdateSpan) {
        lastUpdateSpan.textContent = new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
    }
});
