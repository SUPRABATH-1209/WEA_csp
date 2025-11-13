// script.js - Unchanged
AOS.init({
    duration: 1000,
    once: true,
    disable: 'mobile' // Disable AOS on mobile for better perf if needed, but kept enabled
});

// Show hero modal on page load
window.addEventListener('load', function() {
    var heroModal = new bootstrap.Modal(document.getElementById('heroModal'), {
        backdrop: 'static',
        keyboard: false
    });
    heroModal.show();
});

// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});