// Concept B (Signal Matrix) Official Brand Logo SVG
const NEXGRID_LOGO_DARK = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 264 56" fill="none" aria-label="NexGrid IT Logo">
    <defs>
      <linearGradient id="ng-brand-grad" x1="6" y1="6" x2="50" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="100%" stop-color="#06B6D4"/>
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="12" height="12" rx="3" fill="url(#ng-brand-grad)"/>
    <rect x="22" y="6" width="12" height="12" rx="3" fill="#334155"/>
    <rect x="38" y="6" width="12" height="12" rx="3" fill="#F8FAFC"/>
    <rect x="6" y="22" width="12" height="12" rx="3" fill="#F8FAFC"/>
    <rect x="22" y="22" width="12" height="12" rx="3" fill="url(#ng-brand-grad)"/>
    <rect x="38" y="22" width="12" height="12" rx="3" fill="#F8FAFC"/>
    <rect x="6" y="38" width="12" height="12" rx="3" fill="#F8FAFC"/>
    <rect x="22" y="38" width="12" height="12" rx="3" fill="#334155"/>
    <rect x="38" y="38" width="12" height="12" rx="3" fill="url(#ng-brand-grad)"/>
    <path d="M26 25L30 28L26 31" stroke="#070D19" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="64" y="33" font-family="'Space Grotesk', system-ui, sans-serif" font-size="25" font-weight="700" letter-spacing="0.6" fill="#F8FAFC">NexGrid <tspan font-weight="500" fill="#38BDF8">IT</tspan></text>
    <text x="65" y="47" font-family="'Inter', sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.5" fill="#94A3B8">NETWORKING &amp; FLEET SYSTEMS</text>
  </svg>
`;

const PLATFORM_INFO = {
  cradlepoint: {
    title: "Cradlepoint (Ericsson Enterprise Wireless)",
    desc: "Ruggedized 5G & LTE mobile routers (R1900, R920, IBR series) with NetCloud Manager cloud control, FirstNet Ready™ support, GPS/telemetry, and ignition sensing for public safety and commercial fleets."
  },
  sierra: {
    title: "Sierra Wireless (Semtech AirLink)",
    desc: "Mission-critical AirLink XR & MP series cellular routers engineered for ambulances, fire apparatus, utility trucks, and harsh environments — with AirLink Complete remote management and multi-carrier SIM switching."
  },
  peplink: {
    title: "Peplink (MAX & SpeedFusion)",
    desc: "Multi-WAN cellular routers with SpeedFusion bandwidth bonding, hot failover, and seamless Starlink + 5G/LTE blending — ideal for mobile command units, field offices, service vans, and remote sites."
  }
};

document.addEventListener('DOMContentLoaded', () => {
  // Render Concept B logo in header & footer
  document.querySelectorAll('[data-brand-logo]').forEach((el) => {
    el.innerHTML = NEXGRID_LOGO_DARK;
  });

  // Mobile nav toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Dropdown keyboard/click toggle on touch/desktop
  document.querySelectorAll('.nav-dropdown-trigger').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const parent = trigger.closest('.nav-dropdown');
      if (parent) parent.classList.toggle('open');
    });
  });

  // Vehicle networking platform tabs (if present on page)
  const detailTitle = document.getElementById('platform-detail-title');
  const detailDesc = document.getElementById('platform-detail-desc');
  if (detailTitle && detailDesc) {
    document.querySelectorAll('[data-platform-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.getAttribute('data-platform-tab');
        const info = PLATFORM_INFO[key];
        if (!info) return;
        document.querySelectorAll('[data-platform-tab]').forEach((t) => t.classList.remove('active'));
        tab.classList.add('active');
        detailTitle.textContent = info.title;
        detailDesc.textContent = info.desc;
      });
    });
  }

  // Contact form pre-selection via ?service= query param
  const form = document.getElementById('quote-form');
  const statusEl = document.getElementById('form-status');
  if (form) {
    const params = new URLSearchParams(window.location.search);
    const svc = params.get('service');
    const selectEl = form.querySelector('#service');
    const map = {
      'network-infrastructure': 'Business Network & Maintenance',
      'vehicle-networking': 'Vehicle & Fleet Networking',
      'business-equipment': 'Business Equipment Purchase & Setup',
      'home-networking': 'Home Network & Wi-Fi Setup'
    };
    if (svc && map[svc] && selectEl) {
      selectEl.value = map[svc];
    }

    if (statusEl) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : '';
        const name = form.querySelector('#name').value.trim() || 'there';
        const service = selectEl ? selectEl.value : 'IT';

        statusEl.classList.remove('visible', 'error');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }

        try {
          const formData = new FormData(form);
          formData.set('subject', `New ${service} Inquiry — NexGrid IT`);
          const payload = Object.fromEntries(formData);
          if (payload.botcheck) {
            return;
          }

          const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json'
            },
            body: JSON.stringify(payload)
          });
          const data = await res.json();

          if (res.ok && data.success) {
            statusEl.textContent = `Thanks, ${name}! Your ${service} inquiry has been sent — we'll follow up shortly.`;
            statusEl.classList.remove('error');
            statusEl.classList.add('visible');
            form.reset();
          } else {
            throw new Error(data.message || 'Submission failed');
          }
        } catch (err) {
          statusEl.textContent = 'Sorry, something went wrong sending your inquiry. Please try again in a moment.';
          statusEl.classList.add('visible', 'error');
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
          }
        }
      });
    }
  }
});
