// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = target.offsetTop - navHeight;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Active navigation link on scroll
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar background change on scroll
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
});

// Animated counters
const counters = document.querySelectorAll('.stat-number');
let counterAnimated = false;

const animateCounters = () => {
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString() + '+';
            }
        };

        updateCounter();
    });
};

// Intersection Observer for counter animation
const impactSection = document.querySelector('.impact');
const observerOptions = {
    threshold: 0.5
};

const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !counterAnimated) {
            animateCounters();
            counterAnimated = true;
        }
    });
}, observerOptions);

if (impactSection) {
    impactObserver.observe(impactSection);
}

// Gallery Lightbox
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('.lightbox-close');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').src;
        lightboxImg.src = imgSrc;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

lightboxClose.addEventListener('click', () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = 'auto';
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        lightbox.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Contact form submission
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for your message! We will get back to you soon.');
        contactForm.reset();
    });
}

// Mobile menu functionality (basic)
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinksContainer = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        alert('Mobile menu functionality - you can expand this feature!');
    });
}

// Add fade-in animation on scroll for sections
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.about-card, .program-card, .story-card, .volunteer-option');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Set initial state for fade-in elements
document.querySelectorAll('.about-card, .program-card, .story-card, .volunteer-option').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// Carousel functionality
const carouselTrack = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel-slide');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const dotsContainer = document.querySelector('.carousel-dots');

let currentSlide = 0;
const totalSlides = slides.length;
let autoSlideInterval;

// Create dots
for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement('div');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
}

const dots = document.querySelectorAll('.carousel-dot');

function updateCarousel() {
    carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    updateCarousel();
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    updateCarousel();
}

function goToSlide(index) {
    currentSlide = index;
    updateCarousel();
    resetAutoSlide();
}

function startAutoSlide() {
    autoSlideInterval = setInterval(nextSlide, 3000); // 3 seconds per slide
}

function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    startAutoSlide();
}

prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoSlide();
});

nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoSlide();
});

// Start auto-slide
startAutoSlide();

console.log('Shehjaar Homes Website Loaded Successfully!');

// Help Section Carousel functionality
const helpCarouselTrack = document.querySelector('.help-carousel-track');
const helpSlides = document.querySelectorAll('.help-carousel-slide');
const prevBtnHelp = document.querySelector('.prev-btn-help');
const nextBtnHelp = document.querySelector('.next-btn-help');
const helpDotsContainer = document.querySelector('.help-carousel-dots');

let helpCurrentSlide = 0;
const helpTotalSlides = helpSlides ? helpSlides.length : 0;
let helpAutoSlideInterval;

// Create dots for help carousel
if (helpDotsContainer && helpTotalSlides > 0) {
    for (let i = 0; i < helpTotalSlides; i++) {
        const dot = document.createElement('div');
        dot.classList.add('help-carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToHelpSlide(i));
        helpDotsContainer.appendChild(dot);
    }
}

const helpDots = document.querySelectorAll('.help-carousel-dot');

function updateHelpCarousel() {
    if (helpCarouselTrack) {
        helpCarouselTrack.style.transform = `translateX(-${helpCurrentSlide * 100}%)`;
    }
    helpDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === helpCurrentSlide);
    });
}

function nextHelpSlide() {
    if (helpTotalSlides > 0) {
        helpCurrentSlide = (helpCurrentSlide + 1) % helpTotalSlides;
        updateHelpCarousel();
    }
}

function prevHelpSlide() {
    if (helpTotalSlides > 0) {
        helpCurrentSlide = (helpCurrentSlide - 1 + helpTotalSlides) % helpTotalSlides;
        updateHelpCarousel();
    }
}

function goToHelpSlide(index) {
    helpCurrentSlide = index;
    updateHelpCarousel();
    resetHelpAutoSlide();
}

function startHelpAutoSlide() {
    helpAutoSlideInterval = setInterval(nextHelpSlide, 3000); // 3 seconds per slide
}

function resetHelpAutoSlide() {
    clearInterval(helpAutoSlideInterval);
    startHelpAutoSlide();
}

if (prevBtnHelp) {
    prevBtnHelp.addEventListener('click', () => {
        prevHelpSlide();
        resetHelpAutoSlide();
    });
}

if (nextBtnHelp) {
    nextBtnHelp.addEventListener('click', () => {
        nextHelpSlide();
        resetHelpAutoSlide();
    });
}

// Start auto-slide for help carousel if it exists
if (helpTotalSlides > 0) {
    startHelpAutoSlide();
}
