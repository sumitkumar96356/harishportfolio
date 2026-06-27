/**
 * HARISH CHAND MAURYA - Accounts Executive Portfolio
 * VANILLA JS INTERACTION ENGINE
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileMenu();
  initRoleRotator();
  initScrollAnimations();
  initStatsCounters();
  initProgressRings();
  initTimelineAccordion();
  initActiveNavHighlighter();
  initContactForm();
  initBackToTop();
  initPrintButton();
});

/* ==========================================================================
   1. DARK / LIGHT THEME MANAGER
   ========================================================================== */
function initTheme() {
  const themeToggle = document.querySelector('.theme-toggle');
  if (!themeToggle) return;

  const currentTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  // Set initial theme
  if (currentTheme === 'dark' || (!currentTheme && systemPrefersDark)) {
    document.body.classList.add('dark-theme');
    updateThemeToggleAria(true);
  } else {
    document.body.classList.remove('dark-theme');
    updateThemeToggleAria(false);
  }

  // Toggle listener
  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-theme');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    updateThemeToggleAria(isDark);
  });
}

function updateThemeToggleAria(isDark) {
  const themeToggle = document.querySelector('.theme-toggle');
  if (themeToggle) {
    themeToggle.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
  }
}

/* ==========================================================================
   2. MOBILE NAV MENU
   ========================================================================== */
function initMobileMenu() {
  const menuBtn = document.querySelector('.menu-btn');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links a');

  if (!menuBtn || !navLinks) return;

  menuBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
    
    // Toggle menu icon between hamburger and close
    menuBtn.innerHTML = isOpen 
      ? `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`
      : `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
  });

  // Close menu when clicking link
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      if (navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', false);
        menuBtn.innerHTML = `<svg class="icon-svg" viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
      }
    });
  });
}

/* ==========================================================================
   3. ROLE ROTATOR (TYPEWRITER MODE)
   ========================================================================== */
function initRoleRotator() {
  const rotatorText = document.getElementById('rotator-text');
  if (!rotatorText) return;

  const roles = [
    "Senior Accounts Executive",
    "GST & Taxation Specialist",
    "Financial Compliance Professional",
    "Export Documentation Expert"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Remove character
      rotatorText.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40; // delete faster
    } else {
      // Add character
      rotatorText.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 80;
    }

    // Complete writing role
    if (!isDeleting && charIndex === currentRole.length) {
      typeSpeed = 2000; // hold role on screen
      isDeleting = true;
    } 
    // Complete deleting role
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 400; // pause before next role
    }

    setTimeout(type, typeSpeed);
  }

  // Start typing cycle
  setTimeout(type, 1000);
}

/* ==========================================================================
   4. SCROLL REVEAL ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  // Check prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const revealItems = document.querySelectorAll('.reveal-up');
  
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target); // only reveal once
      }
    });
  }, observerOptions);

  revealItems.forEach(item => observer.observe(item));

  // Shrink navbar on scroll
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('shrunk');
    } else {
      navbar.classList.remove('shrunk');
    }
  });
}

/* ==========================================================================
   5. STATS COUNTERS (INC ON VIEW)
   ========================================================================== */
function initStatsCounters() {
  const counterElements = document.querySelectorAll('[data-counter-target]');
  if (counterElements.length === 0) return;

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target); // animate once
      }
    });
  }, observerOptions);

  counterElements.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target = parseFloat(el.getAttribute('data-counter-target'));
  const duration = 1500; // 1.5 seconds
  const stepTime = 15;
  const steps = duration / stepTime;
  const increment = target / steps;
  let current = 0;
  
  const isFloat = el.getAttribute('data-counter-float') === 'true';

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      el.textContent = isFloat ? target.toFixed(1) : Math.floor(target);
      clearInterval(timer);
    } else {
      el.textContent = isFloat ? current.toFixed(1) : Math.floor(current);
    }
  }, stepTime);
}

/* ==========================================================================
   6. CIRCULAR SVG PROGRESS RINGS
   ========================================================================== */
