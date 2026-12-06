// Profile Page JavaScript

document.addEventListener('DOMContentLoaded', function() {

    // Smooth scrolling for internal links (if any)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Fade in the site logo once it has loaded.
    // The transition lives in styles.css (.site-logo img), so only opacity is set here.
    const logoImage = document.querySelector('.site-logo img');
    if (logoImage) {
        const showImage = () => {
            logoImage.style.opacity = '1';
        };

        // Cached images may already be complete before the listener runs
        if (logoImage.complete && logoImage.naturalWidth > 0) {
            return;
        }

        logoImage.style.opacity = '0';
        logoImage.addEventListener('load', showImage);
        logoImage.addEventListener('error', showImage);
    }
});

// Local time in Bangalore for the footer
function updateLocalTime() {
    const el = document.getElementById('local-time');
    if (!el) return;
    el.textContent = new Date()
        .toLocaleTimeString('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true })
        .replace(' ', '')
        .toLowerCase();
}
updateLocalTime();
setInterval(updateLocalTime, 30000);
