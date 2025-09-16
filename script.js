// Interactive functionality for TildeOpen website

document.addEventListener('DOMContentLoaded', function() {
    // FAQ Accordion functionality
    const faqItems = document.querySelectorAll('.faq-item h3');
    faqItems.forEach(item => {
        item.addEventListener('click', function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.display === 'block';
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== this) {
                    otherItem.nextElementSibling.style.display = 'none';
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isOpen) {
                content.style.display = 'none';
                this.classList.remove('active');
            } else {
                content.style.display = 'block';
                this.classList.add('active');
            }
        });
    });

    // Show/Hide older notes functionality
    const showOlderBtn = document.querySelector('.show-older');
    const olderNotes = document.querySelector('.older-notes');
    
    if (showOlderBtn && olderNotes) {
        showOlderBtn.addEventListener('click', function() {
            const isHidden = olderNotes.style.display === 'none' || olderNotes.style.display === '';
            
            if (isHidden) {
                olderNotes.style.display = 'block';
                this.textContent = 'Hide older notes';
            } else {
                olderNotes.style.display = 'none';
                this.textContent = 'Show older notes';
            }
        });
    }

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add scroll effect to navbar
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.backdropFilter = 'blur(10px)';
        } else {
            navbar.style.background = '#fff';
            navbar.style.backdropFilter = 'none';
        }
        
        lastScrollTop = scrollTop;
    });

    // Animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature, .foundation-item, .promise, .use-case, .note, .timeline-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Mobile menu toggle (if needed)
    const createMobileMenu = () => {
        const navContainer = document.querySelector('.nav-container');
        const navMenu = document.querySelector('.nav-menu');
        
        if (window.innerWidth <= 768) {
            if (!document.querySelector('.mobile-menu-toggle')) {
                const mobileToggle = document.createElement('button');
                mobileToggle.className = 'mobile-menu-toggle';
                mobileToggle.innerHTML = '☰';
                mobileToggle.style.cssText = `
                    background: none;
                    border: none;
                    font-size: 1.5rem;
                    color: #333;
                    cursor: pointer;
                    display: block;
                `;
                
                navContainer.appendChild(mobileToggle);
                
                mobileToggle.addEventListener('click', () => {
                    const isOpen = navMenu.style.display === 'flex';
                    navMenu.style.display = isOpen ? 'none' : 'flex';
                    navMenu.style.flexDirection = 'column';
                    navMenu.style.position = 'absolute';
                    navMenu.style.top = '70px';
                    navMenu.style.left = '0';
                    navMenu.style.right = '0';
                    navMenu.style.background = 'white';
                    navMenu.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
                    navMenu.style.padding = '1rem';
                });
            }
        }
    };

    // Initialize mobile menu on load and resize
    createMobileMenu();
    window.addEventListener('resize', createMobileMenu);

    // Add loading animation
    const addLoadingAnimation = () => {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    };

    addLoadingAnimation();

    // Search functionality
    const searchBars = document.querySelectorAll('.search-bar');
    const searchBtns = document.querySelectorAll('.search-btn');
    
    searchBars.forEach(searchBar => {
        searchBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
        
        // Add glass-morphism focus effect
        searchBar.addEventListener('focus', function() {
            this.parentElement.style.transform = 'translateY(-1px)';
        });
        
        searchBar.addEventListener('blur', function() {
            this.parentElement.style.transform = 'translateY(0)';
        });
    });
    
    searchBtns.forEach(searchBtn => {
        searchBtn.addEventListener('click', function() {
            const searchInput = this.previousElementSibling;
            performSearch(searchInput.value);
        });
    });
    
    function performSearch(query) {
        if (query.trim()) {
            // Add a subtle animation to show search is happening
            const searchContainers = document.querySelectorAll('.search-container');
            searchContainers.forEach(container => {
                container.style.background = 'rgba(124, 58, 237, 0.2)';
                setTimeout(() => {
                    container.style.background = 'rgba(255, 255, 255, 0.15)';
                }, 300);
            });
            
            // For demo purposes, show an alert
            alert(`Searching for: "${query}"\n\nThis is a demo search functionality.`);
        }
    }

    // Contact form handling (placeholder)
    const handleContactLinks = () => {
        const contactLinks = document.querySelectorAll('a[href="#contact"]');
        contactLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                alert('Contact form would open here. For now, please email directly at: marcis.pinnis@tilde.lv');
            });
        });
    };

    handleContactLinks();

    // Add hover effects to buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('btn-secondary')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Stats counter animation
    const animateStats = () => {
        const stats = document.querySelectorAll('.stat-number');
        
        const animateCounter = (element, target) => {
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = element.dataset.original || target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current) + '+';
                }
            }, 16);
        };

        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const text = entry.target.textContent;
                    const number = parseInt(text.replace(/\D/g, ''));
                    entry.target.dataset.original = text;
                    
                    if (number) {
                        animateCounter(entry.target, number);
                    }
                    
                    statsObserver.unobserve(entry.target);
                }
            });
        });

        stats.forEach(stat => {
            statsObserver.observe(stat);
        });
    };

    animateStats();
});

// Utility functions
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Add parallax effect to header
const addParallaxEffect = () => {
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('scroll', debounce(() => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.5;
            header.style.transform = `translateY(${rate}px)`;
        }, 10));
    }
};

addParallaxEffect();