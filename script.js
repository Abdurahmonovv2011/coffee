// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  // Close menu when nav link is clicked
  const navLinks = navMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

// Load theme preference from localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  document.body.classList.add('dark-mode');
  if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
} else {
  if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
}

// Toggle theme on button click
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    const isDarkMode = document.body.classList.contains('dark-mode');
    if (isDarkMode) {
      localStorage.setItem('theme', 'dark');
      themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
      localStorage.setItem('theme', 'light');
      themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
  });
}

// Modal Controls
const openModal = document.getElementById('open-modal');
const closeModal = document.getElementById('close-modal');
const modalOverlay = document.getElementById('modal-overlay');

if (openModal) {
  openModal.addEventListener('click', () => {
    if (modalOverlay) {
      modalOverlay.classList.add('active');
    }
  });
}

if (closeModal) {
  closeModal.addEventListener('click', () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

if (modalOverlay) {
  modalOverlay.addEventListener('click', (event) => {
    if (event.target === modalOverlay) {
      modalOverlay.classList.remove('active');
    }
  });
}

// Option Button Selection
const optionButtons = document.querySelectorAll('.option-btn');

optionButtons.forEach(button => {
  button.addEventListener('click', function() {
    // Find the parent option group
    const optionGroup = this.closest('.option-group');
    
    // Remove active class from all buttons in this group
    const siblingsInGroup = optionGroup.querySelectorAll('.option-btn');
    siblingsInGroup.forEach(btn => {
      btn.classList.remove('active');
    });
    
    // Add active class to clicked button
    this.classList.add('active');
    
    // Update price if price display exists
    updatePrice();
  });
});

// Price Calculation
function updatePrice() {
  const priceDisplay = document.getElementById('price');
  const summaryText = document.getElementById('summary-text');
  
  if (!priceDisplay) return;

  // Base prices
  const prices = {
    '250g': 14.30,
    '500g': 16.50,
    '1kg': 18.99
  };

  // Get selected size
  let selectedSize = '250g';
  const sizeButtons = document.querySelectorAll('[data-option="250g"], [data-option="500g"], [data-option="1kg"]');
  
  sizeButtons.forEach(btn => {
    if (btn.classList.contains('active')) {
      selectedSize = btn.textContent.trim();
    }
  });

  // Get selected options
  const selectedOptions = [];
  const optionGroups = document.querySelectorAll('.option-group');
  
  optionGroups.forEach(group => {
    const activeBtn = group.querySelector('.option-btn.active');
    if (activeBtn) {
      const option = activeBtn.textContent.trim();
      selectedOptions.push(option);
    }
  });

  // Calculate base price based on size
  let basePrice = prices[selectedSize] || 14.30;
  
  // Get delivery frequency multiplier
  let frequency = 1;
  const frequencyBtns = Array.from(document.querySelectorAll('.option-btn')).filter(btn => 
    btn.textContent.includes('Every')
  );
  
  frequencyBtns.forEach(btn => {
    if (btn.classList.contains('active')) {
      const text = btn.textContent.trim();
      if (text.includes('Every week')) frequency = 4.3; // ~4.3 weeks per month
      else if (text.includes('Every 2 weeks')) frequency = 2.15;
      else if (text.includes('Every month')) frequency = 1;
    }
  });

  // Calculate total (base price * frequency)
  const totalPrice = (basePrice * frequency).toFixed(2);
  
  // Update display
  priceDisplay.textContent = `$${totalPrice}`;
  
  // Update summary text if it exists
  if (summaryText && selectedOptions.length > 0) {
    summaryText.textContent = `You're selecting a ${selectedOptions.join(', ')}.`;
  }
}

// Initialize price on page load
document.addEventListener('DOMContentLoaded', () => {
  updatePrice();
});

// Form validation for subscribe modal
const orderForm = document.querySelector('.order-form');
if (orderForm) {
  const submitBtn = orderForm.querySelector('button[type="submit"]');
  
  if (submitBtn) {
    submitBtn.addEventListener('click', (e) => {
      e.preventDefault();
      
      const inputs = orderForm.querySelectorAll('input');
      let isValid = true;
      
      inputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = '#ff6b6b';
        } else {
          input.style.borderColor = '';
        }
      });
      
      if (isValid && modalOverlay) {
        alert('Order submitted successfully!');
        modalOverlay.classList.remove('active');
        orderForm.reset();
      }
    });
  }
}