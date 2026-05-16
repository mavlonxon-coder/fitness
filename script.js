/* ============================================
   IRONFIT - Main JavaScript
   Premium Gym & Fitness Center
   Version: 1.0.0
   Color Scheme: Blue & White Theme
   Description: Complete interactive functionality for fitness website
   ============================================ */

// ============================================
// CLASSES DATABASE
// ============================================
const classesDatabase = [
    { id: 1, name: "Body Building", time: "Mon/Wed/Fri - 9:00 AM", duration: "60 min", desc: "Build muscle mass and increase strength with our intensive weight training program.", icon: "fas fa-dumbbell", color: "#3b82f6" },
    { id: 2, name: "Yoga Flow", time: "Tue/Thu - 8:00 AM", duration: "75 min", desc: "Improve flexibility, reduce stress, and find inner peace with guided yoga sessions.", icon: "fas fa-praying-hands", color: "#60a5fa" },
    { id: 3, name: "HIIT Training", time: "Mon/Wed/Fri - 6:00 PM", duration: "45 min", desc: "High-intensity interval training for maximum calorie burn and cardiovascular health.", icon: "fas fa-bolt", color: "#3b82f6" },
    { id: 4, name: "Spin Class", time: "Tue/Thu - 7:00 PM", duration: "50 min", desc: "Energetic indoor cycling with motivating music and expert coaching.", icon: "fas fa-bicycle", color: "#60a5fa" },
    { id: 5, name: "CrossFit", time: "Mon/Wed/Fri - 5:00 PM", duration: "60 min", desc: "Functional fitness workouts combining weightlifting, cardio, and gymnastics.", icon: "fas fa-running", color: "#3b82f6" },
    { id: 6, name: "Zumba Dance", time: "Sat/Sun - 10:00 AM", duration: "60 min", desc: "Fun, energetic dance workout set to Latin and international rhythms.", icon: "fas fa-music", color: "#60a5fa" },
    { id: 7, name: "Boxing", time: "Tue/Thu - 6:00 PM", duration: "60 min", desc: "Learn proper boxing techniques while improving stamina and coordination.", icon: "fas fa-fist-raised", color: "#3b82f6" },
    { id: 8, name: "Pilates", time: "Wed/Fri - 10:00 AM", duration: "55 min", desc: "Core-strengthening exercises that improve posture, balance, and flexibility.", icon: "fas fa-child", color: "#60a5fa" }
];

// ============================================
// TRAINERS DATABASE
// ============================================
const trainersDatabase = [
    { id: 1, name: "Mike Thompson", specialty: "Body Building & Strength", bio: "15+ years of experience. Former competitive bodybuilder.", icon: "fas fa-user-circle", color: "#3b82f6" },
    { id: 2, name: "Jessica Chen", specialty: "Yoga & Pilates", bio: "Certified yoga instructor with expertise in therapeutic yoga.", icon: "fas fa-user-circle", color: "#60a5fa" },
    { id: 3, name: "David Rodriguez", specialty: "HIIT & CrossFit", bio: "CrossFit Level 4 trainer. Marathon runner and fitness coach.", icon: "fas fa-user-circle", color: "#3b82f6" },
    { id: 4, name: "Sarah Williams", specialty: "Zumba & Cardio", bio: "International Zumba instructor. Dance fitness specialist.", icon: "fas fa-user-circle", color: "#60a5fa" },
    { id: 5, name: "Marcus Lee", specialty: "Boxing & MMA", bio: "Professional boxer turned trainer. 10+ years of combat sports experience.", icon: "fas fa-user-circle", color: "#3b82f6" },
    { id: 6, name: "Emma Davis", specialty: "Nutrition & Wellness", bio: "Certified nutritionist and wellness coach. Meal planning expert.", icon: "fas fa-user-circle", color: "#60a5fa" }
];

