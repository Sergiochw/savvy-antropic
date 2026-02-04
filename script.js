document.addEventListener('DOMContentLoaded', () => {
    // Mobile Burger Logic
    const burgerMenu = document.querySelector('.burger-menu');
    const mobileNav = document.querySelector('.mobile-nav-overlay');
    const closeMenu = document.querySelector('.close-menu');

    function toggleMenu() {
        mobileNav.classList.toggle('active');
        document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    if (burgerMenu) {
        burgerMenu.addEventListener('click', toggleMenu);
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', toggleMenu);
    }

    // Mobile Sub-menu Logic
    const mobileToggles = document.querySelectorAll('.toggle-sub');
    mobileToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            // Toggle the arrow rotation (optional, if we add class for it)
            toggle.classList.toggle('active');

            // Toggle the sub-menu visibility
            const subMenu = toggle.nextElementSibling;
            if (subMenu && subMenu.classList.contains('mobile-sub-menu')) {
                subMenu.classList.toggle('active');
            }
        });
    });

    // Close menu when clicking links that are not toggles
    const mobileLinks = document.querySelectorAll('.mobile-link:not(.toggle-sub), .mobile-sub-item, .mobile-btn');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Let navigation happen, but close menu
            if (mobileNav.classList.contains('active')) {
                // Slight delay to allow visual click feedback if needed, but usually instant is fine
                toggleMenu();
            }
        });
    });
});
