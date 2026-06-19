/* ===== MOBILE NAV TOGGLE ===== */
const mobileToggle = document.getElementById('mobileToggle');
const nav = document.getElementById('nav');

mobileToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
  mobileToggle.classList.toggle('open');
});

// Close nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    mobileToggle.classList.remove('open');
  });
});

// Close nav on outside click
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && nav.classList.contains('open')) {
    nav.classList.remove('open');
    mobileToggle.classList.remove('open');
  }
});

/* ===== STAT COUNTER ANIMATION ===== */
const stats = document.querySelectorAll('.stat-number');

function animateStat(el) {
  const target = parseFloat(el.dataset.target);
  const isDecimal = target % 1 !== 0;
  const duration = 1800;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * target;

    if (isDecimal) {
      el.textContent = current.toFixed(1);
    } else {
      el.textContent = Math.round(current);
    }

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = isDecimal ? target.toFixed(1) : target;
    }
  }

  requestAnimationFrame(update);
}

// Intersection Observer for stats
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      // Only animate if still showing initial "0"
      if (el.textContent === '0' || el.textContent === '0.0') {
        animateStat(el);
      }
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

stats.forEach(s => statObserver.observe(s));

/* ===== STRATEGY CALL FORM ===== */
const form = document.getElementById('strategyForm');
const messageBox = document.getElementById('formMessageBox');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('formName').value.trim();
  const email = document.getElementById('formEmail').value.trim();
  const service = document.getElementById('formService').value;

  if (!name || !email || !service) {
    showFormMessage('Please fill in all required fields.', 'error');
    return;
  }

  // Simple email validation
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showFormMessage('Please enter a valid email address.', 'error');
    return;
  }

  // Simulate sending
  showFormMessage(
    `Thanks, ${name}! We've received your request and will reach out within 24 hours to schedule your free strategy call.`,
    'success'
  );

  form.reset();
});

function showFormMessage(msg, type) {
  messageBox.textContent = msg;
  messageBox.className = 'form-message show ' + type;

  // Auto-hide success after 8 seconds
  if (type === 'success') {
    setTimeout(() => {
      messageBox.classList.remove('show');
    }, 8000);
  }
}

/* ===== SMOOTH SCROLL FOR OFFSET (accounting for sticky nav) ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;

    e.preventDefault();
    const navHeight = nav.offsetHeight;
    const targetPos = target.getBoundingClientRect().top + window.scrollY - navHeight - 12;

    window.scrollTo({
      top: targetPos,
      behavior: 'smooth'
    });
  });
});
