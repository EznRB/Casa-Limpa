// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const header = document.querySelector('.header');
const carouselItems = document.querySelectorAll('.carousel-item');
const carouselDots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.carousel-btn.prev');
const nextBtn = document.querySelector('.carousel-btn.next');
const contactForm = document.querySelector('#contactForm');

// Mobile Menu Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Header scroll effect - now handled in optimized scroll handler

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Before/After Carousel functionality
let currentSlide = 0;
const slides = document.querySelectorAll('.carousel-item');
const totalSlides = slides.length > 0 ? slides.length : carouselItems.length;
const dots = document.querySelectorAll('.dot');
let autoPlayInterval;

function showSlide(index) {
    // Hide all slides
    carouselItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Remove active class from all dots
    carouselDots.forEach(dot => {
        dot.classList.remove('active');
    });
    
    // Show current slide
    if (carouselItems[index]) {
        carouselItems[index].classList.add('active');
    }
    if (carouselDots[index]) {
        carouselDots[index].classList.add('active');
    }
    
    // Handle new carousel slides
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (dots[index]) {
        dots[index].classList.add('active');
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
    showSlide(currentSlide);
}

// Auto-play carousel
function startAutoPlay() {
    autoPlayInterval = setInterval(nextSlide, 6000);
}

function stopAutoPlay() {
    clearInterval(autoPlayInterval);
}

// Initialize carousel
if (totalSlides > 0) {
    showSlide(0);
    startAutoPlay();
}

// Carousel controls
if (nextBtn) {
    nextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
}

if (prevBtn) {
    prevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
}

// Arrow navigation for new carousel
const carouselPrevBtn = document.querySelector('.carousel-prev');
const carouselNextBtn = document.querySelector('.carousel-next');

if (carouselPrevBtn) {
    carouselPrevBtn.addEventListener('click', () => {
        prevSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
}

if (carouselNextBtn) {
    carouselNextBtn.addEventListener('click', () => {
        nextSlide();
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
}

// Carousel dots
carouselDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
});

// New dot navigation
dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentSlide = index;
        showSlide(currentSlide);
        stopAutoPlay();
        setTimeout(startAutoPlay, 3000);
    });
});

// Before/After Comparison Slider
function initComparisonSliders() {
    const comparisons = document.querySelectorAll('.comparison-container');
    
    comparisons.forEach(container => {
        const slider = container.querySelector('.comparison-slider');
        const beforeImg = container.querySelector('.before-img');
        const afterImg = container.querySelector('.after-img');
        
        if (!slider || !beforeImg || !afterImg) return;
        
        let isSliding = false;
        
        function updateSlider(percentage) {
            percentage = Math.max(0, Math.min(100, percentage));
            slider.style.left = percentage + '%';
            beforeImg.style.clipPath = `inset(0 ${100 - percentage}% 0 0)`;
        }
        
        function handleMove(clientX) {
            if (!isSliding) return;
            
            const rect = container.getBoundingClientRect();
            const percentage = ((clientX - rect.left) / rect.width) * 100;
            updateSlider(percentage);
        }
        
        // Mouse events
        slider.addEventListener('mousedown', (e) => {
            isSliding = true;
            container.style.cursor = 'grabbing';
            e.preventDefault();
        });
        
        document.addEventListener('mousemove', (e) => {
            handleMove(e.clientX);
        });
        
        document.addEventListener('mouseup', () => {
            isSliding = false;
            container.style.cursor = 'grab';
        });
        
        // Touch events for mobile
        slider.addEventListener('touchstart', (e) => {
            isSliding = true;
            e.preventDefault();
        });
        
        document.addEventListener('touchmove', (e) => {
            if (e.touches.length > 0) {
                handleMove(e.touches[0].clientX);
            }
        });
        
        document.addEventListener('touchend', () => {
            isSliding = false;
        });
        
        // Initialize at 50%
        updateSlider(50);
    });
}

