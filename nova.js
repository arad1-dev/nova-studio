// 1. Why Choose Us accordion toggle
document.querySelectorAll('.acc-item').forEach(item => {
  item.addEventListener('click', () => {
    item.classList.toggle('open');
    item.querySelector('span').textContent = item.classList.contains('open') ? '−' : '+';
  });
});

// 2. Pre-fill contact message when clicking a Portfolio card
document.querySelectorAll('.portfolio-card').forEach(card => {
  card.addEventListener('click', () => {
    const msgInput = document.getElementById('message');
    if (msgInput) {
      msgInput.value = `Hi Nova Studio, I'm interested in a ${card.dataset.tech} project!`;
    }
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });
});

// 3. Real email delivery via Web3Forms
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    const status = document.getElementById('msg');
    status.textContent = 'Sending...';

    const endpoint = 'https://' + 'api.' + 'web3forms.com' + '/submit';
    const response = await fetch(endpoint, {
      method: 'POST',
      body: new FormData(contactForm)
    });
    const result = await response.json();

    if (result.success) {
      status.textContent = 'Thank you! Your message has been sent.';
      contactForm.reset();
    } else {
      status.textContent = 'Something went wrong. Please try again.';
    }
  });
}

// 4. Scroll-triggered animated stat counters
const statsSection = document.querySelector('.stats');
if (statsSection) {
  const statsObserver = new IntersectionObserver((entries, obs) => {
    if (!entries[0].isIntersecting) return;

    statsSection.querySelectorAll('h3').forEach(el => {
      const text = el.textContent.trim();
      const target = parseInt(text.replace(/\D/g, ''), 10);
      const suffix = text.replace(/[0-9]/g, '');
      let count = 0;
      const step = Math.max(1, Math.ceil(target / 40));

      const timer = setInterval(() => {
        count += step;
        if (count >= target) {
          el.textContent = target + suffix;
          clearInterval(timer);
        } else {
          el.textContent = count + suffix;
        }
      }, 30);
    });

    obs.disconnect();
  }, { threshold: 0.4 });

  statsObserver.observe(statsSection);
}

// 5. Staggered scroll-reveal for cards and sections
const revealItems = document.querySelectorAll('.card, .split, .title');
revealItems.forEach((el, index) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(index % 3) * 0.12}s`;
});

const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealItems.forEach(el => revealObserver.observe(el));

// 6. Pause off-screen 3D Spline scenes to keep scrolling smooth
const splineObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.style.visibility = entry.isIntersecting ? 'visible' : 'hidden';
  });
}, { threshold: 0.05 });

document.querySelectorAll('spline-viewer').forEach(viewer => splineObserver.observe(viewer));
// 7. Mobile hamburger menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    menuToggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.textContent = '☰';
    });
  });
}
