// ============= SMART SKILL ICONS SYSTEM =============
class SmartSkillIcons {
    constructor() {
        this.iconMapping = {
            // Web Technologies
            'html': 'fa-html5',
            'html5': 'fa-html5',
            'css': 'fa-css3',
            'css3': 'fa-css3',
            'javascript': 'fa-js',
            'js': 'fa-js',
            'react': 'fa-react',
            'vue': 'fa-vuejs',
            'node': 'fa-node-js',
            'typescript': 'fa-code',
            'responsive': 'fa-mobile-screen',
            'design': 'fa-palette',
            'optimization': 'fa-rocket',
            'frontend': 'fa-code',
            'backend': 'fa-server',

            // Digital Marketing
            'marketing': 'fa-bullseye',
            'digital marketing': 'fa-chart-line',
            'seo': 'fa-search',
            'sem': 'fa-dollar-sign',
            'branding': 'fa-star',
            'brand strategy': 'fa-lightbulb',
            'email': 'fa-envelope',
            'advertising': 'fa-bullhorn',
            'analytics': 'fa-chart-bar',
            'advertising': 'fa-megaphone',

            // Content Creation
            'content': 'fa-feather',
            'copywriting': 'fa-pen-fancy',
            'graphic': 'fa-image',
            'design': 'fa-palette',
            'canva': 'fa-palette',
            'adobe': 'fa-brush',
            'social media': 'fa-share-nodes',
            'social': 'fa-hashtag',
            'video': 'fa-film',
            'photography': 'fa-camera',
            'visual': 'fa-image',

            // Tools & Platforms
            'ms office': 'fa-file-word',
            'office': 'fa-file-excel',
            'excel': 'fa-file-excel',
            'word': 'fa-file-word',
            'powerpoint': 'fa-file-powerpoint',
            'google analytics': 'fa-chart-pie',
            'analytics': 'fa-chart-bar',
            'cms': 'fa-database',
            'platform': 'fa-layer-group',
            'figma': 'fa-shapes',
            'sketch': 'fa-pencil',
            'photoshop': 'fa-image',
            'illustrator': 'fa-pen-nib',
            'pro': 'fa-crown',

            // AI & Innovation
            'ai': 'fa-wand-magic-sparkles',
            'artificial': 'fa-brain',
            'chatgpt': 'fa-comment-dots',
            'midjourney': 'fa-wand-magic-sparkles',
            'machine learning': 'fa-microchip',
            'automation': 'fa-cogs',

            // Skills & Expertise
            'strategy': 'fa-chess',
            'management': 'fa-person-hiking',
            'optimization': 'fa-rocket',
            'testing': 'fa-flask',
            'ux': 'fa-heart',
            'ui': 'fa-mouse-pointer',
            'basics': 'fa-book',
            'semantics': 'fa-code',
            'suite': 'fa-briefcase',
            'research': 'fa-magnifying-glass',
        };

        this.init();
    }

    init() {
        this.injectSkillIcons();
    }

    getIconClass(skillName) {
        const lowerName = skillName.toLowerCase().trim();
        
        // Check for exact or partial matches
        for (const [keyword, icon] of Object.entries(this.iconMapping)) {
            if (lowerName.includes(keyword)) {
                return icon;
            }
        }
        
        // Default icon if no match found
        return 'fa-circle-check';
    }

    injectSkillIcons() {
        // Process skill card titles
        const skillCards = document.querySelectorAll('.skill-card h3');
        skillCards.forEach(h3 => {
            const skillName = h3.textContent.trim();
            const iconClass = this.getIconClass(skillName);
            
            // Remove any existing img or icon
            const existingImg = h3.querySelector('img');
            const existingIcon = h3.querySelector('i');
            if (existingImg) existingImg.remove();
            if (existingIcon) existingIcon.remove();
            
            // Create and inject new icon
            const iconElement = document.createElement('i');
            iconElement.className = `fas ${iconClass} skill-icon`;
            h3.insertBefore(iconElement, h3.firstChild);
        });
    }
}

// Initialize Smart Skill Icons
const smartIcons = new SmartSkillIcons();

// ============= ELEGANT CURSOR OVERLAY =============
class CursorOverlay {
    constructor() {
        this.overlay = document.querySelector('.cursor-overlay');
        this.trailContainer = document.querySelector('.cursor-trail');
        
        this.mouseX = 0;
        this.mouseY = 0;
        this.overlayX = 0;
        this.overlayY = 0;
        
        this.isClickable = false;
        this.lastTrailTime = 0;
        this.trailInterval = 25; // ms between trail particles
        
        this.init();
    }

