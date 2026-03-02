// 1. Generate Floating Gold Dust Particles
const dustContainer = document.getElementById('gold-dust');
const particleCount = 40;

for (let i = 0; i < particleCount; i++) {
    let particle = document.createElement('div');
    particle.classList.add('dust-particle');

    // Randomize properties
    let size = Math.random() * 3 + 1;
    let left = Math.random() * 100;
    let top = Math.random() * 100;
    let animDuration = Math.random() * 20 + 15;
    let animDelay = Math.random() * -20;

    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${left}vw`;
    particle.style.top = `${top}vh`;
    particle.style.animationDuration = `${animDuration}s`;
    particle.style.animationDelay = `${animDelay}s`;

    dustContainer.appendChild(particle);
}

// Gold Dust Mouse Reaction
window.addEventListener('mousemove', (e) => {
    const particles = document.querySelectorAll('.dust-particle');
    const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
    const moveY = (e.clientY - window.innerHeight / 2) * 0.01;

    gsap.to(particles, {
        x: moveX * 5,
        y: moveY * 5,
        duration: 2,
        ease: "power1.out",
        stagger: 0.01
    });
});

// 2. Navbar Scroll Effect
const navbar = document.querySelector('.glass-navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// 3. GSAP Animations & Soft Parallax
gsap.registerPlugin(ScrollTrigger);

// Initial Load Hero Animations
gsap.fromTo(".fade-up-gsap",
    { y: 50, opacity: 0 },
    { y: 0, opacity: 1, duration: 1.5, stagger: 0.2, ease: "power3.out" }
);

// Scroll Parallax Elements
gsap.utils.toArray('.parallax-child').forEach(layer => {
    const depth = layer.dataset.speed;
    const movement = -(layer.offsetHeight * depth);

    gsap.to(layer, {
        y: movement,
        ease: "none",
        scrollTrigger: {
            trigger: layer.closest('.parallax-parent'),
            start: "top bottom",
            end: "bottom top",
            scrub: 1
        }
    });
});

// Floating 3D Bottle Effect
gsap.to(".hero-background img", {
    y: 20,
    x: 10,
    rotation: 2,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "power1.inOut"
});

// Fluid Title Letters Stagger (if we want to go extra)
// [Skipping for now to keep it clean]

// Scroll Reveal for About, Packages, Discovery & Testimonials
gsap.utils.toArray('.about-section, .packages-grid .package-card, .testimonials-grid .testimonial-card, #discovery .discovery-text').forEach((el, i) => {
    gsap.fromTo(el,
        { y: 50, opacity: 0 },
        {
            y: 0, opacity: 1, duration: 1, ease: "power2.out",
            scrollTrigger: {
                trigger: el,
                start: "top 90%",
            },
            delay: (i % 3) * 0.1
        }
    );
});

gsap.fromTo(".fade-right-gsap",
    { x: -50, opacity: 0 },
    { x: 0, opacity: 1, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: "#discovery", start: "top 70%" } }
);

gsap.fromTo(".fade-left-gsap",
    { x: 50, opacity: 0 },
    { x: 0, opacity: 1, duration: 1.5, ease: "power3.out", scrollTrigger: { trigger: "#discovery", start: "top 70%" } }
);

// 4. Interactive Buttons
document.querySelector('.seal-trigger').addEventListener('click', () => {
    alert("Test Account Verified! 35% Discount applied successfully. Welcome to the elite tier.");
});

document.querySelector('.js-claim-test').addEventListener('click', () => {
    alert("Discovery Set added to cart. Applying your 35% exclusive discount for Test Accounts...");
});

document.querySelectorAll('.js-explore').forEach(btn => {
    btn.addEventListener('click', () => {
        alert("Preparing your majestic package selection...");
    });
});

// 5. Custom Luxury Cursor & Scent Mist Effect
const cursor = document.createElement('div');
cursor.id = 'custom-cursor';
document.body.appendChild(cursor);

const mistContainer = document.createElement('div');
mistContainer.id = 'mist-container';
document.body.appendChild(mistContainer);

let mouseX = 0;
let mouseY = 0;
let lastX = 0;
let lastY = 0;

window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Update cursor position
    cursor.style.left = `${mouseX}px`;
    cursor.style.top = `${mouseY}px`;

    // Create mist particles if mouse moved enough
    const dist = Math.hypot(mouseX - lastX, mouseY - lastY);
    if (dist > 5) {
        createMistParticle(mouseX, mouseY);
        lastX = mouseX;
        lastY = mouseY;
    }
});

function createMistParticle(x, y) {
    const particle = document.createElement('div');
    particle.classList.add('mist-particle');

    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Random offset for mist effect
    const offsetX = (Math.random() - 0.5) * 10;
    const offsetY = (Math.random() - 0.5) * 10;

    particle.style.left = `${x + offsetX}px`;
    particle.style.top = `${y + offsetY}px`;

    mistContainer.appendChild(particle);

    // Animate particle
    gsap.to(particle, {
        x: (Math.random() - 0.5) * 30,
        y: (Math.random() - 0.5) * 30,
        opacity: 0,
        scale: 2,
        duration: Math.random() * 1 + 0.5,
        ease: "power1.out",
        onComplete: () => {
            particle.remove();
        }
    });
}

// Hover effects for interactive elements
const interactives = document.querySelectorAll('a, button, .wax-seal-btn, .package-card');
interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 2.5, backgroundColor: '#fbeea0', duration: 0.3 });
    });
    el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, backgroundColor: '#d4af37', duration: 0.3 });
    });
});
