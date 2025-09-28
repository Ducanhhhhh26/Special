// Immediate Loading Utility - No Lazy Loading Delay
class ImmediateLoader {
    constructor() {
        this.init();
    }

    init() {
        // Load all images immediately without delay
        this.loadAllImages();

        // Setup immediate dynamic content loading
        this.setupImmediateDynamicLoading();
    }

    loadAllImages() {
        // Get all images with data-src (lazy loading attributes)
        const lazyImages = document.querySelectorAll('img[data-src], img[data-bg]');

        lazyImages.forEach(img => {
            this.loadImageImmediately(img);
        });

        // Also handle regular images that might need loading
        const regularImages = document.querySelectorAll('img:not([data-src]):not([data-bg])');
        regularImages.forEach(img => {
            if (!img.src && img.dataset.originalSrc) {
                img.src = img.dataset.originalSrc;
            }
        });
    }

    loadImageImmediately(img) {
        // Remove shimmer effect immediately
        img.classList.remove('lazy-loading', 'shimmer');

        if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        }

        if (img.dataset.bg) {
            img.style.backgroundImage = `url(${img.dataset.bg})`;
            img.removeAttribute('data-bg');
        }

        // Mark as loaded immediately
        img.classList.add('lazy-loaded');

        // Trigger load event immediately
        img.dispatchEvent(new Event('load'));
    }

    setupImmediateDynamicLoading() {
        // Override any delayed loading functions
        window.loadDynamicContent = () => {
            // Immediate loading for dynamic content
            const newLazyImages = document.querySelectorAll('img[data-src]:not(.lazy-loaded), img[data-bg]:not(.lazy-loaded)');
            newLazyImages.forEach(img => {
                this.loadImageImmediately(img);
            });
        };
    }

    // Method to load images by ID immediately
    loadImageById(id) {
        const img = document.getElementById(id);
        if (img) {
            this.loadImageImmediately(img);
        }
    }

    // Method to load images in a container immediately
    loadImagesInContainer(container) {
        const images = container.querySelectorAll('img[data-src], img[data-bg]');
        images.forEach(img => {
            this.loadImageImmediately(img);
        });
    }
}

// Initialize immediate loader when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.immediateLoader = new ImmediateLoader();
});

// Fallback for browsers that don't support DOMContentLoaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (!window.immediateLoader) {
            window.immediateLoader = new ImmediateLoader();
        }
    });
} else {
    // DOM is already ready
    window.immediateLoader = new ImmediateLoader();
}