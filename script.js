/**
 * Product Image Gallery Functionality
 * Handles thumbnail selection and image zooming effects
 */

document.addEventListener('DOMContentLoaded', () => {
    // Get references to main image and thumbnail elements
    const heroImage = document.querySelector('.hero-image');
    const thumbs = document.querySelectorAll('.thumb');

    // Loop through each thumbnail to add event listeners
    thumbs.forEach((thumb, index) => {
        /**
         * Click Event: Change main image when thumbnail is clicked
         */
        thumb.addEventListener('click', () => {
            // Remove active class from all thumbnails
            thumbs.forEach(t => t.classList.remove('active'));

            // Add active class to clicked thumbnail
            thumb.classList.add('active');

            // Update main image source from clicked thumbnail
            const imgSrc = thumb.querySelector('img')?.src;
            if (imgSrc) heroImage.src = imgSrc;
        });

        /**
         * Hover Event: Apply zoom effect on thumbnail hover
         */
        thumb.addEventListener('mouseenter', () => {
            // Add zoom class to scale up the main image
            heroImage.classList.add('zoom');
        });

        /**
         * Mouse Leave Event: Remove zoom effect when hover ends
         */
        thumb.addEventListener('mouseleave', () => {
            // Remove zoom class to return image to normal scale
            heroImage.classList.remove('zoom');
        });
    });

    /**
     * Initialize first thumbnail as active on page load
     */
    thumbs[0]?.classList.add('active');
});