function initProgressRings() {
  const rings = document.querySelectorAll('.progress-ring-val');
  if (rings.length === 0) return;

  const observerOptions = {
    threshold: 0.3
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateProgressRing(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  rings.forEach(ring => observer.observe(ring));
}

function animateProgressRing(circle) {
  const percent = parseInt(circle.getAttribute('data-percent'), 10);
  
  // Radius r = 50, Circumference = 2 * Math.PI * 50 = 314.159
  const circumference = 2 * Math.PI * 50;
  
  circle.style.strokeDasharray = circumference;
  circle.style.strokeDashoffset = circumference;
  
  // Force reflow
  circle.getBoundingClientRect();
  
  const offset = circumference - (percent / 100) * circumference;
  circle.style.strokeDashoffset = offset;
}

/* ==========================================================================
   7. TIMELINE ACCORDION TOGGLE
   ========================================================================== */
function initTimelineAccordion() {
  const timelineItems = document.querySelectorAll('.timeline-item');
  if (timelineItems.length === 0) return;

  timelineItems.forEach(item => {
    const header = item.querySelector('.timeline-header');
    const body = item.querySelector('.timeline-body');
    
    // Set initial height for active items
    if (item.classList.contains('active')) {
      body.style.maxHeight = body.scrollHeight + 'px';
    }

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close other timeline items to keep view clean
      timelineItems.forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.timeline-body').style.maxHeight = '0px';
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        body.style.maxHeight = '0px';
      } else {
        item.classList.add('active');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // Handle window resize recalculation of max-heights
  window.addEventListener('resize', () => {
    timelineItems.forEach(item => {
      if (item.classList.contains('active')) {
        const body = item.querySelector('.timeline-body');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });
}

/* ==========================================================================
   8. ACTIVE NAV LINK HIGHLIGHTER (INTERSECTION OBSERVER)
   ========================================================================== */
function initActiveNavHighlighter() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  if (sections.length === 0 || navLinks.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -60% 0px' // focus active trigger in middle third of screen
  };

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => observer.observe(section));
}

/* ==========================================================================
   9. CONTACT FORM CLIENT-SIDE VALIDATION
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const successAlert = document.getElementById('contact-success-alert');
  if (!form) return;

  const inputs = form.querySelectorAll('input[required], textarea[required]');

  inputs.forEach(input => {
    // Validate on blur or input changes
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.parentElement.classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isFormValid = true;

    inputs.forEach(input => {
      const isValid = validateField(input);
      if (!isValid) isFormValid = false;
    });

    if (isFormValid) {
      // Simulate form submission
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Sending... <span class="status-dot"></span>`;

      setTimeout(() => {
        // Show success message
        successAlert.style.display = 'block';
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Reset form
        form.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Hide success after 8 seconds
        setTimeout(() => {
          successAlert.style.display = 'none';
        }, 8000);
      }, 1500);
    }
  });
}

function validateField(input) {
  const group = input.parentElement;
  let isValid = true;
  const val = input.value.trim();

  if (val === '') {
    isValid = false;
  } else if (input.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    isValid = emailRegex.test(val);
  } else if (input.id === 'phone') {
    // 10 digit Indian mobile numbers (allows optional space/dashes/prefixes in layout but simplified checks here)
    const phoneRegex = /^[6-9]\d{9}$/;
    // Remove space or dashes if entered
    const cleanPhone = val.replace(/[\s-]/g, '');
    isValid = phoneRegex.test(cleanPhone) || (cleanPhone.length >= 10 && cleanPhone.length <= 12);
  }

  if (isValid) {
    group.classList.remove('invalid');
  } else {
    group.classList.add('invalid');
  }

  return isValid;
}

/* ==========================================================================
   10. BACK TO TOP BUTTON
   ========================================================================== */
function initBackToTop() {
  const backToTop = document.querySelector('.back-to-top');
  if (!backToTop) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/* ==========================================================================
   11. PRINT RESUME TRIGGER
   ========================================================================== */
function initPrintButton() {
  const printBtns = document.querySelectorAll('.print-resume-btn');
  printBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.print();
    });
  });
}
