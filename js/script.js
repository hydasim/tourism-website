document.addEventListener('DOMContentLoaded', function() {
  // --- Preloader ---

// --- Preloader ---
const preloader = document.getElementById('preloader');
const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
  heroVideo.style.opacity = '1';

  heroVideo.muted = true;
  heroVideo.autoplay = true;
  heroVideo.loop = true;
  heroVideo.playsInline = true;

  const playVideo = () => {
    heroVideo.play().catch(error => {
      console.warn('Background video playback failed:', error);
    });
  };

  if (heroVideo.readyState >= 2) {
    playVideo();
  } else {
    heroVideo.addEventListener('canplay', playVideo, { once: true });
    heroVideo.load();
  }
}

function hidePreloader() {
  if (preloader) {
    preloader.classList.add('loaded');
  }
}

if (document.readyState === 'complete') {
  hidePreloader();
} else {
  window.addEventListener('load', hidePreloader, { once: true });
}


    // --- Constants ---
  const SCROLL_AMOUNT = 330; // Corresponds to the width of a destination card
  const SCROLL_THROTTLE_DELAY = 500;
  const AUTO_SCROLL_RESET_DELAY = 2000;
  const SCROLLER_ANIMATION_DURATION = '50s';

  // --- Theme Toggler ---
  const themeToggle = document.getElementById('theme-toggle');
  const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || (prefersDarkScheme.matches ? 'dark' : 'light');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);

    // Add animation class and remove it after the transition ends
    themeToggle.classList.add('spin');
    setTimeout(() => {
      // The transform is already part of the transition, so we just need to remove the class
      themeToggle.classList.remove('spin');
    }, 400); // Duration should be slightly longer than the CSS transition
  }

  // Set initial theme
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    setTheme(savedTheme);
  } else {
    setTheme(prefersDarkScheme.matches ? 'dark' : 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }

  // --- Language Switcher ---
  const languageSwitcher = document.getElementById('language-switcher');

  function setLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem('language', lang);
    languageSwitcher.value = lang;

    document.querySelectorAll('[data-i18n-key]').forEach(element => {
      const keyPath = element.getAttribute('data-i18n-key');
      // Resolve nested keys like "nav.home"
      const translation = keyPath.split('.').reduce((obj, key) => (obj && obj[key] !== 'undefined') ? obj[key] : null, translations[lang]);

      if (translation) {
        if (element.placeholder) {
          element.placeholder = translation;
        } else if (element.tagName === 'BUTTON' && element.classList.contains('details-button')) {
          // Only update 'Learn More' buttons, not 'Show Less'
          if (!element.classList.contains('open')) {
            element.textContent = translation;
          }
        } else {
          element.textContent = translation;
        }
      }
    });
  }

  function getTranslation(keyPath) {
    const lang = localStorage.getItem('language') || 'en';
    return keyPath.split('.').reduce((obj, key) => (obj && obj[key] !== 'undefined') ? obj[key] : null, translations[lang]);
  }
  // Set initial language
  const savedLanguage = localStorage.getItem('language') || 'en';
  setLanguage(savedLanguage);

  if (languageSwitcher) {
    languageSwitcher.addEventListener('change', (event) => {
      setLanguage(event.target.value);
    });
  }

  // --- Active Nav Link on Scroll ---
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const sections = Array.from(navLinks).map(link => {
    const sectionId = link.getAttribute('href');
    return document.querySelector(sectionId);
  }).filter(section => section !== null);

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { rootMargin: "-50% 0px -50% 0px" }); // Activates when section is in the middle of the viewport

  sections.forEach(section => {
    navObserver.observe(section);
  });

  // --- Animate elements on scroll ---
  const animatedElements = document.querySelectorAll('.about-text, .about-image, .gallery-item, .section-padding, .blog-card, .about-stats');
  const elementObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stagger gallery items
        if (entry.target.classList.contains('gallery-item')) {
          const delay = Array.from(animatedElements).indexOf(entry.target) % 6 * 100; // 6 items per row approx
          const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
          const index = galleryItems.indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 100}ms`;
        }
        if (entry.target.classList.contains('blog-card')) {
          const blogCards = Array.from(document.querySelectorAll('.blog-card'));
          const index = blogCards.indexOf(entry.target);
          entry.target.style.transitionDelay = `${index * 150}ms`;
        }
        // Animate numbers
        if (entry.target.classList.contains('about-stats')) {
          const statNumbers = entry.target.querySelectorAll('.stat-number');
          statNumbers.forEach(animateNumber);
        }
        elementObserver.unobserve(entry.target); // Stop observing once animated
      }
    });
  }, { threshold: 0.2 });


  animatedElements.forEach(el => {
    elementObserver.observe(el);
  });

  function animateNumber(element) {
    const target = +element.getAttribute('data-target');
    const duration = 2000; // 2 seconds
    const increment = target / (duration / 16); // Calculate increment per frame (approx 60fps)
    let current = 0;

    const updateCount = () => {
      current += increment;
      if (current < target) {
        element.innerText = Math.ceil(current).toLocaleString();
        requestAnimationFrame(updateCount);
      } else {
        element.innerText = target.toLocaleString() + '+'; // Add a '+' for effect
      }
    };

    updateCount();
  }


  // --- Infinite Scroller ---
  const destinationGrid = document.getElementById('destination-grid');
  const scrollerWrapper = document.querySelector('.scroller-wrapper');
  const scrollLeftBtn = document.querySelector('.scroll-button.scroll-left');
  const scrollRightBtn = document.querySelector('.scroll-button.scroll-right');

  if (destinationGrid && scrollerWrapper) {
    const originalCards = Array.from(destinationGrid.children);
    const cardCount = originalCards.length;
    let isAutoScrolling = true;
    let currentOffset = 0;
    const cardWidth = originalCards[0].offsetWidth + 30; // 30 is the gap
    const totalWidth = cardWidth * cardCount;

    // 1. Virtualize: Clone only a few cards needed for the loop illusion
    const cardsToClone = Math.ceil(scrollerWrapper.offsetWidth / cardWidth);
    for (let i = 0; i < cardsToClone && i < cardCount; i++) {
      const clone = originalCards[i].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      destinationGrid.appendChild(clone);
    }

    // 2. Use a single, continuous animation
    destinationGrid.style.animation = `infiniteScroll ${SCROLLER_ANIMATION_DURATION} linear infinite`;

    function scrollManually(direction) {
      isAutoScrolling = false;
      destinationGrid.style.animationPlayState = 'paused';

      // Calculate new offset
      currentOffset += direction === 'right' ? -cardWidth : cardWidth;

      // Apply smooth transition
      destinationGrid.style.transition = 'transform 0.5s ease';
      destinationGrid.style.transform = `translateX(${currentOffset}px)`;

      // Reset position without animation to create infinite loop
      if (Math.abs(currentOffset) >= totalWidth) {
        // After transition ends, jump back to the start
        setTimeout(() => {
          destinationGrid.style.transition = 'none';
          currentOffset = currentOffset % totalWidth;
          destinationGrid.style.transform = `translateX(${currentOffset}px)`;
        }, 500); // Must match transition duration
      }

      // Resume auto-scrolling after a delay
      setTimeout(() => {
        isAutoScrolling = true;
        // To resume smoothly, we need to restart the animation from the current position
        // For simplicity, we just restart it. A more complex solution could calculate the offset.
        destinationGrid.style.transition = 'none';
        destinationGrid.style.animation = 'none'; // Reset animation
        setTimeout(() => {
          // Recalculate transform based on animation and restart
          destinationGrid.style.animation = `infiniteScroll ${SCROLLER_ANIMATION_DURATION} linear infinite`;
          destinationGrid.style.transform = ''; // Let animation take over
        }, 20);
      }, AUTO_SCROLL_RESET_DELAY);
    }

    scrollLeftBtn.addEventListener('click', () => scrollManually('left'));
    scrollRightBtn.addEventListener('click', () => scrollManually('right'));

    // Pause animation when not visible (good for performance)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const isVisible = entry.isIntersecting;
        if (isAutoScrolling) {
          destinationGrid.style.animationPlayState = isVisible ? 'running' : 'paused';
        }
      });
    }, { threshold: 0.1 });

    observer.observe(scrollerWrapper);

    // Pause on hover
    scrollerWrapper.addEventListener('mouseenter', () => {
      if (isAutoScrolling) destinationGrid.style.animationPlayState = 'paused';
    });
    scrollerWrapper.addEventListener('mouseleave', () => {
      if (isAutoScrolling) destinationGrid.style.animationPlayState = 'running';
    });
  }

  // --- Details Toggle (Accordion) ---
  document.querySelectorAll('.details-button').forEach(button => {
    button.addEventListener('click', function() {
      const targetId = this.getAttribute('data-target');
      const details = document.querySelector(targetId);
      if (!details) return;
      const isOpen = details.style.maxHeight && details.style.maxHeight !== "0px";
      details.style.maxHeight = isOpen ? "0" : `${details.scrollHeight}px`;
      details.style.padding = isOpen ? "0 25px 0" : "0 25px 25px";
      this.classList.toggle('open', !isOpen);
      details.setAttribute('aria-hidden', isOpen ? 'true' : 'false');
      this.textContent = isOpen ? getTranslation('destinations.learn_more') : getTranslation('destinations.show_less');
    });
  });

  // --- Star Rating ---
  const stars = document.querySelectorAll('.star-rating label');
  const ratingText = document.getElementById('rating-text');

  stars.forEach(star => {
    const rating = star.getAttribute('data-rating');
    star.addEventListener('click', function() {
      ratingText.textContent = getTranslation(`rating_texts.${rating}`);
    });
    star.addEventListener('mouseenter', function() {
      ratingText.textContent = getTranslation(`rating_texts.${rating}`);
    });
  });

  // --- Review Form ---
  const reviewForm = document.getElementById('review-form');
  if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const commentInput = document.getElementById('comment');
      const rating = document.querySelector('input[name="rating"]:checked');

      // Clear previous errors
      [nameInput, commentInput, document.getElementById('star-rating')].forEach(el => el.removeAttribute('aria-invalid'));

      let isValid = true;
      if (!nameInput.value.trim()) {
        nameInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      }
      if (!commentInput.value.trim()) {
        commentInput.setAttribute('aria-invalid', 'true');
        isValid = false;
      }
      if (!rating) {
        document.getElementById('star-rating').setAttribute('aria-invalid', 'true');
        isValid = false;
      }

      if (!isValid) {
        showNotificationModal('Please fill out all required fields (Name, Rating, and Comment).', 'error', 'Incomplete Form');
        return;
      }

      addReview(nameInput.value, rating.value, commentInput.value);
      reviewForm.reset();
      ratingText.textContent = getTranslation('rating_texts.select');
    });
  }

  function addReview(name, rating, comment, customDate = null) {
    const reviewsList = document.getElementById('reviews-list');
    const reviewCard = document.createElement('div');
    reviewCard.className = 'review-card';
    const stars = '★'.repeat(rating) + '☆'.repeat(5 - rating);
    const date = customDate ? new Date(customDate).toLocaleDateString() : new Date().toLocaleDateString();
    reviewCard.innerHTML = `
      <h4>${name}</h4>
      <p>${stars} (${rating}/5)</p>
      <p>${comment}</p>
      <small>${date}</small>
    `;
    reviewsList.insertBefore(reviewCard, reviewsList.firstChild);
  }

  // --- Chatbot ---
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatWindow = document.getElementById('chat-window');
  const chatClose = document.getElementById('chat-close');
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const faqButtons = document.getElementById('faq-buttons');

  if (chatbotToggle) {
    chatbotToggle.addEventListener('click', function() {
      const isHidden = chatWindow.classList.contains('hidden');
      chatWindow.classList.toggle('hidden', !isHidden);
      chatbotToggle.setAttribute('aria-expanded', isHidden ? 'true' : 'false');
      if (isHidden) chatInput.focus();
    });
  }

  if (chatClose) {
    chatClose.addEventListener('click', function() {
      chatWindow.classList.add('hidden');
      chatbotToggle.setAttribute('aria-expanded', 'false');
    });
  }

  // FAQ Database
  const faqDatabase = [
    {
      keyword: 'best time',
      question: 'When is the best time to visit India?',
      answer: 'The best time to visit India is from October to March, when the weather is pleasant across most regions. Avoid summer (April-June) due to heat, and monsoon (July-September) for flooding risks. For Himalayas like Ladakh, May-September is ideal.'
    },
    {
      keyword: 'visa',
      question: 'How do I get a visa for India?',
      answer: 'Most tourists need an e-Visa, applied online via evisa.gov.in. Requirements vary by nationality—US/UK/EU citizens can get 30-day or 1-year options. Apply at least 4 days in advance. Check the official portal for details.'
    },
    {
      keyword: 'transport',
      question: 'What are the transport options in India?',
      answer: 'India offers trains (book via IRCTC), flights (IndiGo, Air India), buses (state-run), and rideshares like Uber/Ola. Cities have metros and auto-rickshaws. Use apps like RailYatri for train schedules.'
    },
    {
      keyword: 'safety',
      question: 'Is India safe for travelers?',
      answer: 'India is generally safe, but stay vigilant in crowds. Use reputable taxis, avoid walking alone at night, and respect local customs. Women travelers: dress modestly and consider group tours. Register with your embassy.'
    },
    {
      keyword: 'pack',
      question: 'What should I pack for India?',
      answer: 'Pack light cotton clothes, comfortable shoes, sunscreen, insect repellent, and a reusable water bottle with filter. Bring adapters (Type C/D/M plugs), medications, and modest attire for temples. Layers for varying climates!'
    },
    {
      keyword: 'food',
      question: 'What food should I try in India?',
      answer: 'Try street food like chaat and dosa at busy stalls for hygiene. Vegetarian options are world-class! Drink bottled water, avoid ice in rural areas. Must-try: butter chicken, biryani, and masala chai.'
    },
    {
      keyword: 'top destinations',
      question: 'What are the top destinations in India?',
      answer: 'Top picks: Taj Mahal (Agra), Jaipur’s forts, Kerala backwaters, Varanasi ghats, Goa beaches, Ladakh adventures, and Hyderabad’s Charminar. Start with the Golden Triangle (Delhi-Agra-Jaipur) for first-timers!'
    },
    {
      keyword: 'budget',
      question: 'How much should I budget for India?',
      answer: 'Daily budget: ₹2000-5000 ($25-60) for mid-range (hostels, street food, trains). Luxury: ₹10,000+ ($120+). Save with trains and homestays. Use apps like MakeMyTrip for deals.'
    },
    {
      keyword: 'covid',
      question: 'Are there COVID restrictions in India?',
      answer: 'As of 2025, no major restrictions, but check updates. Vaccination proof may be required for some sites. Wear masks in crowds and follow local guidelines.'
    },
    {
      keyword: 'language',
      question: 'What languages are spoken in India?',
      answer: 'Hindi and English are widely spoken, but regional languages vary. Download Google Translate offline. Locals appreciate polite ‘Namaste’ greetings.'
    },
    {
      keyword: 'itinerary',
      question: 'Can you suggest an itinerary for India?',
      answer: 'For a 10-day trip: Days 1-3 Delhi/Agra (Taj Mahal), 4-6 Jaipur, 7-10 Kerala or Goa. Share your interests (adventure, culture, beaches) for a custom plan!'
    }
  ];

  // Initialize Chatbot with Welcome Message and FAQ Buttons
  addBotMessage("👋 Hi! I'm your AI travel assistant for India. Ask me anything about planning your trip, or try these common questions:");
  faqDatabase.forEach(faq => {
    const button = document.createElement('button');
    button.className = 'quick-action-btn';
    button.textContent = faq.question;
    button.addEventListener('click', () => {
      // Send the button's question to the AI
      chatInput.value = faq.question;
      sendMessage();
    });
    faqButtons.appendChild(button);
  });

  async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    addUserMessage(message);
    chatInput.value = "";

    const typingIndicator = addTypingIndicator();

    try {
      const response = await fetch('/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: message }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok.');
      }

      const data = await response.json();
      removeTypingIndicator(typingIndicator);
      addBotMessage(data.reply);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      removeTypingIndicator(typingIndicator);
      addBotMessage("I'm having trouble connecting to my brain right now. Please try again in a moment.");
    }
  }

  function addUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user';
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  function addBotMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot';
    messageDiv.textContent = text;
    chatMessages.appendChild(messageDiv);
    scrollToBottom();
  }

  function addTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot typing-indicator';
    typingDiv.innerHTML = '<span>●</span><span>●</span><span>●</span>';
    chatMessages.appendChild(typingDiv);
    scrollToBottom();
    return typingDiv;
  }

  function removeTypingIndicator(typingDiv) {
    if (typingDiv && typingDiv.parentNode) {
      typingDiv.parentNode.removeChild(typingDiv);
    }
  }

  function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  chatInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
  });

  // --- Search Functionality ---
  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');
  const destinationCards = document.querySelectorAll('.destination-card');

  function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    if (searchTerm !== '') {
      // The scroller is paused automatically by the logic in handleSearch
      destinationGrid.style.transform = 'translateX(0)'; // Reset position for search results
      destinationGrid.style.animation = 'none'; // Stop animation during search
    }

    destinationCards.forEach(card => {
      const cardText = (card.innerText || card.textContent).toLowerCase();
      card.style.display = cardText.includes(searchTerm) ? 'flex' : 'none';
    });
  }

  function showSearchResults(searchTerm) {
    const visibleCards = Array.from(destinationCards).filter(card => card.style.display !== 'none');
    const existingMessage = document.querySelector('.search-message');
    if (existingMessage) existingMessage.remove();

    if (visibleCards.length === 0 && searchTerm !== '') {
      const message = document.createElement('div');
      message.className = 'search-message';
      message.innerHTML = `
        <div style="text-align: center; padding: 40px; color: #666;">
          <h3>No destinations found</h3>
          <p>Try searching for "Taj Mahal", "Jaipur", "Kerala", or other destinations.</p>
        </div>
      `;
      destinationGrid.appendChild(message);
    }
  }

  if (searchInput) {
    const handleSearch = () => {
      if (searchInput.value.trim() === '') {
        destinationCards.forEach(card => {
          card.style.display = 'flex';
        });
        const existingMessage = document.querySelector('.search-message');
        if (existingMessage) {
          existingMessage.remove();
        }

        if (!isAutoScrolling) {
          isAutoScrolling = true;
          destinationGrid.style.animation = `infiniteScroll ${SCROLLER_ANIMATION_DURATION} linear infinite`;
        }
      } else {
        performSearch();
      }
    };

    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('keypress', (e) => e.key === 'Enter' && handleSearch());
    if (searchButton) {
      searchButton.addEventListener('click', handleSearch);
    }
  }

  // Add sample reviews
  function addSampleReviews() {
    const reviewsList = document.getElementById('reviews-list');
    if (!reviewsList || reviewsList.children.length > 0) return;

    const sampleReviews = [
      { key: 'reviews.sample1', rating: 5, date: '2025-01-15' },
      { key: 'reviews.sample2', rating: 4, date: '2025-01-10' },
      { key: 'reviews.sample3', rating: 5, date: '2025-01-08' }
    ];

    sampleReviews.forEach(review => {
      const translation = getTranslation(review.key);
      if (translation) {
        addReview(translation.name, review.rating, translation.comment, review.date);
      }
    });
  }

  addSampleReviews();

  // --- Scroll to Top Button ---
  const scrollToTopBtn = document.getElementById('scroll-to-top');

  window.addEventListener('scroll', () => {
    // Show button if user has scrolled down more than the height of the viewport
    if (window.scrollY > window.innerHeight) {
      scrollToTopBtn.classList.add('visible');
    } else {
      scrollToTopBtn.classList.remove('visible');
    }
  });

  scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // --- Custom Cursor ---
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorOutline = document.querySelector('.cursor-outline');

  window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: 'forwards' });

    // Make cursor visible once it moves
    cursorDot.style.opacity = '1';
    cursorOutline.style.opacity = '1';
  });

  document.querySelectorAll('a, button, .star-rating label, .gallery-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOutline.classList.add('grow');
    });
    el.addEventListener('mouseleave', () => {
      cursorOutline.classList.remove('grow');
    });
  });

  // --- Gallery Load More ---
  const loadMoreBtn = document.getElementById('load-more-gallery');
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      const hiddenItems = document.querySelectorAll('.hidden-gallery-item');
      hiddenItems.forEach(item => {
        item.style.display = 'block';
        // We add the visible class to trigger the animation
        setTimeout(() => item.classList.add('visible'), 10);
      });
      // Hide the button after loading
      loadMoreBtn.style.display = 'none';
    });
  }

  // --- Interactive Map with Leaflet.js ---
  if (typeof L !== 'undefined') {
    const map = L.map('interactive-map').setView([22.5, 82.0], 5); // Centered on India

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    const mapDestinations = [
      { id: 'taj', name: 'Taj Mahal', coords: [27.1751, 78.0421], desc: 'Agra, Uttar Pradesh' },
      { id: 'jaipur', name: 'Jaipur', coords: [26.9124, 75.7873], desc: 'The Pink City, Rajasthan' },
      { id: 'kerala', name: 'Kerala Backwaters', coords: [9.9312, 76.2673], desc: 'Alleppey, Kerala' },
      { id: 'varanasi', name: 'Varanasi', coords: [25.3176, 82.9739], desc: 'Spiritual Capital, Uttar Pradesh' },
      { id: 'goa', name: 'Goa', coords: [15.2993, 74.1240], desc: 'Coastal Paradise' },
      { id: 'ladakh', name: 'Ladakh', coords: [34.1526, 77.5771], desc: 'Himalayan Adventure' },
      { id: 'hyderabad', name: 'Hyderabad', coords: [17.3850, 78.4867], desc: 'City of Pearls' },
      { id: 'jharkhand', name: 'Jharkhand', coords: [23.3441, 85.3096], desc: 'Land of Forests' },
      { id: 'mumbai', name: 'Mumbai', coords: [19.0760, 72.8777], desc: 'The City of Dreams' },
      { id: 'rishikesh', name: 'Rishikesh', coords: [30.0869, 78.2676], desc: 'Yoga Capital of the World' }
    ];

    const customIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41]
    });

    mapDestinations.forEach(dest => {
      const marker = L.marker(dest.coords, { icon: customIcon }).addTo(map);
      marker.bindPopup(`<b>${dest.name}</b><br>${dest.desc}`);

      marker.on('click', () => {
        const cardTitleElement = document.querySelector(`[data-i18n-key="cards.${dest.id}.title"]`);
        if (cardTitleElement) {
          const card = cardTitleElement.closest('.destination-card');
          if (card) {
            // Scroll to the destinations section to make the card visible
            document.getElementById('destinations').scrollIntoView({ behavior: 'smooth', block: 'start' });

            // Find the details button and click it if details are not already open
            const detailsButton = card.querySelector('.details-button');
            const detailsContent = document.querySelector(detailsButton.getAttribute('data-target'));
            const isDetailsOpen = detailsContent.style.maxHeight && detailsContent.style.maxHeight !== "0px";

            if (detailsButton && !isDetailsOpen) {
              detailsButton.click();
            }
          }
        }
      });
    });
  }

  // --- Social Sharing for Blog Posts ---
  function setupSocialSharing() {
    const shareContainer = document.querySelector('.article-share');
    if (!shareContainer) return;

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(document.title);

    const twitterBtn = shareContainer.querySelector('.share-btn.twitter');
    const facebookBtn = shareContainer.querySelector('.share-btn.facebook');
    const linkedinBtn = shareContainer.querySelector('.share-btn.linkedin');
    const copyLinkBtn = shareContainer.querySelector('.share-btn.copy-link');

    if (twitterBtn) {
      twitterBtn.href = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
    }
    if (facebookBtn) {
      facebookBtn.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
    }
    if (linkedinBtn) {
      linkedinBtn.href = `https://www.linkedin.com/shareArticle?mini=true&url=${pageUrl}&title=${pageTitle}`;
    }
    if (copyLinkBtn) {
      copyLinkBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
          showNotificationModal('Link copied to clipboard!', 'success', 'Copied!');
        }).catch(err => {
          console.error('Failed to copy link: ', err);
        });
      });
    }
  }
  setupSocialSharing();

  // --- Razorpay Payment Integration ---
  const bookingForm = document.getElementById('booking-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const bookBtn = document.getElementById('book-consultation-btn');
      const name = document.getElementById('booking-name').value.trim();
      const email = document.getElementById('booking-email').value.trim();

      if (!name || !email) {
        showNotificationModal('Please fill in your name and email.', 'error', 'Incomplete Form');
        return;
      }

      // Show loading state
      const originalButtonText = bookBtn.innerHTML;
      bookBtn.innerHTML = `<span class="spinner" style="width: 20px; height: 20px; border-width: 3px; display: inline-block;"></span>`;
      bookBtn.disabled = true;

      try {
        // 0. Fetch Razorpay Key
        const keyResponse = await fetch('/get-razorpay-key');
        const keyData = await keyResponse.json();

        // 1. Create Order on the server
        const orderResponse = await fetch('/create-order', { method: 'POST' });
        const orderData = await orderResponse.json();

        // 2. Open Razorpay Checkout
        const options = {
          key: keyData.keyId,
          amount: orderData.amount,
          currency: orderData.currency,
          name: "NomadNivaas",
          description: "Travel Consultation",
          order_id: orderData.orderId,
          handler: async function (response) {
            // 3. Verify Payment on the server
            const verificationResponse = await fetch('/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const result = await verificationResponse.json();
            if (result.status === 'success') {
              showNotificationModal('Payment successful! We will contact you shortly.', 'success', 'Thank You!');
            } else {
              showNotificationModal('Payment verification failed. Please contact support.', 'error', 'Payment Failed');
            }
          },
          prefill: { name: name, email: email },
          theme: { color: "#ff9800" }
        };
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', function (response){
          showNotificationModal(response.error.description, 'error', 'Payment Failed');
        });
        rzp.open();
      } catch (error) {
        console.error('Payment failed:', error);
        showNotificationModal('Could not initiate payment. Please try again.', 'error', 'Error');
      } finally {
        // Restore button state
        bookBtn.innerHTML = originalButtonText;
        bookBtn.disabled = false;
      }
    });
  }

  // --- Newsletter Signup ---
  const newsletterForm = document.getElementById('newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletter-email');
      if (emailInput.value.trim() && emailInput.checkValidity()) {
        showNotificationModal('Thank you for subscribing to our newsletter!', 'success', 'Subscribed!');
        emailInput.value = '';
      } else {
        showNotificationModal('Please enter a valid email address.', 'error', 'Invalid Email');
      }
    });
  }

  // --- Travel Personality Quiz ---
  const quizContainer = document.getElementById('travel-quiz');
  if (quizContainer) {
    const questions = quizContainer.querySelectorAll('.quiz-question');
    const options = quizContainer.querySelectorAll('.quiz-option');
    const resultContainer = document.getElementById('quiz-result');
    const questionsContainer = document.getElementById('quiz-questions');
    let currentQuestion = 1;
    let scores = { adventure: 0, culture: 0, nature: 0, relax: 0, spiritual: 0, mountains: 0, beaches: 0 };

    options.forEach(option => {
      option.addEventListener('click', () => {
        const answer = option.dataset.answer;
        scores[answer]++;

        // Move to the next question or show result
        const currentQuestionEl = quizContainer.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
        currentQuestionEl.classList.remove('active');

        currentQuestion++;

        if (currentQuestion > questions.length) {
          showQuizResult();
        } else {
          const nextQuestionEl = quizContainer.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
          nextQuestionEl.classList.add('active');
        }
      });
    });

    function showQuizResult() {
      let resultType = 'jaipur'; // Default

      if (scores.adventure > 0 && scores.mountains > 0) resultType = 'ladakh';
      else if (scores.adventure > 0) resultType = 'rishikesh';
      else if (scores.relax > 0 && scores.beaches > 0) resultType = 'goa';
      else if (scores.relax > 0 && scores.nature > 0) resultType = 'kerala';
      else if (scores.spiritual > 0) resultType = 'varanasi';
      else if (scores.culture > 0) resultType = 'jaipur';
      else if (scores.nature > 0) resultType = 'jharkhand';
      else resultType = 'taj'; // Fallback

      const resultTranslations = getTranslation(`quiz.results.${resultType}`);

      resultContainer.innerHTML = `
        <h3 data-i18n-key="quiz.results.your_type_is">${getTranslation('quiz.results.your_type_is')}</h3>
        <h4 data-i18n-key="quiz.results.${resultType}.type">${resultTranslations.type}</h4>
        <p data-i18n-key="quiz.results.${resultType}.desc">${resultTranslations.desc}</p>
        <a href="#destinations" class="cta-button" data-i18n-key="quiz.results.explore_button">${getTranslation('quiz.results.explore_button')}</a>
        <button class="quiz-restart-btn" data-i18n-key="quiz.results.restart_button">${getTranslation('quiz.results.restart_button')}</button>
      `;

      questionsContainer.classList.add('hidden');
      resultContainer.classList.remove('hidden');

      // Add event listener for the new restart button
      resultContainer.querySelector('.quiz-restart-btn').addEventListener('click', restartQuiz);

      // Pause the destination scroller and center it to prevent layout shifts
      const destinationGrid = document.getElementById('destination-grid');
      if (destinationGrid) {
        destinationGrid.style.animationPlayState = 'paused';
      }

      // Scroll to the specific card
      const cardTitleElement = document.querySelector(`[data-i18n-key="cards.${resultType}.title"]`);
      if (cardTitleElement) {
          const card = cardTitleElement.closest('.destination-card');
          if (card) {
              card.scrollIntoView({ behavior: 'smooth', block: 'center' });
              // Add a temporary highlight
              card.style.transition = 'box-shadow 0.3s ease';
              card.style.boxShadow = '0 0 0 4px var(--primary-color), 0 12px 28px rgba(0,0,0,0.25)';
              setTimeout(() => {
                  card.style.boxShadow = ''; // Reset shadow
              }, 3000);
          }
      }
    }

    function restartQuiz() {
      scores = { adventure: 0, culture: 0, nature: 0, relax: 0, spiritual: 0, mountains: 0, beaches: 0 };
      currentQuestion = 1;
      resultContainer.classList.add('hidden');
      questionsContainer.classList.remove('hidden');
      questions.forEach(q => q.classList.remove('active'));
      quizContainer.querySelector('.quiz-question[data-question="1"]').classList.add('active');

      // Resume the destination scroller animation
      const destinationGrid = document.getElementById('destination-grid');
      if (destinationGrid) {
        destinationGrid.style.animationPlayState = 'running';
      }
    }
  }

  // --- Notification Modal ---
  const notificationModal = document.getElementById('notification-modal');
  const notificationIcon = document.getElementById('notification-icon');
  const notificationTitle = document.getElementById('notification-title');
  const notificationMessage = document.getElementById('notification-message');
  const notificationCloseBtn = document.getElementById('notification-close-btn');

  function showNotificationModal(message, type = 'info', title = 'Notification') {
    notificationMessage.textContent = message;
    notificationTitle.textContent = title;

    // Set icon based on type
    notificationModal.className = 'notification-modal'; // Reset classes
    notificationModal.classList.add(type);
    notificationIcon.innerHTML = type === 'success' ? '✓' : (type === 'error' ? '✖' : 'ℹ');

    notificationModal.classList.add('visible');
  }

  function closeNotificationModal() {
    notificationModal.classList.remove('visible');
  }

  if (notificationCloseBtn) {
    notificationCloseBtn.addEventListener('click', closeNotificationModal);
  }
  if (notificationModal) {
    notificationModal.addEventListener('click', (e) => {
      if (e.target === notificationModal) {
        closeNotificationModal();
      }
    });
  }
});
