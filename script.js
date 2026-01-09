function switchSemester(semId) {
    // Hide all sections
    document.querySelectorAll('.semester-section').forEach(section => {
        section.classList.remove('active');
    });
    // Deactivate all buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected section
    document.getElementById(semId).classList.add('active');

    // Activate selected button by checking onclick attribute
    const btn = document.querySelector(`.nav-btn[onclick="switchSemester('${semId}')"]`);
    if (btn) {
        btn.classList.add('active');
    }

    // Update URL hash without jumping
    history.replaceState(null, null, '#' + semId);
}

// Check hash on load
window.addEventListener('load', () => {
    const hash = window.location.hash.substring(1); // Remove '#'
    if (hash === 'sem1' || hash === 'sem2') {
        switchSemester(hash);
        // Optional: smooth scroll to content
        document.getElementById(hash).scrollIntoView({ behavior: 'smooth' });
    }
});

// Ensure first tab is active on load (optional fallback)
document.addEventListener('DOMContentLoaded', () => {
    // Logic already handled by static HTML classes, but can be enhanced here.
});
