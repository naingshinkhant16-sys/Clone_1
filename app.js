import { initMobileMenu, initNavbarScroll } from './mobile-menu.js';
import { initMap } from './map.js';
import { initAnimations } from './animations.js';
import { initCalculator } from './calculator.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Navigation
    initMobileMenu();
    initNavbarScroll();

    // Initialize Map
    initMap();

    // Initialize Calculator
    initCalculator();

    // Initialize Animations
    initAnimations();

    console.log('DPS Map Website Initialized');
});
