/**
 * EchoRo Premium Audio Landing Page - Client Interactions
 * Performant Vanilla JS for smooth animations, scroll behaviors, and inputs.
 */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderScroll();
  initMobileNav();
  initIntersectionObserver();
  initActiveNavHighlight();
  initComparisonTabs();
  initNewsletterForm();
});

/**
 * 1. HEADER SCROLL EFFECT
 * Shrinks header height and increases opacity/blur on scroll.
 */
function initHeaderScroll() {
  const header = document.getElementById('header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  // Initial check
  handleScroll();
}

/**
 * 2. MOBILE NAVIGATION DRAWER
 * Toggles drawer activation on menu hamburger clicks.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link, .nav-cta');

  if (!toggleBtn || !navMenu) return;

  const toggleMenu = () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', !isExpanded);
    toggleBtn.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Prevent body scroll when menu is active
    document.body.style.overflow = !isExpanded ? 'hidden' : '';
  };

  toggleBtn.addEventListener('click', toggleMenu);

  // Close menu when links are clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/**
 * 3. VIEWPORT REVEAL ANIMATIONS (INTERSECTION OBSERVER)
 * Reveals elements with a class `.reveal` when they cross into the viewport.
 */
function initIntersectionObserver() {
  const revealElements = document.querySelectorAll('.reveal');
  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 // Triggers when 15% of the element is visible
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => observer.observe(el));
}

/**
 * 4. ACTIVE NAVIGATION LINK ON SCROLL
 * Highlights the current active section inside navigation menu.
 */
function initActiveNavHighlight() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  if (sections.length === 0 || navLinks.length === 0) return;

  const handleActiveHighlight = () => {
    const scrollPosition = window.scrollY + 200; // Offset for trigger point

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', handleActiveHighlight, { passive: true });
}

/**
 * 5. INTERACTIVE COMPARISON TABS
 * Toggles data comparisons between standard earbud models and high-fidelity IEM designs.
 */
function initComparisonTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  if (tabBtns.length === 0 || tabPanels.length === 0) return;

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTabId = btn.getAttribute('data-tab');

      // Update button active state
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Toggle visible panels
      tabPanels.forEach(panel => {
        if (panel.getAttribute('id') === targetTabId) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });
}

/**
 * 6. NEWSLETTER ACQUISITION & POPUP CONFIRMATION
 * Performs validation check, intercepts submission, and slides in customized success overlay.
 */
function initNewsletterForm() {
  const form = document.getElementById('preorder-form');
  const overlay = document.getElementById('success-overlay');
  const closeBtn = document.getElementById('success-close-btn');

  if (!form || !overlay || !closeBtn) return;

  // Real-time dynamic input focus highlights
  const inputs = form.querySelectorAll('.form-input');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      if (input.value.trim() !== '') {
        input.style.borderColor = 'rgba(255, 184, 0, 0.4)';
      } else {
        input.style.borderColor = '';
      }
    });
  });

  // Handle Form Submission Intercept
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('user-name');
    const emailInput = document.getElementById('user-email');
    let isValid = true;

    // Validate Name
    if (nameInput.value.trim().length < 2) {
      highlightInvalidInput(nameInput);
      isValid = false;
    } else {
      clearInvalidHighlight(nameInput);
    }

    // Validate Email using standard RFC regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
      highlightInvalidInput(emailInput);
      isValid = false;
    } else {
      clearInvalidHighlight(emailInput);
    }

    if (isValid) {
      // Trigger dynamic frosted glass success overlay
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';

      // Reset form fields
      form.reset();
      inputs.forEach(input => {
        input.style.borderColor = '';
      });
    }
  });

  // Dismiss Success Overlay
  closeBtn.addEventListener('click', () => {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  });

  // Close overlay on clicking backdrop
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = '';
    }
  });
}

/**
 * Helper to display input field error glow
 */
function highlightInvalidInput(element) {
  element.style.borderColor = '#FF3B30';
  element.style.boxShadow = '0 0 10px rgba(255, 59, 48, 0.2)';
}

/**
 * Helper to clear input field error glow
 */
function clearInvalidHighlight(element) {
  element.style.borderColor = '';
  element.style.boxShadow = '';
}
