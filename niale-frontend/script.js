document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const nav = document.querySelector('nav');
    
    mobileMenuBtn.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  
    // Filter functionality for collections page
    if (document.querySelector('.filter-section')) {
      const applyFiltersBtn = document.getElementById('apply-filters');
      const resetFiltersBtn = document.getElementById('reset-filters');
      const resetFiltersEmptyBtn = document.getElementById('reset-filters-empty');
      const productCards = document.querySelectorAll('.product-grid .card');
      const emptyState = document.querySelector('.empty-state');
      
      function filterProducts() {
        const categoryFilter = document.getElementById('category-filter').value;
        const priceMin = parseInt(document.getElementById('price-min').value) || 0;
        const priceMax = parseInt(document.getElementById('price-max').value) || Infinity;
        const ratingFilter = parseInt(document.getElementById('rating-filter').value) || 0;
        
        let visibleProducts = 0;
        
        // Show loading overlay
        const overlay = document.createElement('div');
        overlay.className = 'loading-overlay';
        overlay.innerHTML = '<div class="spinner"></div>';
        document.body.appendChild(overlay);
        overlay.style.display = 'flex';
        
        // Simulate loading delay
        setTimeout(() => {
          productCards.forEach(card => {
            const category = card.dataset.category;
            const price = parseInt(card.dataset.price);
            const rating = parseFloat(card.dataset.rating);
            
            const categoryMatch = categoryFilter === 'all' || category === categoryFilter;
            const priceMatch = price >= priceMin && price <= priceMax;
            const ratingMatch = rating >= ratingFilter;
            
            if (categoryMatch && priceMatch && ratingMatch) {
              card.style.display = 'block';
              visibleProducts++;
            } else {
              card.style.display = 'none';
            }
          });
          
          // Show empty state if no products match
          if (visibleProducts === 0) {
            emptyState.style.display = 'block';
          } else {
            emptyState.style.display = 'none';
          }
          
          // Hide loading overlay
          document.body.removeChild(overlay);
          
          // Scroll to results
          window.scrollTo({
            top: document.querySelector('.product-grid').offsetTop - 100,
            behavior: 'smooth'
          });
        }, 500);
      }
      
      function resetFilters() {
        document.getElementById('category-filter').value = 'all';
        document.getElementById('price-min').value = '';
        document.getElementById('price-max').value = '';
        document.getElementById('rating-filter').value = '0';
        
        filterProducts();
      }
      
      applyFiltersBtn.addEventListener('click', filterProducts);
      resetFiltersBtn.addEventListener('click', resetFilters);
      
      if (resetFiltersEmptyBtn) {
        resetFiltersEmptyBtn.addEventListener('click', resetFilters);
      }
      
      // Check for URL parameters on collections page
      const urlParams = new URLSearchParams(window.location.search);
      const categoryParam = urlParams.get('category');
      
      if (categoryParam) {
        document.getElementById('category-filter').value = categoryParam;
        filterProducts();
      }
    }
    
    // Cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;
    
    addToCartButtons.forEach(button => {
      button.addEventListener('click', function() {
        cartItems++;
        cartCount.textContent = cartItems;
        
        // Add animation
        button.textContent = 'Added!';
        button.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
          button.textContent = 'Add to Cart';
          button.style.backgroundColor = '';
        }, 2000);
      });
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          window.scrollTo({
            top: targetElement.offsetTop - 80,
            behavior: 'smooth'
          });
          
          // Close mobile menu if open
          if (nav.classList.contains('active')) {
            nav.classList.remove('active');
          }
        }
      });
    });
  });