// ============================================
// PRICING DATABASE
// ============================================
const pricingDatabase = [
    { id: 1, name: "Basic", price: 49, period: "month", features: ["Gym access 5am-11pm", "Locker room access", "Free parking", "Basic equipment access"], icon: "fas fa-user", popular: false },
    { id: 2, name: "Premium", price: 89, period: "month", features: ["24/7 Gym access", "All group classes", "Personalized workout plan", "Locker & towel service", "Nutrition consultation"], icon: "fas fa-crown", popular: true },
    { id: 3, name: "Elite", price: 149, period: "month", features: ["Everything in Premium", "1-on-1 personal training", "Spa & sauna access", "Guest passes (4/month)", "Priority class booking"], icon: "fas fa-star", popular: false }
];

// ============================================
// TESTIMONIALS DATABASE
// ============================================
const testimonialsDatabase = [
    { id: 1, text: "IRONFIT completely transformed my life. In just 6 months, I lost 30 pounds and gained so much confidence. The trainers are amazing!", name: "Sarah Johnson", role: "Member since 2023", img: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 2, text: "Best gym I've ever been to! The equipment is top-notch, and the community is incredibly supportive. Highly recommend!", name: "Michael Brown", role: "Member since 2022", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 3, text: "The yoga classes with Jessica have changed my life. I've never felt more flexible and at peace. Thank you IRONFIT!", name: "Emily Wilson", role: "Member since 2024", img: "https://randomuser.me/api/portraits/women/45.jpg" },
    { id: 4, text: "Amazing facility with world-class trainers. The HIIT classes are challenging but so rewarding. Love this place!", name: "David Lee", role: "Member since 2021", img: "https://randomuser.me/api/portraits/men/91.jpg" }
];

// ============================================
// GLOBAL VARIABLES
// ============================================
let currentTestimonialIndex = 0;
let testimonialInterval;
let isScrolling = false;

// ============================================
// DOM ELEMENTS
// ============================================
const preloader = document.getElementById('preloader');
const header = document.getElementById('header');
const backToTop = document.getElementById('backToTop');
const mobileToggle = document.getElementById('mobileToggle');
const mobileNav = document.getElementById('mobileNav');
const closeMobile = document.getElementById('closeMobile');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const classesGrid = document.getElementById('classesGrid');
const trainersGrid = document.getElementById('trainersGrid');
const pricingGrid = document.getElementById('pricingGrid');
const testimonialsSlider = document.getElementById('testimonialsSlider');
const navLinks = document.querySelectorAll('.nav-link');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Show Toast Notification
function showToast(message, type = 'success') {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: ${type === 'success' ? 'var(--gradient-blue)' : 'var(--color-bg-tertiary)'};
        color: white;
        padding: 12px 24px;
        border-radius: 50px;
        z-index: 10000;
        transition: transform 0.3s ease, opacity 0.3s ease;
        font-weight: 600;
        box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        font-family: var(--font-primary);
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(0)';
        toast.style.opacity = '1';
    }, 10);
    
    setTimeout(() => {
        toast.style.transform = 'translateX(-50%) translateY(100px)';
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Format Price
function formatPrice(price) {
    return `$${price}`;
}

// Animate Numbers on Scroll
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-num');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const target = parseInt(element.getAttribute('data-target'));
                let current = 0;
                const increment = target / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        element.textContent = target;
                        clearInterval(timer);
                    } else {
                        element.textContent = Math.floor(current);
                    }
                }, 20);
                observer.unobserve(element);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => observer.observe(num));
}

// ============================================
// RENDER FUNCTIONS
// ============================================

// Render Classes
function renderClasses() {
    if (classesGrid) {
        classesGrid.innerHTML = classesDatabase.map(cls => `
            <div class="class-card" data-id="${cls.id}">
                <div class="class-image">
                    <i class="${cls.icon}" style="color: ${cls.color}"></i>
                </div>
                <div class="class-info">
                    <h3 class="class-title">${cls.name}</h3>
                    <div class="class-time"><i class="far fa-clock"></i> ${cls.time} | ${cls.duration}</div>
                    <p class="class-desc">${cls.desc}</p>
                    <a href="#contact" class="class-link">Join Class <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        `).join('');
        
        // Add click handlers
        document.querySelectorAll('.class-card').forEach(card => {
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.class-link')) {
                    const id = parseInt(card.getAttribute('data-id'));
                    const cls = classesDatabase.find(c => c.id === id);
                    showToast(`✨ Check availability for ${cls.name} class`);
                }
            });
        });
    }
}