    init() {
        document.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        document.addEventListener('mouseout', () => this.hide());
        document.addEventListener('mouseover', () => this.show());
        
        this.detectClickableElements();
        this.animate();
    }

    handleMouseMove(e) {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
        this.updateClickableState(e);
        this.createTrail();
    }

    show() {
        this.overlay.style.opacity = '0.7';
    }

    hide() {
        this.overlay.style.opacity = '0';
    }

    updateClickableState(e) {
        const target = e.target;
        const isClickable = this.isClickableElement(target);
        
        if (isClickable !== this.isClickable) {
            this.isClickable = isClickable;
            
            if (isClickable) {
                this.overlay.classList.add('active');
            } else {
                this.overlay.classList.remove('active');
            }
        }
    }

    isClickableElement(element) {
        if (!element) return false;
        
        const clickables = ['BUTTON', 'A', 'INPUT', 'TEXTAREA', 'SELECT', 'LABEL'];
        if (clickables.includes(element.tagName)) return true;
        
        if (element.classList.contains('clickable') || 
            element.classList.contains('cta-btn') ||
            element.classList.contains('project-btn') ||
            element.onclick) {
            return true;
        }
        
        return element.closest('button, a, input, textarea, select, .clickable, .cta-btn, .project-btn, .social-links a') !== null;
    }

    detectClickableElements() {
        const clickables = document.querySelectorAll('button, a[href], input, textarea, select, .cta-btn, .project-btn, .social-links a, .info-item, .skill-card, .project-card');
        clickables.forEach(el => {
            el.classList.add('clickable');
        });
    }

    createTrail() {
        const now = Date.now();
        if (now - this.lastTrailTime < this.trailInterval) return;
        
        this.lastTrailTime = now;
        
        const particle = document.createElement('div');
        particle.className = 'trail-particle';
        
        particle.style.left = this.overlayX + 'px';
        particle.style.top = this.overlayY + 'px';
        
        // Random angle for organic spread
        const angle = Math.random() * Math.PI * 2;
        const distance = 10 + Math.random() * 15;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        
        this.trailContainer.appendChild(particle);
        
        // Auto-remove after animation
        setTimeout(() => particle.remove(), 600);
    }

    animate() {
        // Smooth overlay following
        this.overlayX += (this.mouseX - this.overlayX) * 0.35;
        this.overlayY += (this.mouseY - this.overlayY) * 0.35;
        
        // Apply transform
        this.overlay.style.transform = `translate(${this.overlayX}px, ${this.overlayY}px) translate(-50%, -50%)`;
        
        // Continue animation loop
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize cursor overlay
const cursorOverlay = new CursorOverlay();

// ============= CREATE PARTICLES ============= 
function createParticles() {
    const particleCount = Math.random() * 5;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.top = Math.random() * 100 + 'vh';
        document.body.appendChild(particle);

        const duration = Math.random() * 3 + 2;
        particle.style.animation = `float-particle ${duration}s ease-in forwards`;
        setTimeout(() => particle.remove(), duration * 1000);
    }
}

const style = document.createElement('style');
style.textContent = `
    @keyframes float-particle {
        0% { opacity: 0.8; }
        100% { 
            opacity: 0;
            transform: translateY(-100px) translateX(${Math.random() * 100 - 50}px);
        }
    }
`;
document.head.appendChild(style);

setInterval(createParticles, 2000);

// ============= MOBILE MENU ============= 
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============= TYPING EFFECT ============= 
const typingElement = document.getElementById('typing');
const roles = [
    'Junior Digital Marketer',
    'Content Creator',
    'Brand Strategist',
    'Web Developer'
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
    }

    const speed = isDeleting ? 50 : 80;
    setTimeout(typeEffect, speed);
}

typeEffect();

// ============= SCROLL REVEAL ============= 
const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
});

reveals.forEach(el => observer.observe(el));

// ============= SMOOTH SCROLLING ============= 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============= FORM SUBMISSION ============= 
const contactForm = document.querySelector('.form-wrapper form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Form is handled by formsubmit.co, but we can add custom handling if needed
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if (!name || !email || !message) {
            e.preventDefault();
            alert('Please fill in all fields!');
        }
    });
}

// ============= DOWNLOAD CV ============= 
function downloadCV() {
    alert('CV download link would be ready here! (This is a dummy for now)');
}

// ============= NAV HIGHLIGHT ON SCROLL ============= 
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 250) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = 'var(--white)';
        if (link.getAttribute('href').slice(1) === current) {
            link.style.color = 'var(--red-primary)';
        }
    });
});
