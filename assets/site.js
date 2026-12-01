(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const navigation = document.querySelector('.primary-nav');
  const header = document.querySelector('[data-header]');
  const year = document.querySelector('[data-year]');

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const closeNavigation = () => {
    if (!navToggle || !navigation) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.querySelector('.sr-only').textContent = 'Open navigation';
    navigation.classList.remove('is-open');
  };

  if (navToggle && navigation) {
    navToggle.addEventListener('click', () => {
      const willOpen = navToggle.getAttribute('aria-expanded') !== 'true';
      navToggle.setAttribute('aria-expanded', String(willOpen));
      navToggle.querySelector('.sr-only').textContent = willOpen ? 'Close navigation' : 'Open navigation';
      navigation.classList.toggle('is-open', willOpen);
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeNavigation();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        closeNavigation();
        navToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 800) closeNavigation();
    });
  }

  document.querySelectorAll('a[href="#services"], a[href="#contact"]').forEach((link) => {
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;

    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
          event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      if (window.location.hash) {
        history.replaceState(history.state, '', window.location.pathname + window.location.search);
      }
      section.focus({ preventScroll: true });
      section.scrollIntoView();
    });
  });

  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const contactForm = document.querySelector('[data-contact-form]');
  if (!contactForm) return;

  const submitButton = contactForm.querySelector('button[type="submit"]');
  const contactStatus = contactForm.querySelector('[data-contact-status]');

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submitButton.disabled) return;

    submitButton.disabled = true;
    contactStatus.textContent = 'Sending your message…';

    try {
      const response = await fetch(contactForm.action, {
        method: contactForm.method,
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok || (await response.json()).ok !== true) {
        throw new Error('Contact form submission failed');
      }

      contactForm.reset();
      contactStatus.textContent = 'Thanks. We received your message.';
    } catch {
      contactStatus.textContent = 'Your message couldn’t be sent. Try again or email hello@simplyit.cc.';
    } finally {
      submitButton.disabled = false;
    }
  });
})();