// Initialize comparison sliders when DOM is loaded
document.addEventListener('DOMContentLoaded', initComparisonSliders);

// Touch/Swipe support for mobile carousel
let touchStartX = 0;
let touchEndX = 0;

const carousel = document.querySelector('.carousel-container');
if (carousel) {
    carousel.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    carousel.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide(); // Swipe left - next slide
            } else {
                prevSlide(); // Swipe right - previous slide
            }
            stopAutoPlay();
            setTimeout(startAutoPlay, 3000);
        }
    }
}

// Form Validation
function validateForm() {
    const form = document.getElementById('contactForm');
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const errorElement = document.getElementById(input.name + '-error');
        let errorMessage = '';
        
        // Remove previous error states
        input.classList.remove('error');
        if (errorElement) {
            errorElement.classList.remove('show');
            errorElement.textContent = '';
        }
        
        // Validate each field
        if (!input.value.trim()) {
            errorMessage = 'Este campo é obrigatório';
            isValid = false;
        } else {
            switch (input.type) {
                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(input.value)) {
                        errorMessage = 'Por favor, insira um email válido';
                        isValid = false;
                    }
                    break;
                case 'tel':
                    const phoneRegex = /^\(?\d{2}\)?[\s-]?\d{4,5}[\s-]?\d{4}$/;
                    if (!phoneRegex.test(input.value.replace(/\D/g, ''))) {
                        errorMessage = 'Por favor, insira um telefone válido';
                        isValid = false;
                    }
                    break;
                case 'text':
                    if (input.name === 'name' && input.value.trim().length < 2) {
                        errorMessage = 'Nome deve ter pelo menos 2 caracteres';
                        isValid = false;
                    }
                    break;
            }
            
            if (input.tagName === 'TEXTAREA' && input.value.trim().length < 10) {
                errorMessage = 'Mensagem deve ter pelo menos 10 caracteres';
                isValid = false;
            }
        }
        
        // Show error if exists
        if (errorMessage && errorElement) {
            input.classList.add('error');
            errorElement.textContent = errorMessage;
            errorElement.classList.add('show');
        }
    });
    
    return isValid;
}

// Phone number formatting
function formatPhone(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 11) {
        value = value.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
    } else if (value.length >= 7) {
        value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
    } else if (value.length >= 3) {
        value = value.replace(/(\d{2})(\d{0,5})/, '($1) $2');
    }
    input.value = value;
}

// Add phone formatting listener
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function() {
        formatPhone(this);
    });
}