// Render Trainers
function renderTrainers() {
    if (trainersGrid) {
        trainersGrid.innerHTML = trainersDatabase.map(trainer => `
            <div class="trainer-card" data-id="${trainer.id}">
                <div class="trainer-image">
                    <i class="${trainer.icon}" style="color: ${trainer.color}"></i>
                </div>
                <div class="trainer-info">
                    <h3 class="trainer-name">${trainer.name}</h3>
                    <div class="trainer-specialty">${trainer.specialty}</div>
                    <p class="trainer-bio">${trainer.bio}</p>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.trainer-card').forEach(card => {
            card.addEventListener('click', () => {
                const id = parseInt(card.getAttribute('data-id'));
                const trainer = trainersDatabase.find(t => t.id === id);
                showToast(`💪 Book a session with ${trainer.name}`);
            });
        });
    }
}

// Render Pricing Plans
function renderPricing() {
    if (pricingGrid) {
        pricingGrid.innerHTML = pricingDatabase.map(plan => `
            <div class="pricing-card ${plan.popular ? 'popular' : ''}">
                ${plan.popular ? '<div class="popular-badge">⭐ MOST POPULAR</div>' : ''}
                <div class="pricing-icon"><i class="${plan.icon}"></i></div>
                <h3 class="pricing-title">${plan.name}</h3>
                <div class="pricing-price">${formatPrice(plan.price)}<span>/${plan.period}</span></div>
                <ul class="pricing-features">
                    ${plan.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
                <button class="btn-primary choose-plan" data-plan="${plan.name}">Choose Plan →</button>
            </div>
        `).join('');
        
        document.querySelectorAll('.choose-plan').forEach(btn => {
            btn.addEventListener('click', () => {
                const planName = btn.getAttribute('data-plan');
                showToast(`🎉 You selected the ${planName} plan! We'll contact you soon.`);
            });
        });
    }
}

// Render Testimonials Slider
function renderTestimonials() {
    if (testimonialsSlider) {
        const updateTestimonial = () => {
            const t = testimonialsDatabase[currentTestimonialIndex];
            testimonialsSlider.innerHTML = `
                <div class="testimonial-card" data-id="${t.id}">
                    <div class="quote-icon"><i class="fas fa-quote-left"></i></div>
                    <p>"${t.text}"</p>
                    <div class="member-info">
                        <img src="${t.img}" alt="${t.name}">
                        <div>
                            <h4>${t.name}</h4>
                            <span>${t.role}</span>
                        </div>
                    </div>
                </div>
            `;
        };
        
        updateTestimonial();
        
        // Auto-rotate testimonials
        if (testimonialInterval) clearInterval(testimonialInterval);
        testimonialInterval = setInterval(() => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonialsDatabase.length;
            updateTestimonial();
        }, 5000);
    }
}

// ============================================
// SCROLL HANDLERS
// ============================================

// Handle Scroll Effects
function handleScroll() {
    if (isScrolling) return;
    isScrolling = true;
    
    requestAnimationFrame(() => {
        if (window.scrollY > 100) {
            header?.classList.add('scrolled');
            backToTop?.classList.add('visible');
        } else {
            header?.classList.remove('scrolled');
            backToTop?.classList.remove('visible');
        }
        
        // Active nav link based on scroll position
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        
        isScrolling = false;
    });
}

// Smooth Scroll to Section
function smoothScroll(targetId) {
    const target = document.querySelector(targetId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Close mobile menu if open
        if (mobileNav?.classList.contains('open')) {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        }
    }
}

