// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });
}

// Smooth Scrolling - Fixed
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: Math.max(0, offsetPosition),
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// Header Scroll Effect
const header = document.querySelector('.header');
if (header) {
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 30px rgba(139, 69, 19, 0.2)';
            header.style.background = 'rgba(255, 248, 240, 0.98)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(139, 69, 19, 0.1)';
            header.style.background = 'rgba(255, 248, 240, 0.95)';
        }
    });
}

// Menu Filter Functionality
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
const menuCategories = document.querySelectorAll('.menu-category');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.getAttribute('data-filter');
            
            // Filter menu items
            menuItems.forEach(item => {
                const itemCategory = item.getAttribute('data-item');
                
                if (filterValue === 'all') {
                    item.classList.remove('hidden');
                    const category = item.closest('.menu-category');
                    if (category) category.classList.remove('hidden');
                } else {
                    if (itemCategory === filterValue || 
                        (filterValue === 'herbal-tea' && itemCategory === 'herbal-tea')) {
                        item.classList.remove('hidden');
                        const category = item.closest('.menu-category');
                        if (category) category.classList.remove('hidden');
                    } else {
                        item.classList.add('hidden');
                        const category = item.closest('.menu-category');
                        if (category) {
                            const visibleItems = category.querySelectorAll('.menu-item:not(.hidden)');
                            if (visibleItems.length === 0) {
                                category.classList.add('hidden');
                            }
                        }
                    }
                }
            });
            
            // Show all categories if 'all' is selected
            if (filterValue === 'all') {
                menuCategories.forEach(category => {
                    category.classList.remove('hidden');
                });
            }
        });
    });
}

// Scroll Animations - Improved
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing once visible for performance
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe menu items and categories with delay
setTimeout(() => {
    document.querySelectorAll('.menu-item, .menu-category, .about-content').forEach(el => {
        el.classList.add('fade-in');
        observer.observe(el);
    });
}, 100);

// Menu Item Click Animation
if (menuItems.length > 0) {
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

// Fix scroll position on page load
window.addEventListener('load', () => {
    // Handle hash in URL on page load
    if (window.location.hash) {
        setTimeout(() => {
            const target = document.querySelector(window.location.hash);
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: 'smooth'
                });
            }
        }, 100);
    }
});

// Prevent scroll jump on mobile
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    lastScrollTop = scrollTop;
}, false);


// Animated Counter (1 to 50)
const counterElement = document.getElementById('counter');
if (counterElement) {
    let currentCount = 0;
    const targetCount = 50;
    const duration = 3000; // 3 seconds
    const increment = targetCount / (duration / 16); // 60fps
    let startTime = null;
    let animationFrameId = null;

    function animateCounter(timestamp) {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        
        if (elapsed < duration) {
            currentCount = Math.min(Math.floor((elapsed / duration) * targetCount), targetCount);
            counterElement.textContent = currentCount;
            animationFrameId = requestAnimationFrame(animateCounter);
        } else {
            counterElement.textContent = targetCount;
        }
    }

    // Start animation when section is visible
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && currentCount === 0) {
                startTime = null;
                currentCount = 0;
                animationFrameId = requestAnimationFrame(animateCounter);
                counterObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const varietiesSection = document.querySelector('.varieties-section');
    if (varietiesSection) {
        counterObserver.observe(varietiesSection);
    }
}

// Auto-scroll Gallery
const galleryScroll = document.querySelector('.gallery-scroll');
if (galleryScroll) {
    let scrollPosition = 0;
    const scrollSpeed = 1;
    let isScrolling = true;
    let scrollDirection = 1;

    // Pause on hover
    galleryScroll.addEventListener('mouseenter', () => {
        isScrolling = false;
    });

    galleryScroll.addEventListener('mouseleave', () => {
        isScrolling = true;
    });

    // Auto-scroll function
    function autoScroll() {
        if (isScrolling && galleryScroll) {
            scrollPosition += scrollSpeed * scrollDirection;
            const maxScroll = galleryScroll.scrollWidth - galleryScroll.clientWidth;
            
            if (scrollPosition >= maxScroll) {
                scrollDirection = -1;
            } else if (scrollPosition <= 0) {
                scrollDirection = 1;
            }
            
            galleryScroll.scrollLeft = scrollPosition;
        }
        requestAnimationFrame(autoScroll);
    }

    // Start auto-scroll
    autoScroll();

    // Smooth scroll on touch devices
    let isDown = false;
    let startX;
    let scrollLeft;

    galleryScroll.addEventListener('mousedown', (e) => {
        isDown = true;
        isScrolling = false;
        startX = e.pageX - galleryScroll.offsetLeft;
        scrollLeft = galleryScroll.scrollLeft;
    });

    galleryScroll.addEventListener('mouseleave', () => {
        isDown = false;
        isScrolling = true;
    });

    galleryScroll.addEventListener('mouseup', () => {
        isDown = false;
        setTimeout(() => {
            isScrolling = true;
        }, 2000);
    });

    galleryScroll.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - galleryScroll.offsetLeft;
        const walk = (x - startX) * 2;
        galleryScroll.scrollLeft = scrollLeft - walk;
    });
}

