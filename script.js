// ========================================
// RevoTap Landing Page Scripts
// ========================================

document.addEventListener('DOMContentLoaded', function() {
  initNavigation();
  initMobileMenu();
  initDemo();
  initBenefitCards();
  initCounters();
  initChart();
  initContactForm();
});

// ========================================
// Navigation
// ========================================

function initNavigation() {
  const nav = document.getElementById('nav');
  
  function handleScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleScroll);
  handleScroll();
}

// ========================================
// Mobile Menu
// ========================================

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const menu = document.getElementById('mobileMenu');
  
  btn.addEventListener('click', function() {
    btn.classList.toggle('active');
    menu.classList.toggle('active');
  });
  
  // Close menu when clicking a link
  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      btn.classList.remove('active');
      menu.classList.remove('active');
    });
  });
}

// ========================================
// Interactive Demo with Auto-play on Scroll
// ========================================

function initDemo() {
  const demoContainer = document.getElementById('demoContainer');
  const demoContent = document.getElementById('demoContent');
  const demoControls = document.getElementById('demoControls');
  const demoBtn = document.getElementById('demoBtn');
  
  let currentState = 'idle';
  let demoTimeout = null;
  let hasAutoPlayed = false;
  
  // Demo state templates
  const states = {
    idle: `
      <div class="demo-state">
        <div class="demo-state-icon idle">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
            <line x1="12" y1="18" x2="12.01" y2="18"></line>
          </svg>
        </div>
        <p>Przyłóż telefon do naklejki NFC</p>
      </div>
    `,
    scanning: `
      <div class="demo-state">
        <div class="scanning-rings">
          <div class="ring"></div>
          <div class="ring"></div>
          <div class="ring"></div>
          <div class="nfc-center">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M6 8.5a6 6 0 0 1 6-6M6 12a2 2 0 0 1 2-2M8 12a4 4 0 0 1 4-4M4 16.5a10 10 0 0 1 10-10" stroke-linecap="round"/>
              <circle cx="6" cy="18" r="2" fill="currentColor" stroke="none"/>
            </svg>
          </div>
        </div>
        <p>Skanowanie...</p>
      </div>
    `,
    redirect: `
      <div class="demo-state">
        <div class="demo-state-icon redirect-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23 4v6h-6"></path>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg>
        </div>
        <p>Przekierowanie do Google...</p>
      </div>
    `,
    success: `
      <div class="demo-state">
        <div class="success-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <p class="success-text">+1 nowa opinia</p>
        <div class="stars success-stars">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
        </div>
      </div>
    `
  };
  
  function setState(state) {
    currentState = state;
    demoContent.innerHTML = states[state];
    updateButton();
  }
  
  function updateButton() {
    if (currentState === 'idle') {
      demoBtn.innerHTML = `
        <svg class="nfc-icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <path d="M6 8.5a6 6 0 0 1 6-6M6 12a2 2 0 0 1 2-2M8 12a4 4 0 0 1 4-4M4 16.5a10 10 0 0 1 10-10" stroke-linecap="round"/>
          <circle cx="6" cy="18" r="2" fill="currentColor" stroke="none"/>
        </svg>
        <span>Zasymuluj skan NFC</span>
      `;
      demoBtn.className = 'btn btn-primary btn-lg';
      demoBtn.style.display = 'inline-flex';
    } else if (currentState === 'success') {
      demoBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M23 4v6h-6"></path>
          <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
        </svg>
        <span>Powtórz animację</span>
      `;
      demoBtn.className = 'btn btn-secondary btn-lg';
      demoBtn.style.display = 'inline-flex';
    } else {
      demoBtn.style.display = 'none';
    }
  }
  
  function runDemo() {
    // Clear any existing timeouts
    if (demoTimeout) clearTimeout(demoTimeout);
    
    setState('scanning');
    
    demoTimeout = setTimeout(() => {
      setState('redirect');
      
      demoTimeout = setTimeout(() => {
        setState('success');
      }, 1500);
    }, 1500);
  }
  
  function resetDemo() {
    if (demoTimeout) clearTimeout(demoTimeout);
    setState('idle');
  }
  
  // Button click handler
  demoBtn.addEventListener('click', function() {
    if (currentState === 'idle' || currentState === 'success') {
      runDemo();
    }
  });
  
  // Auto-play on scroll into view
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasAutoPlayed && currentState === 'idle') {
          hasAutoPlayed = true;
          // Small delay for better UX
          setTimeout(() => {
            runDemo();
          }, 500);
        }
      });
    },
    { threshold: 0.5 }
  );
  
  observer.observe(demoContainer);
  
  // Initialize with idle state
  setState('idle');
}

// ========================================
// Benefit Cards Animation
// ========================================

function initBenefitCards() {
  const cards = document.querySelectorAll('.benefit-card, .benefit-card-compact');
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, delay);
        }
      });
    },
    { threshold: 0.1 }
  );
  
  cards.forEach(card => observer.observe(card));
}

// ========================================
// Animated Counters
// ========================================

function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.counter);
          animateCounter(entry.target, target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target, duration = 2000) {
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const easeOut = 1 - Math.pow(1 - progress, 4);
    const value = Math.floor(easeOut * target);
    
    element.textContent = value;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

// ========================================
// Chart Animation
// ========================================

function initChart() {
  const chart = document.getElementById('chart');
  const bars = chart.querySelectorAll('.chart-bar');
  const statBars = document.querySelectorAll('.stat-bar-fill');
  
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Animate chart bars
          bars.forEach((bar, index) => {
            const height = bar.dataset.height;
            const fill = bar.querySelector('.chart-bar-fill');
            setTimeout(() => {
              fill.style.height = height + '%';
              bar.classList.add('animated');
            }, index * 100);
          });
          
          // Animate stat bars
          statBars.forEach(bar => {
            const width = bar.style.width;
            bar.style.setProperty('--target-width', width);
            bar.style.width = '0';
            setTimeout(() => {
              bar.classList.add('animated');
            }, 100);
          });
          
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );
  
  observer.observe(chart);
}

// ========================================
// Contact Form
// ========================================

function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show loading state
    submitBtn.classList.add('loading');
    submitBtn.disabled = true;
    
    // Simulate form submission
    setTimeout(() => {
      submitBtn.classList.remove('loading');
      submitBtn.classList.add('success');
      
      // Reset after success
      setTimeout(() => {
        submitBtn.classList.remove('success');
        submitBtn.disabled = false;
        form.reset();
      }, 3000);
    }, 1500);
  });
}

// ========================================
// Smooth Scroll for Safari
// ========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