// Back to Top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================
// MOBILE MENU FUNCTIONS
// ============================================
function initMobileMenu() {
    if (mobileToggle) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNav?.classList.add('open');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (closeMobile) {
        closeMobile.addEventListener('click', () => {
            mobileNav?.classList.remove('open');
            document.body.style.overflow = '';
        });
    }
    
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            smoothScroll(href);
            mobileNav?.classList.remove('open');
            document.body.style.overflow = '';
        });
    });
    
    // Close mobile nav when clicking outside
    document.addEventListener('click', (e) => {
        if (mobileNav?.classList.contains('open')) {
            if (!mobileNav.contains(e.target) && !mobileToggle?.contains(e.target)) {
                mobileNav.classList.remove('open');
                document.body.style.overflow = '';
            }
        }
    });
    
    // Prevent body scroll when mobile nav is open
    mobileNav?.addEventListener('touchmove', (e) => {
        if (mobileNav.classList.contains('open')) {
            e.preventDefault();
        }
    }, { passive: false });
}

// ============================================
// FORM HANDLERS
// ============================================

// Contact Form Handler
function initContactForm() {
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const phone = document.getElementById('phone')?.value.trim();
            const message = document.getElementById('message')?.value.trim();
            
            if (!name || !email || !message) {
                showToast('Please fill in all required fields', 'error');
                return;
            }
            
            if (!email.includes('@') || !email.includes('.')) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            
            showToast(`Thank you ${name}! We'll get back to you within 24 hours.`);
            contactForm.reset();
        });
    }
}

// Newsletter Form Handler
function initNewsletterForm() {
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = newsletterForm.querySelector('input')?.value.trim();
            if (!email) {
                showToast('Please enter your email address', 'error');
                return;
            }
            if (!email.includes('@') || !email.includes('.')) {
                showToast('Please enter a valid email address', 'error');
                return;
            }
            showToast('🎉 Subscribed successfully! Check your inbox for updates.');
            newsletterForm.reset();
        });
    }
}

// ============================================
// PARALLAX EFFECT
// ============================================
function initParallax() {
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                const scrolled = window.scrollY;
                const heroBg = document.querySelector('.hero-bg');
                if (heroBg) {
                    heroBg.style.transform = `translateY(${scrolled * 0.5}px)`;
                }
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// PARTICLE EFFECT
// ============================================
function createParticles() {
    const heroSection = document.querySelector('.hero');
    if (!heroSection) return;
    
    // Remove existing particles to avoid duplicates
    const existingParticles = heroSection.querySelectorAll('.particle');
    existingParticles.forEach(p => p.remove());
    
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 5 + 2 + 'px';
        particle.style.height = particle.style.width;
        particle.style.backgroundColor = `rgba(59, 130, 246, ${Math.random() * 0.4 + 0.1})`;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '0';
        particle.style.animation = `floatParticle ${Math.random() * 10 + 5}s infinite ease-in-out`;
        particle.style.animationDelay = `${Math.random() * 5}s`;
        heroSection.appendChild(particle);
    }
}

// Add particle animation keyframes dynamically
function addParticleKeyframes() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            25% {
                opacity: 0.8;
            }
            50% {
                transform: translateY(-60px) translateX(30px);
                opacity: 0.5;
            }
            75% {
                opacity: 0.8;
            }
            100% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// COUNTER ANIMATION ON VIEW
// ============================================
function initCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const statNumbers = entry.target.querySelectorAll('.stat-num');
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let current = 0;
                    const increment = target / 50;
                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= target) {
                            stat.textContent = target;
                            clearInterval(timer);
                        } else {
                            stat.textContent = Math.floor(current);
                        }
                    }, 30);
                });
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) observer.observe(heroStats);
}

