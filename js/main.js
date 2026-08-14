/**
 * Modern Portfolio Website - Main JavaScript File
 */

document.addEventListener('DOMContentLoaded', () => {
  // Navbar Shrink & Back-to-Top visibility on scroll
  const navbar = document.querySelector('.navbar-custom');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (window.scrollY > 400) {
      backToTopBtn.classList.add('show');
    } else {
      backToTopBtn.classList.remove('show');
    }
  });

  // Dark / Light Theme Toggle
  const themeToggleBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const currentTheme = localStorage.getItem('theme') || 'dark';

  if (currentTheme === 'light') {
    document.documentElement.setAttribute('data-bs-theme', 'light');
    themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
  }

  themeToggleBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-bs-theme') !== 'light';
    if (isDark) {
      document.documentElement.setAttribute('data-bs-theme', 'light');
      themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
      localStorage.setItem('theme', 'light');
    } else {
      document.documentElement.setAttribute('data-bs-theme', 'dark');
      themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
      localStorage.setItem('theme', 'dark');
    }
  });

  // Portfolio Project Filtering
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectItems.forEach(item => {
        if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
          item.style.display = 'block';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.8)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300);
        }
      });
    });
  });

  // Number Counter Animation
  const statNumbers = document.querySelectorAll('.stat-number');
  let animated = false;

  const animateCounters = () => {
    statNumbers.forEach(stat => {
      const target = +stat.getAttribute('data-target');
      const count = +stat.innerText;
      const speed = 200; // lower is faster
      const increment = Math.ceil(target / speed);

      if (count < target) {
        stat.innerText = Math.min(count + increment, target);
        setTimeout(animateCounters, 20);
      } else {
        stat.innerText = target + (stat.getAttribute('data-suffix') || '');
      }
    });
  };

  const observerOptions = {
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animateCounters();
        animated = true;
      }
    });
  }, observerOptions);

  const statsSection = document.getElementById('stats-section');
  if (statsSection) {
    observer.observe(statsSection);
  }

  // Smooth Scroll for Navigation Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#') {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          const offsetTop = targetElement.offsetTop - 80;
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });

          // Close mobile navbar collapsed menu if open
          const navbarCollapse = document.getElementById('navbarNav');
          if (navbarCollapse.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
            if (bsCollapse) bsCollapse.hide();
          }
        }
      }
    });
  });

  // Contact Form Feedback Handler
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status"></span>Sending...`;

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = `<i class="bi bi-check-circle-fill me-2"></i> Sent Successfully!`;
        submitBtn.classList.replace('btn-primary-custom', 'btn-success');

        formStatus.innerHTML = `<div class="alert alert-success mt-3 bg-glass border-success text-success">
          <i class="bi bi-check-circle-fill me-2"></i> Thank you! Your message has been received. I will get back to you soon.
        </div>`;

        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.classList.replace('btn-success', 'btn-primary-custom');
          formStatus.innerHTML = '';
        }, 5000);
      }, 1500);
    });
  }
});
