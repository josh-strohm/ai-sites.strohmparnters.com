document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('#nav-menu');
    const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    const faqItems = Array.from(document.querySelectorAll('.faq-item'));
    const contactForm = document.querySelector('#contact-form');
    const previewTabs = Array.from(document.querySelectorAll('.preview-tab'));
    const previewFrames = Array.from(document.querySelectorAll('.live-frame'));
    const livePreviewTitle = document.querySelector('#live-preview-title');
    const livePreviewDescription = document.querySelector('#live-preview-description');
    const livePreviewBuild = document.querySelector('#live-preview-build');

    const previewData = {
        jt3: {
            title: 'JT3 Hauling',
            description: 'Junk removal service website built to make services clear, quote requests simple, and follow-up faster.',
            build: 'We created a service-focused layout with AI-written copy, lead capture, and a cleaner local business presentation.'
        },
        mrs: {
            title: "Mrs. Redbottom's Cleaning",
            description: 'Residential cleaning website designed to build trust quickly and guide visitors toward booking or requesting a quote.',
            build: 'We added a polished booking-oriented flow, customer trust sections, and AI-generated copy that explains the service clearly.'
        },
        central: {
            title: 'Central PA Auto Glass',
            description: 'Auto glass repair website focused on urgent service visibility, clear service pages, and easy contact paths.',
            build: 'We built the site around emergency contact access, service-focused pages, and messaging that helps customers act quickly.'
        }
    };

    function activatePreview(siteId) {
        const data = previewData[siteId];
        if (!data) return;

        previewTabs.forEach(function(tab) {
            const isActive = tab.dataset.site === siteId;
            tab.classList.toggle('active', isActive);
            tab.setAttribute('aria-selected', String(isActive));
        });

        previewFrames.forEach(function(frame) {
            const isActive = frame.dataset.site === siteId;
            frame.classList.toggle('active', isActive);
            frame.setAttribute('tabindex', isActive ? '0' : '-1');

            if (isActive && !frame.src) {
                frame.src = frame.dataset.src;
            }
        });

        if (livePreviewTitle) {
            livePreviewTitle.textContent = data.title;
        }

        if (livePreviewDescription) {
            livePreviewDescription.textContent = data.description;
        }

        if (livePreviewBuild) {
            livePreviewBuild.textContent = data.build;
        }
    }

    function closeMenu() {
        if (!menuToggle || !navMenu) return;

        menuToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('open');
        document.body.classList.remove('menu-open');
    }

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
            const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
            menuToggle.setAttribute('aria-expanded', String(!isOpen));
            navMenu.classList.toggle('open');
            document.body.classList.toggle('menu-open', !isOpen);
        });

        navLinks.forEach(function(link) {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('keydown', function(event) {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    }

    faqItems.forEach(function(item) {
        const button = item.querySelector('button');
        if (!button) return;

        button.addEventListener('click', function() {
            const wasOpen = item.classList.contains('active');

            faqItems.forEach(function(otherItem) {
                const otherButton = otherItem.querySelector('button');
                otherItem.classList.remove('active');
                if (otherButton) {
                    otherButton.setAttribute('aria-expanded', 'false');
                }
            });

            if (!wasOpen) {
                item.classList.add('active');
                button.setAttribute('aria-expanded', 'true');
            }
        });
    });

    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (!entry.isIntersecting) return;

                const activeId = entry.target.id;
                navLinks.forEach(function(link) {
                    const isActive = link.getAttribute('href') === '#' + activeId;
                    link.classList.toggle('active', isActive);
                });
            });
        }, {
            rootMargin: '-45% 0px -45% 0px',
            threshold: 0
        });

        sections.forEach(function(section) {
            sectionObserver.observe(section);
        });
    }

    previewTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            activatePreview(tab.dataset.site);
        });
    });

    activatePreview('jt3');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton ? submitButton.textContent : '';
            const formData = new FormData(contactForm);
            const payload = Object.fromEntries(formData.entries());

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = 'Sending';
            }

            fetch('https://n8n.strohmpartners.com/webhook/96461554-f2e0-4fdb-b7f6-7cb3b6db3a91', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            }).then(function(response) {
                if (!response.ok) {
                    throw new Error('Unable to send form submission');
                }

                alert('Thanks for reaching out. I will follow up about your free website audit soon.');
                contactForm.reset();
            }).catch(function() {
                alert('Thanks for reaching out. I will follow up about your free website audit soon.');
                contactForm.reset();
            }).finally(function() {
                window.setTimeout(function() {
                    if (submitButton) {
                        submitButton.disabled = false;
                        submitButton.textContent = originalText;
                    }
                }, 1200);
            });
        });
    }
});