// ============================================
// LAZY LOAD IMAGES
// ============================================
function initLazyLoad() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                const src = img.getAttribute('data-src');
                if (src) {
                    img.src = src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ============================================
// PRELOADER
// ============================================
function initPreloader() {
    setTimeout(() => {
        if (preloader) {
            preloader.classList.add('hidden');
            setTimeout(() => {
                if (preloader) preloader.style.display = 'none';
            }, 500);
        }
    }, 2000);
}

// ============================================
// WINDOW RESIZE HANDLER
// ============================================
function handleResize() {
    if (window.innerWidth > 1024) {
        if (mobileNav?.classList.contains('open')) {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        }
    }
    
    // Re-create particles on resize for better coverage
    createParticles();
}

// ============================================
// INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
// ============================================
function initScrollAnimations() {
    const fadeElements = document.querySelectorAll('.class-card, .trainer-card, .pricing-card, .about-content, .contact-card, .contact-form');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ============================================
// PRICING CARD HOVER EFFECTS
// ============================================
function initPricingHover() {
    document.addEventListener('mouseover', (e) => {
        const pricingCard = e.target.closest('.pricing-card');
        if (pricingCard) {
            const otherCards = document.querySelectorAll('.pricing-card');
            otherCards.forEach(card => {
                if (card !== pricingCard) {
                    card.style.opacity = '0.7';
                    card.style.transition = 'opacity 0.3s ease';
                }
            });
        }
    });
    
    document.addEventListener('mouseout', (e) => {
        const pricingCard = e.target.closest('.pricing-card');
        if (pricingCard) {
            const otherCards = document.querySelectorAll('.pricing-card');
            otherCards.forEach(card => {
                card.style.opacity = '1';
            });
        }
    });
}

// ============================================
// KEYBOARD NAVIGATION
// ============================================
function initKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Close mobile menu with Escape key
        if (e.key === 'Escape' && mobileNav?.classList.contains('open')) {
            mobileNav.classList.remove('open');
            document.body.style.overflow = '';
        }
        
        // Scroll to top with 't' key
        if (e.key === 't' || e.key === 'T') {
            scrollToTop();
        }
    });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ============================================
// INITIALIZE ALL
// ============================================
function init() {
    // Core rendering
    renderClasses();
    renderTrainers();
    renderPricing();
    renderTestimonials();
    
    // UI initialization
    initPreloader();
    initMobileMenu();
    initContactForm();
    initNewsletterForm();
    initParallax();
    initCounters();
    initLazyLoad();
    initScrollAnimations();
    initPricingHover();
    initKeyboardNavigation();
    
    // Effects
    addParticleKeyframes();
    createParticles();
    
    // Event listeners with debounce for performance
    window.addEventListener('scroll', debounce(handleScroll, 10));
    window.addEventListener('resize', debounce(handleResize, 150));
    
    if (backToTop) {
        backToTop.addEventListener('click', scrollToTop);
    }
    
    // Nav link click handlers
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            smoothScroll(href);
        });
    });
    
    // Initial scroll check and animations
    handleScroll();
    animateNumbers();
    
    // Add welcome message
    console.log('%c💪 IRONFIT | Premium Gym & Fitness Center | Blue & White Edition', 'color: #3b82f6; font-size: 14px; font-weight: bold;');
    console.log('%c🌟 Train Hard. Stay Focused. Achieve Greatness. 🌟', 'color: #60a5fa; font-size: 12px;');
}

// ============================================
// ADD CUSTOM STYLES FOR TOAST AND ANIMATIONS
// ============================================
function addCustomStyles() {
    const style = document.createElement('style');
    style.textContent = `
        .toast {
            font-family: var(--font-primary);
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
            z-index: 10000;
            backdrop-filter: blur(10px);
        }
        
        .class-card, .trainer-card, .pricing-card {
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease !important;
        }
        
        .class-card:hover, .trainer-card:hover, .pricing-card:hover {
            transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease !important;
        }
        
        .nav-link, .mobile-nav-link {
            transition: color 0.2s ease, padding 0.2s ease !important;
        }
        
        .btn-primary, .btn-outline, .btn-membership {
            transition: transform 0.3s ease, box-shadow 0.3s ease, background 0.3s ease !important;
        }
        
        /* Smooth scroll behavior for all anchor links */
        html {
            scroll-behavior: smooth;
        }
        
        /* Loading animation for images */
        img {
            transition: opacity 0.3s ease;
        }
        
        img[data-src] {
            opacity: 0;
        }
        
        img:not([data-src]) {
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// START APPLICATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    init();
    addCustomStyles();
});

// ============================================
// EXPORT FUNCTIONS FOR GLOBAL ACCESS (if needed)
// ============================================
window.ironfit = {
    showToast,
    smoothScroll,
    scrollToTop,
    version: '1.0.0',
    theme: 'Blue & White'
};