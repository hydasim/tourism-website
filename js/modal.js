document.addEventListener('DOMContentLoaded', function() {
  var modal = document.getElementById('modal');
  var modalImg = document.getElementById('modal-img');
  var modalDescription = document.getElementById('modal-description');
  var modalTitle = document.getElementById('modal-img-title');
  var modalClose = document.getElementById('modal-close');
  
  // Map image sources to translation keys
  const imageTranslationKeys = {
    'images/taj mahal.jpg': 'gallery.modal_taj',
    'https://s7ap1.scene7.com/is/image/incredibleindia/vagator-beach-goa-city-1-hero?qlt=82&ts=1742158909874': 'gallery.modal_goa',
    'https://www.skepcoliving.com/wp-content/uploads/2023/09/Kerala-Backwaters-jpg.webp': 'gallery.modal_kerala',
    'https://media.istockphoto.com/id/481658071/photo/hawa-mahal-jaipur-india.jpg?s=612x612&w=0&k=20&c=Vzux4HM51dmApeYtsEXkh3p3mthMY41oRPlFCFEGW3s=': 'gallery.modal_hawa',
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSwbe64lvrU0yqbrV4dxntN1uqNGhfK3R2fRA&s': 'gallery.modal_kathakali',
    'https://s7ap1.scene7.com/is/image/incredibleindia/manikarnika-ghat-city-hero?qlt=82&ts=1727959374496': 'gallery.modal_varanasi',
    'https://www.worldatlas.com/r/w768/upload/05/5f/90/shutterstock-1543454909.jpg': 'gallery.modal_himalayas',
    'https://images.unsplash.com/photo-1562979314-194268b188f3?q=80&w=1974&auto=format&fit=crop': 'gallery.modal_mumbai',
    'https://images.unsplash.com/photo-1588614959068-de0120223313?q=80&w=1974&auto=format&fit=crop': 'gallery.modal_rishikesh'
  };

  function getTranslation(keyPath) {
    const lang = localStorage.getItem('language') || 'en';
    return keyPath.split('.').reduce((obj, key) => (obj && obj[key] !== 'undefined') ? obj[key] : null, translations[lang]);
  }

  // Gallery images click handler
  var galleryItems = document.querySelectorAll('.gallery-item');
  galleryItems.forEach(function(item, index) {
    item.addEventListener('click', function() {
      const img = item.querySelector('img');
      const src = img.getAttribute('src');
      const translationKey = imageTranslationKeys[src] || 'gallery.modal_default';
      const translatedContent = getTranslation(translationKey);
      
      modal.style.display = "flex";
      modalImg.src = src;
      modalImg.alt = img.alt;
      modalTitle.textContent = translatedContent.title;
      modalDescription.textContent = translatedContent.desc;
      modalDescription.style.display = "block";
      
      // Add navigation for gallery
      addGalleryNavigation(galleryItems, index);
    });
  });

  // Destination card images click handler
  var destinationImages = document.querySelectorAll('.destination-card img');
  destinationImages.forEach(function(img) {
    img.addEventListener('click', function() {
      var card = img.closest('.destination-card');
      var title = card.querySelector('h3').textContent;
      var description = card.querySelector('.card-content p').textContent;
      
      modal.style.display = "flex";
      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTitle.textContent = title;
      modalDescription.textContent = description;
      modalDescription.style.display = "block";
    });
  });

  // Add gallery navigation
  function addGalleryNavigation(images, currentIndex) {
    // Remove existing navigation if any
    var existingNav = document.querySelector('.gallery-nav');
    if (existingNav) {
      existingNav.remove();
    }

    var nav = document.createElement('div');
    nav.className = 'gallery-nav';
    nav.innerHTML = `
      <button id="prev-img" ${currentIndex === 0 ? 'disabled' : ''}>‹</button>
      <span id="img-counter">${currentIndex + 1} / ${images.length}</span>
      <button id="next-img" ${currentIndex === images.length - 1 ? 'disabled' : ''}>›</button>
    `;
    
    modal.appendChild(nav);

    // Navigation event listeners
    document.getElementById('prev-img').addEventListener('click', function() {
      const prevIndex = currentIndex - 1;
      if (currentIndex > 0) {
        images[prevIndex].querySelector('img').click(); // Trigger click on the image inside the figure
      }
    });

    document.getElementById('next-img').addEventListener('click', function() {
      const nextIndex = currentIndex + 1;
      if (currentIndex < images.length - 1) {
        images[nextIndex].querySelector('img').click(); // Trigger click on the image inside the figure
      }
    });
  }

  // Close modal handlers
  if (modalClose) {
    modalClose.addEventListener('click', function() {
      modal.style.display = "none";
      var nav = document.querySelector('.gallery-nav');
      if (nav) nav.remove();
    });
  }

  modal.addEventListener('click', function(event) {
    if (event.target == modal) {
      modal.style.display = "none";
      var nav = document.querySelector('.gallery-nav');
      if (nav) nav.remove();
    }
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === "Escape" && modal.style.display === "flex") {
      modal.style.display = "none";
      var nav = document.querySelector('.gallery-nav');
      if (nav) nav.remove();
    }
  });
});
