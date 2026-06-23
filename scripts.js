document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================
     STICKY HEADER BEHAVIOR
     ========================================== */
  const header = document.querySelector('.main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger initially in case page loaded scrolled

  /* ==========================================
     MOBILE NAVIGATION MENU
     ========================================== */
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (navToggle && navMenu) {
    // Create backdrop dynamically to blur page when menu is active
    const backdrop = document.createElement('div');
    backdrop.className = 'nav-backdrop';
    document.body.appendChild(backdrop);

    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      backdrop.classList.toggle('active');
      
      // Toggle button icon representation (mock hamburger/close)
      const icon = navToggle.querySelector('i');
      if (icon) {
        if (navMenu.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking on the blurred backdrop
    backdrop.addEventListener('click', () => {
      navMenu.classList.remove('active');
      backdrop.classList.remove('active');
      const icon = navToggle.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    });

    // Close menu when clicking a navigation link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        backdrop.classList.remove('active');
        const icon = navToggle.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  /* ==========================================
     ACCORDION FAQ MODULE
     ========================================== */
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const headerBtn = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');
    
    if (headerBtn && body) {
      headerBtn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQs first
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBody = otherItem.querySelector('.faq-body');
            if (otherBody) otherBody.style.maxHeight = null;
          }
        });
        
        // Toggle current FAQ
        if (isActive) {
          item.classList.remove('active');
          body.style.maxHeight = null;
        } else {
          item.classList.add('active');
          body.style.maxHeight = body.scrollHeight + 'px';
        }
      });
    }
  });

  /* ==========================================
     SCROLL REVEAL OBSERVER
     ========================================== */
  const revealElements = document.querySelectorAll('.specialty-card, .concept-card, .timeline-item, .team-card, .contact-form-wrapper');
  
  // Define initial CSS states for reveal elements in JS if not in CSS to keep stylesheet clean
  revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.25, 1, 0.5, 1), transform 0.8s cubic-bezier(0.25, 1, 0.5, 1)';
  });

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Trigger once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before element enters viewport
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ==========================================
     FORM SUBMISSION & TOAST NOTIFICATION
     ========================================== */
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Show loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando... <i class="fa-solid fa-spinner fa-spin"></i>';
      
      // Mock network latency
      setTimeout(() => {
        // Reset form
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Show elegant success alert
        showToast('¡Muchas gracias! Tu consulta ha sido enviada con éxito. Nos pondremos en contacto pronto.');
      }, 1500);
    });
  }

  // Toast builder helper
  const showToast = (message) => {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.innerHTML = `
      <div class="toast-content">
        <i class="fa-solid fa-circle-check"></i>
        <span>${message}</span>
      </div>
    `;
    
    // Add inline styles for toast container dynamically
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '90px', // Safeguard above mobile sticky bar
      right: '24px',
      backgroundColor: '#0E0D26',
      color: '#FFFFFF',
      padding: '16px 24px',
      borderRadius: '12px',
      boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
      zIndex: '10000',
      maxWidth: '380px',
      fontSize: '0.9rem',
      fontWeight: '600',
      opacity: '0',
      transform: 'translateY(20px)',
      transition: 'opacity 0.4s ease, transform 0.4s ease',
      display: 'flex',
      alignItems: 'center',
      borderLeft: '4px solid #F59E7E'
    });
    
    // Apply SVG icon styling
    document.body.appendChild(toast);
    
    // Add fontawesome style adjustments on fly
    const icon = toast.querySelector('i');
    if (icon) {
      icon.style.color = '#F59E7E';
      icon.style.marginRight = '12px';
      icon.style.fontSize = '1.2rem';
    }
    
    // Animate In
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 50);
    
    // Animate Out & Destroy
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(20px)';
      setTimeout(() => {
        toast.remove();
      }, 400);
    }, 4500);
  };

  /* ==========================================
     FOOTER DYNAMIC YEAR
     ========================================== */
  const footerYear = document.getElementById('footerYear');
  if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
  }
});
