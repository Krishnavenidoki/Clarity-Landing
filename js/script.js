// Clarity — landing page interactions

// Flags JS as available so CSS can gate JS-dependent states (e.g. scroll
// reveal) behind `.js-enabled` — content stays visible by default if this
// script fails to load. Set as early as possible (outside DOMContentLoaded)
// to minimize any visible flash when reveal elements switch to hidden.
document.documentElement.classList.add('js-enabled');

document.addEventListener('DOMContentLoaded', () => {
  initNavToggle();
  initHeroTypewriter();
  initScrollReveal();
  initPricingToggle();
  initSignupModal();
});

function initNavToggle() {
  const toggle = document.querySelector('.nav__toggle');
  const links = document.querySelector('.nav__links');

  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    links.classList.toggle('nav__links--open');
  });
}

function initHeroTypewriter() {
  const el = document.querySelector('[data-typewriter-words]');
  if (!el) return;

  let words;
  try {
    words = JSON.parse(el.getAttribute('data-typewriter-words'));
  } catch {
    return;
  }
  if (!Array.isArray(words) || words.length === 0) return;

  // Respect reduced-motion preference: show the first word, skip the loop.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = words[0];
    return;
  }

  const TYPE_SPEED = 70;
  const DELETE_SPEED = 40;
  const PAUSE_AFTER_TYPE = 1600;
  const PAUSE_AFTER_DELETE = 300;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function tick() {
    const currentWord = words[wordIndex];
    charIndex += isDeleting ? -1 : 1;
    el.textContent = currentWord.slice(0, charIndex);

    let delay = isDeleting ? DELETE_SPEED : TYPE_SPEED;

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      delay = PAUSE_AFTER_TYPE;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = PAUSE_AFTER_DELETE;
    }

    setTimeout(tick, delay);
  }

  tick();
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initPricingToggle() {
  const toggle = document.getElementById('pricing-toggle');
  if (!toggle) return;

  const monthlyLabel = document.querySelector('[data-toggle-label="monthly"]');
  const annualLabel = document.querySelector('[data-toggle-label="annual"]');
  const priceAmounts = document.querySelectorAll('.pricing-card__price-amount');
  const billingNotes = document.querySelectorAll('.pricing-card__billing-note');

  function setBilling(isAnnual) {
    toggle.setAttribute('aria-checked', String(isAnnual));

    if (monthlyLabel) {
      if (isAnnual) monthlyLabel.removeAttribute('data-active');
      else monthlyLabel.setAttribute('data-active', '');
    }
    if (annualLabel) {
      if (isAnnual) annualLabel.setAttribute('data-active', '');
      else annualLabel.removeAttribute('data-active');
    }

    priceAmounts.forEach((el) => {
      const price = isAnnual ? el.dataset.annual : el.dataset.monthly;
      if (price) el.textContent = price;
    });

    billingNotes.forEach((el) => {
      el.hidden = !isAnnual;
    });
  }

  toggle.addEventListener('click', () => {
    const isCurrentlyAnnual = toggle.getAttribute('aria-checked') === 'true';
    setBilling(!isCurrentlyAnnual);
  });

  setBilling(false);
}

function initSignupModal() {
  const modal = document.getElementById('signup-modal');
  const form = document.getElementById('signup-form');
  const openTriggers = document.querySelectorAll('[data-open-modal="signup"]');

  if (!modal || !form || !openTriggers.length) return;

  const successEl = modal.querySelector('.modal__success');
  const closeTriggers = modal.querySelectorAll('[data-modal-close]');
  let lastFocusedEl = null;

  function getFocusableEls() {
    return Array.from(
      modal.querySelectorAll('button, input, a[href]')
    ).filter((el) => el.offsetParent !== null);
  }

  function onKeydown(event) {
    if (event.key === 'Escape') {
      closeModal();
      return;
    }
    if (event.key !== 'Tab') return;

    const focusable = getFocusableEls();
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function openModal(event) {
    event.preventDefault();
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');
    document.addEventListener('keydown', onKeydown);

    const nameField = document.getElementById('signup-name');
    if (nameField) nameField.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    document.removeEventListener('keydown', onKeydown);

    form.hidden = false;
    form.reset();
    if (successEl) successEl.hidden = true;

    if (lastFocusedEl) lastFocusedEl.focus();
  }

  openTriggers.forEach((trigger) => trigger.addEventListener('click', openModal));
  closeTriggers.forEach((trigger) => trigger.addEventListener('click', closeModal));

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // No backend exists yet — this just confirms the submission locally.
    // Wire this up to a real signup endpoint when one is available.
    const name = form.elements.name.value.trim();
    form.hidden = true;

    if (successEl) {
      successEl.hidden = false;

      // Remove any message from a previous open before inserting the new
      // one — must not clobber the whole subtree, which also holds the
      // "Close" button.
      const existingMessage = successEl.querySelector('.modal__success-message');
      if (existingMessage) existingMessage.remove();

      const message = document.createElement('p');
      message.className = 'modal__success-message';
      message.textContent = `Thanks, ${name}! We've sent next steps to your email.`;
      successEl.prepend(message);
    }
  });
}
