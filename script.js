/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   🌴 KALIVIBECODING — MIAMI VICE × SONIC HIGHWAY JAVASCRIPT
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// ========================================================================
// SONIC GRID BACKGROUND ANIMATION (CANVAS)
// ========================================================================

const canvas = document.getElementById('sonicGrid');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Grid animation
let gridOffset = 0;
const gridSize = 50;
const vanishingPointY = canvas.height * 0.4;

function drawSonicGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Create gradient for perspective effect
    const gradient = ctx.createLinearGradient(0, vanishingPointY, 0, canvas.height);
    gradient.addColorStop(0, 'rgba(255, 105, 180, 0)');
    gradient.addColorStop(0.5, 'rgba(255, 105, 180, 0.3)');
    gradient.addColorStop(1, 'rgba(6, 255, 240, 0.5)');
    
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    
    // Vertical lines with perspective
    const numVerticalLines = 20;
    for (let i = -numVerticalLines/2; i <= numVerticalLines/2; i++) {
        const xTop = canvas.width/2 + i * 30;
        const xBottom = canvas.width/2 + i * gridSize;
        
        ctx.beginPath();
        ctx.moveTo(xTop, vanishingPointY);
        ctx.lineTo(xBottom, canvas.height);
        ctx.stroke();
    }
    
    // Horizontal lines moving toward viewer
    const numHorizontalLines = 15;
    for (let i = 0; i < numHorizontalLines; i++) {
        const y = vanishingPointY + (i * gridSize) - (gridOffset % gridSize);
        const scale = (y - vanishingPointY) / (canvas.height - vanishingPointY);
        const width = canvas.width * scale;
        const x = canvas.width/2;
        
        ctx.beginPath();
        ctx.moveTo(x - width/2, y);
        ctx.lineTo(x + width/2, y);
        ctx.stroke();
    }
    
    gridOffset += 2;
    requestAnimationFrame(drawSonicGrid);
}

drawSonicGrid();

// ========================================================================
// FLOATING RINGS (SONIC COLLECTIBLES)
// ========================================================================

const ringContainer = document.getElementById('ringContainer');
const numRings = 15;

function createRings() {
    for (let i = 0; i < numRings; i++) {
        const ring = document.createElement('div');
        ring.className = 'sonic-ring';
        ring.style.left = Math.random() * 100 + '%';
        ring.style.top = Math.random() * 100 + '%';
        ring.style.animationDelay = Math.random() * 4 + 's';
        ring.style.animationDuration = (3 + Math.random() * 2) + 's';
        ringContainer.appendChild(ring);
    }
}

createRings();

// ========================================================================
// SMOOTH SCROLL NAVIGATION
// ========================================================================

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, {
                    duration: 1.5,
                    scrollTo: target,
                    ease: "power3.inOut"
                });
            }
        }
    });
});

// ========================================================================
// HERO SECTION ANIMATIONS
// ========================================================================

// Hero title entrance
gsap.from('.hero-title', {
    duration: 1.5,
    y: 100,
    opacity: 0,
    scale: 0.8,
    ease: "back.out(1.7)",
    delay: 0.3
});

gsap.from('.hero-subtitle', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: "power3.out",
    delay: 0.8
});

gsap.from('.hero-cta-group', {
    duration: 1,
    y: 50,
    opacity: 0,
    ease: "power3.out",
    delay: 1.2
});

// Scroll indicator animation
gsap.from('.scroll-indicator', {
    duration: 1,
    opacity: 0,
    ease: "power3.out",
    delay: 1.8
});

// ========================================================================
// ABOUT CARDS SCROLL ANIMATIONS
// ========================================================================

gsap.utils.toArray('.about-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 50%",
            scrub: 1,
            toggleActions: "play none none reverse"
        },
        y: 100,
        opacity: 0,
        rotation: index % 2 === 0 ? 5 : -5,
        scale: 0.9,
        ease: "power3.out"
    });
});

// ========================================================================
// STATS COUNTER ANIMATION
// ========================================================================

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Trigger counters when stats section is visible
ScrollTrigger.create({
    trigger: '.stats-row',
    start: "top 80%",
    onEnter: () => {
        document.querySelectorAll('.stat-number').forEach(stat => {
            animateCounter(stat);
        });
    },
    once: true
});

// ========================================================================
// PROGRAM CARDS ANIMATIONS
// ========================================================================

gsap.utils.toArray('.program-card').forEach((card, index) => {
    // Entrance animation
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 85%",
            end: "top 60%",
            scrub: 1
        },
        y: 100,
        opacity: 0,
        scale: 0.8,
        rotation: index % 2 === 0 ? 10 : -10,
        ease: "back.out(1.7)"
    });
    
    // Hover effect enhancement
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            scale: 1.05,
            duration: 0.4,
            ease: "back.out(1.7)"
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            scale: 1,
            duration: 0.4,
            ease: "power3.out"
        });
    });
});

