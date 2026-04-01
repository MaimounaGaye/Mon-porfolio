// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100,
    disable: 'mobile'
});

// Loading screen
window.addEventListener('load', function() {
    setTimeout(function() {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('hidden');
        }
    }, 800);
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Form submission animation
const form = document.querySelector('form');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const button = this.querySelector('button[type="submit"]');
        if (!button) return;
        
        const originalText = button.textContent;
        
        button.textContent = 'Envoi en cours...';
        button.disabled = true;
        
        setTimeout(function() {
            button.textContent = 'Message envoyé! ';
            button.style.backgroundColor = '#28a745';
            
            setTimeout(function() {
                button.textContent = originalText;
                button.disabled = false;
                button.style.backgroundColor = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
}

// Add parallax effect to hero section (only on desktop, with throttling)
let ticking = false;
function updateParallax() {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('#accueil');
    if (hero && window.innerWidth > 768 && scrolled < 500) { // Limit parallax to first 500px
        hero.style.transform = `translateY(${scrolled * 0.2}px)`; // Reduced intensity
    }
    ticking = false;
}

window.addEventListener('scroll', function() {
    if (!ticking) {
        window.requestAnimationFrame(function() {
            updateParallax();
        });
        ticking = true;
    }
});

// Re-initialize AOS on window resize for better responsiveness
let resizeTimer;
window.addEventListener('resize', function() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function() {
        AOS.refresh();
    }, 250);
});