document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const navbar = document.querySelector('.navbar');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      navbar.classList.toggle('navbar-mobile-open');
    });
  }

  // Set Active Nav Link
  const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentLocation) {
      link.classList.add('active');
    }
  });

  // Dark Mode Toggle
  const themeToggles = document.querySelectorAll('.theme-toggle, #theme-toggle');
  if (themeToggles.length > 0) {
    // Check saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }

    themeToggles.forEach(btn => {
      btn.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
          document.body.removeAttribute('data-theme');
          localStorage.setItem('theme', 'light');
        } else {
          document.body.setAttribute('data-theme', 'dark');
          localStorage.setItem('theme', 'dark');
        }
      });
    });
  }

  // RTL Toggle
  const rtlToggles = document.querySelectorAll('.rtl-toggle, #rtl-toggle');
  if (rtlToggles.length > 0) {
    const savedDir = localStorage.getItem('dir');
    if (savedDir === 'rtl') {
      document.documentElement.setAttribute('dir', 'rtl');
    }

    rtlToggles.forEach(btn => {
      btn.addEventListener('click', () => {
        if (document.documentElement.getAttribute('dir') === 'rtl') {
          document.documentElement.setAttribute('dir', 'ltr');
          localStorage.setItem('dir', 'ltr');
        } else {
          document.documentElement.setAttribute('dir', 'rtl');
          localStorage.setItem('dir', 'rtl');
        }
      });
    });
  }

  // Animation Observers (Structural scan effects & Blueprint reveals)
  const animatedElements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-blueprint');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  animatedElements.forEach(el => observer.observe(el));

  // Fade-up scroll animations
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });

  // Auto-assign and observe fade-up layout elements
  const elementsToFade = document.querySelectorAll('.fade-up, .process-step, .card, .premium-card, .hero-content, .text-center > h2');
  elementsToFade.forEach(el => {
    if (!el.classList.contains('fade-up')) {
      el.classList.add('fade-up');
    }
    fadeObserver.observe(el);
  });

  // Inject Top Bar
  const topBar = document.createElement('div');
  topBar.className = 'top-bar';
  topBar.innerHTML = `
    <div class="container top-bar-container">
        <div class="top-bar-left">
            <span><strong style="color: var(--property-sage);">📞</strong> <span class="tb-text">+1 (800) 123-4567</span></span>
            <span class="hide-mobile"><strong style="color: var(--property-sage);">✉️</strong> <span class="tb-text">info@propertyintel.com</span></span>
        </div>
        <div class="top-bar-right">
            <span><span class="hide-mobile">Mon - Fri: </span>8:00 AM - 6:00 PM</span>
        </div>
    </div>
  `;
  document.body.insertBefore(topBar, document.body.firstChild);

  // Scroll logic for Top Bar & Navbar
  const mainNavbar = document.querySelector('.navbar');
  const updateNavPosition = () => {
    if (window.scrollY > 40) {
      if(mainNavbar) mainNavbar.style.top = '0';
      topBar.style.top = '-40px';
    } else {
      if(mainNavbar) mainNavbar.style.top = '40px';
      topBar.style.top = '0';
    }
  };
  window.addEventListener('scroll', updateNavPosition);
  updateNavPosition(); // Run on initial load

  // Back to Top Button
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '↑';
  backToTopBtn.className = 'back-to-top';
  backToTopBtn.title = 'Back to top';
  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Custom Cursor Logic
  if (window.innerWidth > 768) {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    document.querySelectorAll('a, button, .btn, .card').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }
});
