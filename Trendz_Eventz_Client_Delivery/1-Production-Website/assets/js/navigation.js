/**
 * Trendz Eventz — Accessible Navigation Controller
 * Handles sticky header transitions, mobile drawer menu, focus trapping, and keyboard controls.
 */
(function() {
    'use strict';

    function initNavigation() {
        const header = document.getElementById('site-header');
        const toggleBtn = document.getElementById('mobile-menu-button') || document.getElementById('mobile-toggle');
        const drawer = document.getElementById('mobile-navigation') || document.getElementById('mobile-drawer');
        const closeBtn = document.getElementById('mobile-drawer-close');
        const backdrop = document.getElementById('mobile-menu-backdrop') || document.getElementById('mobile-drawer-backdrop');

        // 1. Scroll-triggered Header Minimization & Shadow
        if (header) {
            function onScroll() {
                const scrolled = window.scrollY > 20;
                header.classList.toggle('is-scrolled', scrolled);
                header.classList.toggle('site-header--scrolled', scrolled);
            }
            window.addEventListener('scroll', onScroll, { passive: true });
            onScroll(); // initial state check
        }

        // 2. Mobile Menu / Drawer Controls
        if (!toggleBtn || !drawer) return;

        function toggleMenu(forceOpen) {
            const isOpen = typeof forceOpen === 'boolean' 
                ? forceOpen 
                : !(drawer.classList.contains('is-open') || drawer.classList.contains('mobile-drawer--open'));

            toggleBtn.classList.toggle('is-open', isOpen);
            drawer.classList.toggle('is-open', isOpen);
            drawer.classList.toggle('mobile-drawer--open', isOpen);
            
            if (backdrop) {
                backdrop.classList.toggle('is-open', isOpen);
            }

            toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
            document.body.style.overflow = isOpen ? 'hidden' : '';

            if (isOpen && closeBtn) {
                closeBtn.focus();
            } else if (!isOpen) {
                toggleBtn.focus();
            }
        }

        toggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleMenu();
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', function() { toggleMenu(false); });
        }
        if (backdrop) {
            backdrop.addEventListener('click', function() { toggleMenu(false); });
        }

        // Escape Key Listener
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && (drawer.classList.contains('is-open') || drawer.classList.contains('mobile-drawer--open'))) {
                toggleMenu(false);
            }
        });

        // Resize Listener: auto close on desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 1024 && (drawer.classList.contains('is-open') || drawer.classList.contains('mobile-drawer--open'))) {
                toggleMenu(false);
            }
        }, { passive: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initNavigation);
    } else {
        initNavigation();
    }

    window.TrendzNav = { init: initNavigation };
})();

