document.addEventListener('DOMContentLoaded', function() {
  // Filter functionality
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // Remove active class from all buttons
      filterButtons.forEach(btn => btn.classList.remove('active'));
      // Add active class to clicked button
      button.classList.add('active');

      const filterValue = button.getAttribute('data-filter');

      galleryItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category').includes(filterValue)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  // Lightbox functionality
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  if (!lightbox || !lightboxImage || !lightboxClose || !lightboxPrev || !lightboxNext) {
    console.warn('Lightbox elements not found');
    return;
  }

  let currentImageIndex = 0;
  const galleryImages = Array.from(document.querySelectorAll('.gallery-item-image'));

  galleryImages.forEach((img, index) => {
    if (img) {
      img.addEventListener('click', () => {
        currentImageIndex = index;
        openLightbox(img.src, img.alt);
      });
    }
  });

  function openLightbox(src, alt) {
    if (lightboxImage && lightbox) {
      lightboxImage.src = src;
      lightboxImage.alt = alt;
      lightbox.style.display = 'flex';
    }
  }

  function closeLightbox() {
    if (lightbox) {
      lightbox.style.display = 'none';
    }
  }

  function showPrevImage() {
    currentImageIndex = (currentImageIndex - 1 + galleryImages.length) % galleryImages.length;
    const img = galleryImages[currentImageIndex];
    if (img && lightboxImage) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
    }
  }

  function showNextImage() {
    currentImageIndex = (currentImageIndex + 1) % galleryImages.length;
    const img = galleryImages[currentImageIndex];
    if (img && lightboxImage) {
      lightboxImage.src = img.src;
      lightboxImage.alt = img.alt;
    }
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', showPrevImage);
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', showNextImage);
  }

  // Close lightbox when clicking outside the image
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (lightbox && lightbox.style.display === 'flex') {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showPrevImage();
      } else if (e.key === 'ArrowRight') {
        showNextImage();
      }
    }
  });
});
