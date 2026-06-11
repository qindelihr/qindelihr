/**
 * QIN DELI HR - Corporate Website JavaScript
 * Premium Environmental Technology Company
 * Interactive Features & Animations
 */

(function() {
    'use strict';

    // =====================================================
    // PRELOADER
    // =====================================================
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', function() {
        if (preloader) {
            setTimeout(function() {
                preloader.classList.add('hidden');
                document.body.classList.remove('loading');
                initAnimations();
            }, 800);
        } else {
            initAnimations();
        }
    });

    // =====================================================
    // HEADER SCROLL EFFECT
    // =====================================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    function handleHeaderScroll() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    }

    window.addEventListener('scroll', throttle(handleHeaderScroll, 100));

    // =====================================================
    // MOBILE MENU
    // =====================================================
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
    }

    navLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            if (navMenu && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    });

    // =====================================================
    // SMOOTH SCROLL
    // =====================================================
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = header ? header.offsetHeight : 0;
                    const targetPosition = target.offsetTop - headerHeight;
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // =====================================================
    // SCROLL ANIMATIONS
    // =====================================================
    function initAnimations() {
        const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
        
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        reveals.forEach(function(reveal) {
            observer.observe(reveal);
        });
    }

    // =====================================================
    // COUNTER ANIMATION
    // =====================================================
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(function(counter) {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;

            const updateCounter = function() {
                current += increment;
                if (current < target) {
                    counter.textContent = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.textContent = target;
                }
            };

            updateCounter();
        });
    }

    // =====================================================
    // PARALLAX EFFECT
    // =====================================================
    function handleParallax() {
        const parallaxElements = document.querySelectorAll('.parallax');
        
        parallaxElements.forEach(function(el) {
            const speed = el.dataset.speed || 0.5;
            const yPos = -(window.pageYOffset * speed);
            el.style.transform = 'translateY(' + yPos + 'px)';
        });
    }

    window.addEventListener('scroll', throttle(handleParallax, 16));

    // =====================================================
    // TABS FUNCTIONALITY
    // =====================================================
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            
            tabButtons.forEach(function(btn) {
                btn.classList.remove('active');
            });
            
            tabContents.forEach(function(content) {
                content.classList.remove('active');
            });
            
            this.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // =====================================================
    // ACCORDION
    // =====================================================
    const accordions = document.querySelectorAll('.accordion');
    
    accordions.forEach(function(accordion) {
        const items = accordion.querySelectorAll('.accordion-item');
        
        items.forEach(function(item) {
            const header = item.querySelector('.accordion-header');
            const content = item.querySelector('.accordion-content');
            
            header.addEventListener('click', function() {
                const isOpen = item.classList.contains('active');
                
                // Close all items
                items.forEach(function(i) {
                    i.classList.remove('active');
                    i.querySelector('.accordion-content').style.maxHeight = null;
                });
                
                // Open clicked item if it was closed
                if (!isOpen) {
                    item.classList.add('active');
                    content.style.maxHeight = content.scrollHeight + 'px';
                }
            });
        });
    });

    // =====================================================
    // FORM HANDLING
    // =====================================================
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Validate form
            if (validateForm(data)) {
                // Simulate form submission
                const submitBtn = this.querySelector('button[type="submit"]');
                const originalText = submitBtn.textContent;
                submitBtn.textContent = 'Sending...';
                submitBtn.disabled = true;
                
                setTimeout(function() {
                    submitBtn.textContent = 'Message Sent!';
                    submitBtn.classList.add('success');
                    contactForm.reset();
                    
                    setTimeout(function() {
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;
                        submitBtn.classList.remove('success');
                    }, 3000);
                }, 1500);
            }
        });
    }

    function validateForm(data) {
        let isValid = true;
        
        // Simple validation
        if (!data.name || data.name.trim() === '') {
            showError('name', 'Please enter your name');
            isValid = false;
        }
        
        if (!data.email || !isValidEmail(data.email)) {
            showError('email', 'Please enter a valid email');
            isValid = false;
        }
        
        if (!data.message || data.message.trim() === '') {
            showError('message', 'Please enter your message');
            isValid = false;
        }
        
        return isValid;
    }

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function showError(field, message) {
        const input = document.querySelector('[name="' + field + '"]');
        if (input) {
            input.classList.add('error');
            input.parentElement.classList.add('has-error');
        }
    }

    // =====================================================
    // LAZY LOADING IMAGES
    // =====================================================
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(function(img) {
        imageObserver.observe(img);
    });

    // =====================================================
    // BACK TO TOP
    // =====================================================
    const backToTopBtn = document.querySelector('.back-to-top');
    
    if (backToTopBtn) {
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 500) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // =====================================================
    // NEWSLETTER FORM
    // =====================================================
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button');
            
            if (isValidEmail(emailInput.value)) {
                submitBtn.textContent = 'Subscribed!';
                submitBtn.classList.add('success');
                emailInput.value = '';
                
                setTimeout(function() {
                    submitBtn.textContent = 'Subscribe';
                    submitBtn.classList.remove('success');
                }, 3000);
            }
        });
    }

    // =====================================================
    // VIDEO PLAYER
    // =====================================================
    const videoContainers = document.querySelectorAll('.video-container');
    
    videoContainers.forEach(function(container) {
        const playBtn = container.querySelector('.play-btn');
        const video = container.querySelector('video');
        
        if (playBtn && video) {
            playBtn.addEventListener('click', function() {
                if (video.paused) {
                    video.play();
                    playBtn.style.opacity = '0';
                } else {
                    video.pause();
                    playBtn.style.opacity = '1';
                }
            });

            video.addEventListener('pause', function() {
                playBtn.style.opacity = '1';
            });
        }
    });

    // =====================================================
    // ACTIVE NAVIGATION
    // =====================================================
    function setActiveNav() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(function(section) {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', throttle(setActiveNav, 100));

    // =====================================================
    // UTILITY FUNCTIONS
    // =====================================================
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    function debounce(func, wait) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(function() {
                func.apply(context, args);
            }, wait);
        };
    }

    // =====================================================
    // MAGNETIC BUTTON EFFECT
    // =====================================================
    const magneticButtons = document.querySelectorAll('.btn-magnetic');
    
    magneticButtons.forEach(function(btn) {
        btn.addEventListener('mousemove', function(e) {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = 'translate(' + x * 0.2 + 'px, ' + y * 0.2 + 'px)';
        });

        btn.addEventListener('mouseleave', function() {
            btn.style.transform = 'translate(0, 0)';
        });
    });

    // =====================================================
    // MOUSE FOLLOWER
    // =====================================================
    const cursor = document.querySelector('.cursor');
    
    if (cursor) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // =====================================================
    // INIT
    // =====================================================
    document.addEventListener('DOMContentLoaded', function() {
        // Add loaded class to body
        document.body.classList.add('loaded');
        
        // Initialize counter animation when visible
        const statsSection = document.querySelector('.hero-stats');
        if (statsSection) {
            const observer = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            });
            observer.observe(statsSection);
        }
    });

})();
