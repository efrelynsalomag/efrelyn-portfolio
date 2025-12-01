   
const skillTrack = document.getElementById('skill-track');
// Duplicate the content for seamless infinite loop
skillTrack.innerHTML += skillTrack.innerHTML;

    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');
    const rightButtons = document.getElementById('right-buttons');

    hamburger.addEventListener('click', () => {
        // Toggle both nav-links and right-buttons
        navLinks.classList.toggle('active');
        rightButtons.classList.toggle('active');
        // Animate hamburger to X
        hamburger.classList.toggle('toggle');
    });