// ========================================================================
// FOUNDERS SECTION ANIMATIONS
// ========================================================================

gsap.utils.toArray('.founder-card').forEach((card, index) => {
    gsap.from(card, {
        scrollTrigger: {
            trigger: card,
            start: "top 80%",
            end: "top 50%",
            scrub: 1
        },
        x: index % 2 === 0 ? -100 : 100,
        opacity: 0,
        rotation: index % 2 === 0 ? -5 : 5,
        ease: "power3.out"
    });
    
    // Image hover effect
    const image = card.querySelector('.founder-image');
    card.addEventListener('mouseenter', () => {
        gsap.to(image, {
            scale: 1.1,
            duration: 0.6,
            ease: "power3.out"
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(image, {
            scale: 1,
            duration: 0.6,
            ease: "power3.out"
        });
    });
});

// ========================================================================
// CTA FORM ANIMATIONS
// ========================================================================

gsap.from('.cta-form', {
    scrollTrigger: {
        trigger: '.cta-form',
        start: "top 80%",
        end: "top 50%",
        scrub: 1
    },
    y: 80,
    opacity: 0,
    scale: 0.9,
    ease: "back.out(1.7)"
});

// Form submission handler
document.querySelector('.cta-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = this.querySelector('.submit-btn');
    const originalText = submitBtn.querySelector('span').textContent;
    
    // Animate button
    gsap.to(submitBtn, {
        scale: 0.95,
        duration: 0.1,
        yoyo: true,
        repeat: 1,
        onComplete: () => {
            submitBtn.querySelector('span').textContent = '✓ SUBMISSION RECEIVED!';
            submitBtn.style.background = 'linear-gradient(135deg, #06FFF0 0%, #00FF88 100%)';
            
            // Reset after 3 seconds
            setTimeout(() => {
                submitBtn.querySelector('span').textContent = originalText;
                submitBtn.style.background = '';
                this.reset();
            }, 3000);
        }
    });
});

// ========================================================================
// BUTTON RING ANIMATIONS
// ========================================================================

document.querySelectorAll('.sonic-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rings = this.querySelector('.btn-rings');
        if (rings) {
            // Reset animation
            rings.style.animation = 'none';
            setTimeout(() => {
                rings.style.animation = '';
            }, 10);
        }
    });
});

// ========================================================================
// SOCIAL ICONS ANIMATIONS
// ========================================================================

gsap.from('.social-icon', {
    scrollTrigger: {
        trigger: '.social-links',
        start: "top 90%"
    },
    y: 50,
    opacity: 0,
    stagger: 0.1,
    ease: "back.out(1.7)",
    duration: 0.8
});

// ========================================================================
// PARALLAX EFFECTS
// ========================================================================

// Hero palm trees parallax
gsap.to('.palm-left', {
    scrollTrigger: {
        trigger: '.hero-section',
        start: "top top",
        end: "bottom top",
        scrub: 1
    },
    y: 200,
    opacity: 0
});

gsap.to('.palm-right', {
    scrollTrigger: {
        trigger: '.hero-section',
        start: "top top",
        end: "bottom top",
        scrub: 1
    },
    y: 200,
    opacity: 0
});

// Section headers parallax
gsap.utils.toArray('.section-header').forEach(header => {
    gsap.from(header, {
        scrollTrigger: {
            trigger: header,
            start: "top 80%",
            end: "top 40%",
            scrub: 1
        },
        y: 80,
        opacity: 0,
        ease: "power3.out"
    });
});

// ========================================================================
// MOUSE TRAIL EFFECT (SONIC SPEED TRAIL)
// ========================================================================

let mouseX = 0;
let mouseY = 0;
const trail = [];
const trailLength = 20;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Create trail effect on certain elements
    if (e.target.closest('.sonic-btn') || e.target.closest('.program-card')) {
        createTrailParticle(mouseX, mouseY);
    }
});

function createTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    particle.style.width = '6px';
    particle.style.height = '6px';
    particle.style.background = '#06FFF0';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '9999';
    particle.style.boxShadow = '0 0 10px #06FFF0';
    
    document.body.appendChild(particle);
    
    gsap.to(particle, {
        opacity: 0,
        scale: 0,
        duration: 0.6,
        ease: "power3.out",
        onComplete: () => particle.remove()
    });
}

// ========================================================================
// DYNAMIC RING COLLECTION EFFECT
// ========================================================================

document.querySelectorAll('.program-card, .about-card, .founder-card').forEach(card => {
    card.addEventListener('click', function() {
        const rect = this.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Create multiple rings that expand
        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                createCollectRing(centerX, centerY);
            }, i * 100);
        }
    });
});

