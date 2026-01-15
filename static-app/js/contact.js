// Simple demonstration of vanilla JavaScript in a micro-frontend
console.log('Static App loaded successfully at base path: /static/');

// Show current path information
document.addEventListener('DOMContentLoaded', function() {
    console.log('Current URL:', window.location.href);
    console.log('Current pathname:', window.location.pathname);
    console.log('Expected base path: /static/');

    // Verify base path is working correctly
    const baseTags = document.getElementsByTagName('base');
    if (baseTags.length > 0) {
        console.log('Base href configured:', baseTags[0].href);
    }
});
