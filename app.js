/* ==========================================================================
   Blockpass — Clean Commercial Website Interactivity
   ========================================================================== */

(function () {
  // 1. Clean modal for Admin Console sign-up / Book a Call
  const modal = document.getElementById('action-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalPrimary = document.getElementById('modal-primary');
  const modalClose = document.getElementById('modal-close');

  function openModal(title, desc, btnLabel, href) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalDesc.textContent = desc;
    modalPrimary.textContent = btnLabel;
    modalPrimary.setAttribute('href', href);
    modal.classList.add('open');
  }

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }

  document.querySelectorAll('[data-action]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const action = el.getAttribute('data-action');
      if (action === 'console') {
        openModal(
          'Create your Blockpass account',
          'You will be taken straight to the Blockpass Admin Console to start your 7-day free trial and pick your KYC & KYB plan.',
          'Continue to Admin Console →',
          'https://console.blockpass.org'
        );
      } else if (action === 'call') {
        openModal(
          'Book a call with our team',
          'Pick a 20-minute slot with a Blockpass specialist to walk through White-Label KYC, CMEK privacy, or Compliance Tools.',
          'Open Calendar Booking →',
          'https://www.blockpass.org/book-your-call'
        );
      }
    });
  });

  // 2. Compliance Tools Trial Form (Clean Customer Confirmation)
  document.querySelectorAll('.compliance-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = form.querySelector('input[name="email"]').value.trim();
      const company = form.querySelector('input[name="company"]').value.trim();
      const tool = form.querySelector('select[name="tool"]').value;
      const statusBox = form.parentElement.querySelector('.form-status');
      if (statusBox) {
        statusBox.innerHTML =
          `<strong>Thank you, ${company || 'team'}!</strong> We've received your request for <strong>${tool}</strong>. Our team will email your 30-day free trial order form to <strong>${email}</strong> shortly and get your dashboard set up.`;
        statusBox.classList.add('show');
      }
    });
  });

  // 3. Clean Tab Switcher (Pricing & Compliance Tools)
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
})();
