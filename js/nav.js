/*
* Navigation Logic
* Handles Mega Menu Toggling, Tab Switching, and Destination/Land Journey Hovers
*/

document.addEventListener('DOMContentLoaded', () => {

    // Toggle Button
    const menuToggle = document.getElementById('menuToggle');
    const megaMenu = document.getElementById('megaMenu');

    // Safety check
    if (!menuToggle || !megaMenu) return;

    menuToggle.addEventListener('click', () => {
        megaMenu.classList.toggle('active');
        menuToggle.classList.toggle('is-active');
    });

    // Sidebar Tab Switching
    const navItems = document.querySelectorAll('.mega-nav-item');
    const contentPanels = document.querySelectorAll('.mega-content-panel');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active to clicked
            item.classList.add('active');

            // Hide all content panels
            contentPanels.forEach(panel => panel.classList.remove('active'));

            // Show target panel
            const targetId = item.getAttribute('data-target');
            const targetPanel = document.getElementById(targetId);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!megaMenu.contains(e.target) && !menuToggle.contains(e.target) && megaMenu.classList.contains('active')) {
            megaMenu.classList.remove('active');
        }
    });

    // DESTINATIONS & LAND JOURNEYS HOVER LOGIC
    const destItems = document.querySelectorAll('.dest-item');

    // Image Map
    const destImages = {
        // Destinations
        'istanbul': 'https://placehold.co/400x400/003366/ffffff?text=Istanbul',
        'gallipoli': 'https://placehold.co/400x400/666666/ffffff?text=Gallipoli',
        'ephesus': 'https://placehold.co/400x400/00aaff/ffffff?text=Ephesus',
        'pamukkale': 'https://placehold.co/400x400/ffffff/000000?text=Pamukkale',
        'cappadocia': 'https://placehold.co/400x400/e30613/ffffff?text=Cappadocia',
        'kas': 'https://placehold.co/400x400/0099cc/ffffff?text=Kas',
        'bozcaada': 'https://placehold.co/400x400/993300/ffffff?text=Bozcaada',
        'sirince': 'https://placehold.co/400x400/336600/ffffff?text=Sirince',
        'antalya': 'https://placehold.co/400x400/ffaa00/ffffff?text=Antalya',
        'alanya': 'https://placehold.co/400x400/ff6600/ffffff?text=Alanya',
        'bodrum': 'https://placehold.co/400x400/0000ff/ffffff?text=Bodrum',
        'fethiye': 'https://placehold.co/400x400/00cc99/ffffff?text=Fethiye',
        'troy': 'https://placehold.co/400x400/996633/ffffff?text=Troy',

        // Land Journeys
        'religious': 'https://placehold.co/400x400/cc9900/ffffff?text=Religious+Tours',
        'cultural': 'https://placehold.co/400x400/cc3300/ffffff?text=Culture',
        'gastronomy': 'https://placehold.co/400x400/ff6699/ffffff?text=Food',
        'adventure': 'https://placehold.co/400x400/33cc33/ffffff?text=Adventure',
        'mesopotamia': 'https://placehold.co/400x400/cc6600/ffffff?text=Mesopotamia',
        'blacksea': 'https://placehold.co/400x400/006633/ffffff?text=Black+Sea',
        'thrace': 'https://placehold.co/400x400/6600cc/ffffff?text=Thrace',
        'gulet': 'https://placehold.co/400x400/0099ff/ffffff?text=Blue+Voyage',
        'walking': 'https://placehold.co/400x400/669900/ffffff?text=Hiking',
        'special': 'https://placehold.co/400x400/ff3333/ffffff?text=Special'
    };

    destItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const key = item.getAttribute('data-img');
            const imgUrl = destImages[key];

            // Find parent panel to target correct stickers
            const parentPanel = item.closest('.mega-content-panel');
            let sLeft, sRight, sImgLeft, sImgRight;

            if (parentPanel.id === 'destinations') {
                sLeft = document.getElementById('stickerLeft');
                sRight = document.getElementById('stickerRight');
                sImgLeft = document.getElementById('stickerImgLeft');
                sImgRight = document.getElementById('stickerImgRight');
            } else if (parentPanel.id === 'land') {
                sLeft = document.getElementById('stickerLeftLand');
                sRight = document.getElementById('stickerRightLand');
                sImgLeft = document.getElementById('stickerImgLeftLand');
                sImgRight = document.getElementById('stickerImgRightLand');
            }

            if (imgUrl && sLeft && sRight) {
                // Update images
                if (sImgLeft) sImgLeft.src = imgUrl;
                if (sImgRight) sImgRight.src = imgUrl;

                // Show stickers with animation
                sLeft.classList.add('active');
                sRight.classList.add('active');

                // Randomize tilt slightly
                const tiltL = -10 + Math.random() * 5;
                const tiltR = 10 + Math.random() * 5;

                sLeft.style.setProperty('--rotation', `${tiltL}deg`);
                sRight.style.setProperty('--rotation', `${tiltR}deg`);
            }
        });
    });
});
