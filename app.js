/* ==========================================================================
   Blockpass — Interactive Behaviors (2027 Website)
   ========================================================================== */

(function () {
  // 1. Sticky Header Scroll Shadow
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 2. Mobile Navigation Drawer
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
  }

  // 3. Watch 2-Min Demo Video Lightbox
  const videoModal = document.getElementById('video-modal');
  const videoFrame = document.getElementById('video-iframe');
  const videoClose = document.getElementById('video-close');
  const DEMO_URL = 'https://www.youtube.com/embed/6dNMhDw7vZY?autoplay=1&rel=0';

  function closeVideoModal() {
    if (!videoModal) return;
    videoModal.classList.remove('open');
    if (videoFrame) videoFrame.src = '';
  }

  document.querySelectorAll('[data-open-demo]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (!videoModal || !videoFrame) return;
      videoFrame.src = DEMO_URL;
      videoModal.classList.add('open');
    });
  });

  if (videoClose && videoModal) {
    videoClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
      if (e.target === videoModal) closeVideoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && videoModal.classList.contains('open')) {
        closeVideoModal();
      }
    });
  }

  // 4. Compliance Tools 30-Day Free Trial Form Submission
  document.querySelectorAll('.compliance-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[name="email"]').value.trim();
      const company = form.querySelector('input[name="company"]').value.trim();
      const tool = form.querySelector('select[name="tool"]').value;
      const statusBox = form.parentElement.querySelector('.form-status');
      if (statusBox) {
        statusBox.innerHTML =
          `<strong>Thank you, ${company || 'team'}!</strong> We've received your request for <strong>${tool}</strong>. Our team will send your short 30-day free trial order form to <strong>${email}</strong> and get your dashboard set up.`;
        statusBox.classList.add('show');
      }
    });
  });

  // 5. Generic Tab Switcher (Pricing, Compliance Tools & White-Label Showcase)
  document.querySelectorAll('[data-tab-group]').forEach((group) => {
    const buttons = group.querySelectorAll('[data-tab-target]');
    const panels = group.querySelectorAll('[data-tab-panel]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab-target');
        const activeClass = btn.getAttribute('data-active-class') || 'active';
        buttons.forEach((b) => b.classList.remove('active', 'active-teal'));
        btn.classList.add(activeClass);
        panels.forEach((p) => {
          p.classList.toggle('active', p.getAttribute('data-tab-panel') === target);
        });

        const toolSelect = document.getElementById('tool-select');
        const map = {
          'aml': 'AML Dashboard ($99/mo · 100 checks)',
          'crypto-aml': 'Crypto AML Dashboard ($99/mo · 100 checks)',
          'both': 'Both Dashboards ($249/mo · 250 checks)',
          'travel-rule': 'Travel Rule — Envoy ($375/mo)'
        };
        if (toolSelect && map[target]) {
          toolSelect.value = map[target];
        }
      });
    });
  });

  // 6. FAQ Accordion (Pricing Page)
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) item.classList.toggle('open');
    });
  });
})();