// Contact form handling with validation
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        // Show loading state
        const submitBtn = document.getElementById('submit-btn');
        const btnText = submitBtn.querySelector('.btn-text');
        const btnLoading = submitBtn.querySelector('.btn-loading');
        const successMessage = document.getElementById('form-success');
        
        btnText.style.display = 'none';
        btnLoading.style.display = 'flex';
        submitBtn.disabled = true;
        
        // Simulate form submission delay
        setTimeout(() => {
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const phone = formData.get('phone');
            const service = formData.get('service');
            const message = formData.get('message');
            
            // Create WhatsApp message
            const serviceNames = {
                'pos-obra': 'Limpeza Pós-Obra',
                'vidros': 'Limpeza de Vidros',
                'manutencao': 'Manutenção Predial',
                'consultoria': 'Consultoria em Limpeza'
            };
            
            const whatsappMessage = `🏠 *SOLICITAÇÃO DE ORÇAMENTO - CASA LIMPA*\n\n` +
                `👤 *Nome:* ${name}\n` +
                `📧 *Email:* ${email}\n` +
                `📱 *Telefone:* ${phone}\n` +
                `🔧 *Serviço:* ${serviceNames[service] || service}\n\n` +
                `💬 *Mensagem:*\n${message}\n\n` +
                `_Mensagem enviada através do site Casa Limpa_`;
            
            // Reset loading state
            btnText.style.display = 'flex';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
            
            // Show success message
            successMessage.style.display = 'flex';
            
            // Reset form after delay
            setTimeout(() => {
                this.reset();
                successMessage.style.display = 'none';
            }, 3000);
            
            // Open WhatsApp
            const whatsappUrl = `https://wa.me/5512981694059?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank');
            
        }, 2000);
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe elements for scroll animations
const animateElements = document.querySelectorAll('.service-card, .about-card, .contact-item');
animateElements.forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// Animated Counter for Statistics
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    function updateCounter() {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    }
    
    updateCounter();
}

// Initialize counters when they come into view
function initCounters() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateCounter(entry.target, target);
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => {
        observer.observe(counter);
    });
}

// Initialize counters when DOM is loaded
document.addEventListener('DOMContentLoaded', initCounters);

// Image lazy loading
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => {
        imageObserver.observe(img);
    });
}

// Initialize lazy loading
document.addEventListener('DOMContentLoaded', initLazyLoading);

// Performance optimization: Debounce scroll events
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

// Optimized scroll handler
const optimizedScrollHandler = debounce(() => {
    const scrolled = window.pageYOffset;
    
    // Header scroll effect
    if (scrolled > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.boxShadow = 'none';
    }
    
    // Progress bar update
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrolled / docHeight) * 100;
    if (progressBar) {
        progressBar.style.width = scrollPercent + '%';
    }
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    const rate = scrolled * -0.5;
    if (hero) {
        hero.style.transform = `translateY(${rate}px)`;
    }
    
    // Other scroll functions (placeholder for future features)
    // updateScrollProgress();
    // revealOnScroll();
}, 16);

window.addEventListener('scroll', optimizedScrollHandler);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Animate hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
});

// Service card hover effects
const serviceCards = document.querySelectorAll('.service-card');
serviceCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add ripple effect to buttons
function createRipple(event) {
    const button = event.currentTarget;
    const circle = document.createElement('span');
    const diameter = Math.max(button.clientWidth, button.clientHeight);
    const radius = diameter / 2;
    
    circle.style.width = circle.style.height = `${diameter}px`;
    circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
    circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
    circle.classList.add('ripple');
    
    const ripple = button.getElementsByClassName('ripple')[0];
    if (ripple) {
        ripple.remove();
    }
    
    button.appendChild(circle);
}

// Add ripple effect CSS
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 600ms linear;
        background-color: rgba(255, 255, 255, 0.6);
    }
    
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

// Apply ripple effect to buttons
const buttons = document.querySelectorAll('.cta-button, .submit-btn, .whatsapp-btn');
buttons.forEach(button => {
    button.style.position = 'relative';
    button.style.overflow = 'hidden';
    button.addEventListener('click', createRipple);
});

// Lazy loading for images (when you add real images)
const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
        }
    });
});

// Observe lazy images
const lazyImages = document.querySelectorAll('img[data-src]');
lazyImages.forEach(img => {
    imageObserver.observe(img);
});

// Add smooth reveal animation for sections
const sections = document.querySelectorAll('section');
sections.forEach((section, index) => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.8s ease';
    section.style.transitionDelay = `${index * 0.1}s`;
});

// Reveal sections on scroll
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Add typing effect to hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Apply typing effect to hero title
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        setTimeout(() => {
            typeWriter(heroTitle, originalText, 50);
        }, 500);
    }
});

// Add floating animation to service icons
const serviceIcons = document.querySelectorAll('.service-icon');
serviceIcons.forEach((icon, index) => {
    icon.style.animation = `float 3s ease-in-out infinite`;
    icon.style.animationDelay = `${index * 0.5}s`;
});

// Add progress bar for page scroll
const progressBar = document.createElement('div');
progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(135deg, #4A90E2, #FF8C00);
    z-index: 9999;
    transition: width 0.3s ease;
`;
document.body.appendChild(progressBar);

// Progress bar scroll - now handled in optimized scroll handler

console.log('Casa Limpa - Landing Page carregada com sucesso! 🏠✨');