function createCollectRing(x, y) {
    const ring = document.createElement('div');
    ring.style.position = 'fixed';
    ring.style.left = x + 'px';
    ring.style.top = y + 'px';
    ring.style.width = '40px';
    ring.style.height = '40px';
    ring.style.border = '4px solid #FFD700';
    ring.style.borderRadius = '50%';
    ring.style.pointerEvents = 'none';
    ring.style.zIndex = '9999';
    ring.style.transform = 'translate(-50%, -50%)';
    ring.style.boxShadow = '0 0 20px rgba(255, 215, 0, 0.8)';
    
    document.body.appendChild(ring);
    
    gsap.to(ring, {
        scale: 2,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        onComplete: () => ring.remove()
    });
}

// ========================================================================
// NAVBAR SCROLL EFFECT
// ========================================================================

let lastScroll = 0;
const navbar = document.querySelector('.nav-bar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(30, 30, 36, 0.98)';
        navbar.style.boxShadow = '0 4px 30px rgba(255, 105, 180, 0.5)';
    } else {
        navbar.style.background = 'rgba(30, 30, 36, 0.95)';
        navbar.style.boxShadow = '0 4px 20px rgba(255, 105, 180, 0.3)';
    }
    
    // Hide/show navbar on scroll
    if (currentScroll > lastScroll && currentScroll > 500) {
        gsap.to(navbar, {
            y: -100,
            duration: 0.3,
            ease: "power3.out"
        });
    } else {
        gsap.to(navbar, {
            y: 0,
            duration: 0.3,
            ease: "power3.out"
        });
    }
    
    lastScroll = currentScroll;
});

// ========================================================================
// CHECKERED FLAG ANIMATION (ON FORM SUBMIT)
// ========================================================================

function createCheckeredFlagEffect() {
    const flag = document.createElement('div');
    flag.style.position = 'fixed';
    flag.style.top = '50%';
    flag.style.left = '50%';
    flag.style.transform = 'translate(-50%, -50%)';
    flag.style.width = '200px';
    flag.style.height = '200px';
    flag.style.backgroundImage = `
        linear-gradient(45deg, #1E1E24 25%, transparent 25%),
        linear-gradient(-45deg, #1E1E24 25%, transparent 25%),
        linear-gradient(45deg, transparent 75%, #1E1E24 75%),
        linear-gradient(-45deg, transparent 75%, #1E1E24 75%)
    `;
    flag.style.backgroundSize = '40px 40px';
    flag.style.backgroundPosition = '0 0, 0 20px, 20px -20px, -20px 0px';
    flag.style.backgroundColor = '#F0F0F0';
    flag.style.zIndex = '10000';
    flag.style.borderRadius = '20px';
    flag.style.boxShadow = '0 0 60px rgba(255, 105, 180, 0.8)';
    flag.style.pointerEvents = 'none';
    
    document.body.appendChild(flag);
    
    gsap.from(flag, {
        scale: 0,
        rotation: -180,
        duration: 0.6,
        ease: "back.out(1.7)"
    });
    
    gsap.to(flag, {
        scale: 0,
        rotation: 180,
        opacity: 0,
        duration: 0.6,
        delay: 1,
        ease: "back.in(1.7)",
        onComplete: () => flag.remove()
    });
}

// ========================================================================
// PERFORMANCE OPTIMIZATION
// ========================================================================

// Reduce animations on low-end devices
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (reducedMotion.matches) {
    // Disable complex animations
    gsap.globalTimeline.timeScale(0);
    ScrollTrigger.getAll().forEach(trigger => trigger.disable());
}

// Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ========================================================================
// AUDIO EFFECTS (OPTIONAL - UNCOMMENT TO ENABLE)
// ========================================================================

/*
// Sonic ring collect sound
const ringSound = new Audio('path-to-ring-sound.mp3');

function playRingSound() {
    ringSound.currentTime = 0;
    ringSound.play();
}

// Attach to interactions
document.querySelectorAll('.sonic-btn').forEach(btn => {
    btn.addEventListener('click', playRingSound);
});
*/

// ========================================================================
// CONSOLE EASTER EGG
// ========================================================================

console.log(`
%c🌴 KALIVIBECODING — MIAMI VICE × SONIC HIGHWAY 🌴

%cCode the Life You Want
Master AI Technology + Build Perfect Credit = Financial Freedom

%cBuilt by: Rick Jefferson & Angel Lewis
Design System: Miami Vice + Sonic the Hedgehog Fusion
Tech Stack: HTML5, CSS3, GSAP, ScrollTrigger

%c⚡ Gotta Go Fast! ⚡
`,
'color: #FF69B4; font-size: 20px; font-weight: bold; text-shadow: 0 0 10px #FF69B4;',
'color: #87CEEB; font-size: 14px; font-weight: bold;',
'color: #FFD700; font-size: 12px;',
'color: #06FFF0; font-size: 16px; font-weight: bold;'
);

console.log('%cLooking for the source code? Check out our GitHub!', 'color: #FF69B4; font-size: 12px;');