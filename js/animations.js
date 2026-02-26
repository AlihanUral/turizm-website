document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Entrance Animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in-up');
    fadeElements.forEach(el => observer.observe(el));

    // 2. Smart Sticky Navbar Effect
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    if (navbar) {
        window.addEventListener('scroll', () => {
            const currentScrollY = window.scrollY;

            // Define bg color state based on scroll depth
            if (currentScrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }

            // Hide navbar when scrolling down, show when scrolling up
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                // Scrolling down
                navbar.classList.add('nav-up');
            } else {
                // Scrolling up
                navbar.classList.remove('nav-up');
            }

            lastScrollY = currentScrollY;
        });
    }

    // 3. Simple Parallax for Hero Background
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        window.addEventListener('scroll', () => {
            const scrollPos = window.scrollY;
            heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
        });
    }

    // 4. Dynamic Floating Map Icon for Side Menu
    const floatingIcon = document.querySelector('.floating-map-icon');
    const menuLinks = document.querySelectorAll('.menu-content .menu-link');

    if (floatingIcon && menuLinks.length > 0) {
        // Find initially active item to position icon (if any)
        const activeLink = document.querySelector('.menu-link.active-pill');

        function moveIconToLink(link) {
            // calculate center of link 
            // 20px is roughly the height of the icon (1.3rem)
            const iconOffset = (link.offsetTop + (link.offsetHeight / 2)) - 10;
            floatingIcon.style.top = `${iconOffset}px`;
            floatingIcon.classList.add('visible');
        }

        // Initialize position if there's an active link
        if (activeLink) {
            // Slight delay ensures the layout has been painted
            setTimeout(() => {
                moveIconToLink(activeLink);
            }, 100);
        }

        menuLinks.forEach(link => {
            // Move on hover
            link.addEventListener('mouseenter', function () {
                moveIconToLink(this);
            });

            // Move icon on click (for immediate feedback)
            link.addEventListener('click', function (e) {
                // Update classes instantly for visual feedback before leaving page
                menuLinks.forEach(l => l.classList.remove('active-pill'));
                this.classList.add('active-pill');
                moveIconToLink(this);
            });
        });

        // Reset to active pill when mouse leaves content area
        const menuContent = document.querySelector('.menu-content');
        if (menuContent) {
            menuContent.addEventListener('mouseleave', () => {
                const currentActive = document.querySelector('.menu-link.active-pill');
                if (currentActive) {
                    moveIconToLink(currentActive);
                } else {
                    // Hide the icon if nothing is active
                    floatingIcon.classList.remove('visible');
                }
            });
        }
    }
});

function openPoi(id) {
    // Hide all contents
    const contents = document.querySelectorAll('.poi-content');
    contents.forEach(content => {
        content.style.display = 'none';
        content.classList.remove('fade-in-up');
    });

    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.poi-tab');
    tabs.forEach(tab => {
        tab.classList.remove('active');
        tab.style.background = 'transparent';
        tab.style.color = '#555';
        tab.style.border = '1px solid #e2e8f0';
    });

    // Show the selected content
    const selectedContent = document.getElementById(id);
    if (selectedContent) {
        selectedContent.style.display = 'block';
        // Add a slight delay to allow display:block to apply before animating
        setTimeout(() => {
            selectedContent.classList.add('fade-in-up');
        }, 10);
    } else {
        // Fallback if the specific ID doesn't exist yet
        const otherContent = document.getElementById('other-place');
        otherContent.style.display = 'block';
        setTimeout(() => {
            otherContent.classList.add('fade-in-up');
        }, 10);
    }

    // Set the clicked tab to active
    const clickedTab = event.currentTarget;
    clickedTab.classList.add('active');
    clickedTab.style.background = '#e60023';
    clickedTab.style.color = 'white';
    clickedTab.style.border = 'none';
}
