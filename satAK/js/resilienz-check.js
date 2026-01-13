// Resilienz Check - JavaScript Functions

// Target Selection Functions
function selectTarget(targetId) {
    // Hide target selection
    document.getElementById('target-selection').style.display = 'none';

    // Show quiz area
    document.getElementById('quiz-area').style.display = 'block';

    // Hide all quiz sections
    document.querySelectorAll('.quiz-section').forEach(section => {
        section.style.display = 'none';
    });

    // Show selected quiz section
    const quizSection = document.getElementById('quiz-' + targetId);
    if (quizSection) {
        quizSection.style.display = 'block';
    }

    // Scroll to quiz area
    document.getElementById('quiz-area').scrollIntoView({ behavior: 'smooth' });
}

function backToSelection() {
    // Show target selection
    document.getElementById('target-selection').style.display = 'block';

    // Hide quiz area
    document.getElementById('quiz-area').style.display = 'none';

    // Hide vehikel area
    document.getElementById('vehikel-area').style.display = 'none';

    // Scroll to target selection
    document.getElementById('target-selection').scrollIntoView({ behavior: 'smooth' });
}

// Quiz Functions (reused from main site)
function toggleCheck(item) { 
    item.classList.toggle('checked'); 
}

function showResult(btn) {
    const card = btn.closest('.quiz-card');
    card.querySelector('.checklist').style.display = 'none';
    card.querySelector('.quiz-intro').style.display = 'none';
    btn.parentElement.style.display = 'none';
    card.querySelector('.result-view').classList.add('active');

    // Get the target ID from the quiz section
    const quizSection = btn.closest('.quiz-section');
    const targetId = quizSection.id.split('-')[1];

    // Show vehikel area
    document.getElementById('vehikel-area').style.display = 'block';

    // Set active subsection in vehikel area based on target
    document.querySelectorAll('.vehikel-subsection').forEach(sub => {
        sub.classList.remove('active');
    });
    const activeSub = document.querySelector('.sub-' + targetId);
    if (activeSub) {
        activeSub.classList.add('active');
    }

    // Scroll to vehikel area
    document.getElementById('vehikel-area').scrollIntoView({ behavior: 'smooth' });
}

// Vehikel Toggle Function
function toggleVehikel(header) {
    const card = header.closest('.vehikel-card');
    const detail = card.querySelector('.vehikel-detail');
    const toggleIcon = header.querySelector('.vehikel-toggle i');

    // Toggle the detail visibility
    if (detail.style.display === 'none' || detail.style.display === '') {
        detail.style.display = 'block';
        toggleIcon.classList.remove('fa-chevron-down');
        toggleIcon.classList.add('fa-chevron-up');
    } else {
        detail.style.display = 'none';
        toggleIcon.classList.remove('fa-chevron-up');
        toggleIcon.classList.add('fa-chevron-down');
    }
}

// Mobile Menu Toggle
function toggleMenu() {
    const navTabs = document.querySelector('.nav-tabs');
    navTabs.classList.toggle('active');
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Ensure target selection is visible on load
    document.getElementById('target-selection').style.display = 'block';
    document.getElementById('quiz-area').style.display = 'none';
});