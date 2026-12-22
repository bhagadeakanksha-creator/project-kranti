// Mobile Navigation Drawer
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

if (mobileMenuBtn && mobileDrawer) {
  const toggleMenu = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  mobileMenuBtn.addEventListener('click', () => toggleMenu());
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleMenu(true));
  });
}

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.02 }
);

revealEls.forEach((el) => revealObserver.observe(el));

// Service Chip Selection
const chips = document.querySelectorAll('.service-chips .chip');
let selectedService = 'Instant Reels';

chips.forEach((chip) => {
  chip.addEventListener('click', () => {
    chips.forEach((c) => {
      c.classList.remove('active');
      c.setAttribute('aria-pressed', 'false');
    });
    chip.classList.add('active');
    chip.setAttribute('aria-pressed', 'true');
    selectedService = chip.dataset.service || 'Instant Reels';
  });
});

// Contact Form Submission
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

if (contactForm && formFeedback) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('nameInput').value.trim();
    const handle = document.getElementById('handleInput').value.trim();
    const brief = document.getElementById('briefInput').value.trim();

    if (!name || !handle || !brief) {
      formFeedback.className = 'form-feedback';
      formFeedback.textContent = 'Please fill in your name, Instagram/email, and project brief.';
      return;
    }

    formFeedback.className = 'form-feedback success';
    formFeedback.textContent = `⚡ Locked in, ${name}! Your ${selectedService} brief is ready — we’ll slide into your DMs ASAP.`;
    contactForm.reset();
  });
}
