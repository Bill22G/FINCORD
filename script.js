// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Sync Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Menu Overlay Logic
const menuBtn = document.querySelector('.menu-btn');
const menuText = document.querySelector('.menu-text');
const menuOverlay = document.querySelector('.menu-overlay');
const menuOverlayBg = document.querySelector('.menu-overlay-bg');
const overlayLinks = document.querySelectorAll('.overlay-link');
let isMenuOpen = false;

// Menu GSAP Timeline
const menuTl = gsap.timeline({ paused: true });

menuTl.to(menuOverlayBg, {
    opacity: 1,
    duration: 0.4,
    ease: "power2.inOut",
    onStart: () => {
        menuOverlay.style.pointerEvents = 'auto';
    }
})
.to(overlayLinks, {
    y: 0,
    opacity: 1,
    duration: 0.5,
    stagger: 0.1,
    ease: "power3.out"
}, "-=0.2");

menuBtn.addEventListener('click', () => {
    isMenuOpen = !isMenuOpen;
    menuBtn.classList.toggle('is-open');
    
    if (isMenuOpen) {
        if(menuText) menuText.textContent = 'Close';
        menuTl.play();
        lenis.stop(); // Stop scrolling while menu is open
    } else {
        if(menuText) menuText.textContent = 'Menu';
        menuTl.reverse();
        setTimeout(() => {
            if(!isMenuOpen) menuOverlay.style.pointerEvents = 'none';
        }, 500); // Wait for reverse animation
        lenis.start(); // Resume scrolling
    }
});

// Close menu when a link is clicked
overlayLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (isMenuOpen) {
            isMenuOpen = false;
            menuBtn.classList.remove('is-open');
            if(menuText) menuText.textContent = 'Menu';
            menuTl.reverse();
            setTimeout(() => {
                if(!isMenuOpen) menuOverlay.style.pointerEvents = 'none';
            }, 500);
            lenis.start();
        }
    });
});


// Smart Floating Menu Button Logic
const heroContainer = document.querySelector('.hero-container');
let lastScrollY = window.scrollY;

lenis.on('scroll', (e) => {
    // e.animatedScroll provides current scroll position
    const currentScrollY = window.scrollY; 
    const heroHeight = heroContainer ? heroContainer.offsetHeight : 0;

    // 1. Add background when scrolled past a little bit
    if (currentScrollY > 50) {
        menuBtn.classList.add('btn-scrolled');
    } else {
        menuBtn.classList.remove('btn-scrolled');
    }

    // 2. Hide/Show logic based on direction
    if (currentScrollY > heroHeight) {
        if (currentScrollY > lastScrollY) {
            // Scrolling down -> hide menu btn
            menuBtn.classList.add('btn-hidden');
        } else {
            // Scrolling up -> show menu btn
            menuBtn.classList.remove('btn-hidden');
        }
    } else {
        // Always show if we are in the hero section
        menuBtn.classList.remove('btn-hidden');
    }

    lastScrollY = currentScrollY <= 0 ? 0 : currentScrollY; // For Mobile or negative scrolling
});
