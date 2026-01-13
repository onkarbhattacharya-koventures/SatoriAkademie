// Satori Akademie - Custom JavaScript

// 1. 5 SÄULEN CAROUSEL
let currentSaulenSlide = 0;
const totalSaulenSlides = 5;

function moveSaulenCarousel(direction) {
    currentSaulenSlide += direction;
    
    if (currentSaulenSlide >= totalSaulenSlides) {
        currentSaulenSlide = 0;
    } else if (currentSaulenSlide < 0) {
        currentSaulenSlide = totalSaulenSlides - 1;
    }
    
    updateSaulenCarousel();
}

function goToSaulenSlide(slideIndex) {
    currentSaulenSlide = slideIndex;
    updateSaulenCarousel();
}

function updateSaulenCarousel() {
    const track = document.getElementById('saulen-track');
    const slides = track.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    
    // Update slides
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSaulenSlide);
    });
    
    // Update indicators
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSaulenSlide);
    });
    
    // Move track
    track.style.transform = `translateX(-${currentSaulenSlide * 100}%)`;
}

// 2. PROTOKOLL CAROUSELS
let currentFundamentSlide = 0;
let currentBetriebssystemSlide = 0;
let currentKultivierungSlide = 0;
let currentSchmiedefeuerSlide = 0;

function moveFundamentCarousel(direction) {
    currentFundamentSlide += direction;
    if (currentFundamentSlide >= 5) currentFundamentSlide = 0;
    if (currentFundamentSlide < 0) currentFundamentSlide = 4;
    updateCarousel('fundament-track', currentFundamentSlide);
}

function goToFundamentSlide(index) {
    currentFundamentSlide = index;
    updateCarousel('fundament-track', currentFundamentSlide);
}

function moveBetriebssystemCarousel(direction) {
    currentBetriebssystemSlide += direction;
    if (currentBetriebssystemSlide >= 5) currentBetriebssystemSlide = 0;
    if (currentBetriebssystemSlide < 0) currentBetriebssystemSlide = 4;
    updateCarousel('betriebssystem-track', currentBetriebssystemSlide);
}

function goToBetriebssystemSlide(index) {
    currentBetriebssystemSlide = index;
    updateCarousel('betriebssystem-track', currentBetriebssystemSlide);
}

function moveKultivierungCarousel(direction) {
    currentKultivierungSlide += direction;
    if (currentKultivierungSlide >= 10) currentKultivierungSlide = 0;
    if (currentKultivierungSlide < 0) currentKultivierungSlide = 9;
    updateCarousel('kultivierung-track', currentKultivierungSlide);
}

function goToKultivierungSlide(index) {
    currentKultivierungSlide = index;
    updateCarousel('kultivierung-track', currentKultivierungSlide);
}

function moveSchmiedefeuerCarousel(direction) {
    currentSchmiedefeuerSlide += direction;
    if (currentSchmiedefeuerSlide >= 4) currentSchmiedefeuerSlide = 0;
    if (currentSchmiedefeuerSlide < 0) currentSchmiedefeuerSlide = 3;
    updateCarousel('schmiedefeuer-track', currentSchmiedefeuerSlide);
}

function goToSchmiedefeuerSlide(index) {
    currentSchmiedefeuerSlide = index;
    updateCarousel('schmiedefeuer-track', currentSchmiedefeuerSlide);
}

function updateCarousel(trackId, currentSlide) {
    const track = document.getElementById(trackId);
    const slides = track.querySelectorAll('.carousel-slide');
    const indicators = track.parentElement.parentElement.querySelectorAll('.indicator');
    
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
    
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === currentSlide);
    });
    
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
}

// 3. VEHIKEL TOGGLE
function toggleVehikel(header) {
    const card = header.closest('.vehikel-card');
    card.classList.toggle('open');
}

// 4. MOBILE MENU TOGGLE
function toggleMenu() {
    const navTabs = document.querySelector('.nav-tabs');
    navTabs.classList.toggle('active');
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    updateSaulenCarousel();
    updateCarousel('fundament-track', 0);
    updateCarousel('betriebssystem-track', 0);
    updateCarousel('kultivierung-track', 0);
    updateCarousel('schmiedefeuer-track', 0);
    console.log('Satori Akademie website loaded');

    // VEHIKEL: switchTab and listeners (modernized, no inline onclick)
    function activateVehikel(target) {
        // Buttons
        document.querySelectorAll('.vehikel-filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.target === target);
        });
        // Subsections
        document.querySelectorAll('.vehikel-subsection').forEach(sub => {
            const shouldShow = sub.classList.contains('sub-' + target);
            sub.classList.toggle('active', shouldShow);
        });
        // Scroll to vehikel section for UX
        const vehSection = document.getElementById('vehikel');
        if (vehSection) vehSection.scrollIntoView({ behavior: 'smooth' });
    }

    // Expose globally if needed
    window.switchTab = function(target) {
        activateVehikel(target);
    };

    // Attach listeners to our filter buttons
    document.querySelectorAll('.vehikel-filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const t = btn.dataset.target;
            activateVehikel(t);
            // update URL param without reload
            const url = new URL(window.location);
            url.searchParams.set('target', t);
            history.replaceState(null, '', url.toString());
        });
    });

    // On load, respect ?target= or #target
    const params = new URLSearchParams(window.location.search);
    let initialTarget = params.get('target') || (window.location.hash ? window.location.hash.slice(1) : null);
    if (!initialTarget) initialTarget = '121';
    activateVehikel(initialTarget);
});