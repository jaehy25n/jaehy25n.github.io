(function () {
  const navPills = Array.from(document.querySelectorAll('.nav-pill'));
  const sections = Array.from(document.querySelectorAll('.section'));
  const modeBtns = Array.from(document.querySelectorAll('.mode-btn'));
  let currentMode = 'scroll'; // 'scroll' | 'tab'
  let activeId = 'sec-jaispick';

  function setActiveNav(id) {
    activeId = id;
    navPills.forEach((p) => {
      p.classList.toggle('active', p.dataset.target === id);
    });
    if (currentMode === 'tab') {
      sections.forEach((s) => {
        s.classList.toggle('tab-active', s.id === id);
      });
    }
  }

  function setMode(mode) {
    currentMode = mode;
    document.body.classList.toggle('tab-mode', mode === 'tab');
    modeBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.mode === mode);
    });
    if (mode === 'tab') {
      setActiveNav(activeId);
      const targetEl = document.getElementById(activeId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      sections.forEach((s) => s.classList.remove('tab-active'));
    }
  }

  navPills.forEach((pill) => {
    pill.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = pill.dataset.target;
      setActiveNav(targetId);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  // Scroll spy for scroll mode
  const observer = new IntersectionObserver(
    (entries) => {
      if (currentMode !== 'scroll') return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveNav(entry.target.id);
        }
      });
    },
    { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 }
  );
  sections.forEach((s) => observer.observe(s));

  // Lightbox for all .fig images
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  const lbCap = document.getElementById('lightbox-cap');
  const lbClose = document.getElementById('lightbox-close');

  function openLightbox(src, cap) {
    lbImg.src = src;
    lbImg.alt = cap || '';
    lbCap.textContent = cap || '';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.fig').forEach((fig) => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      const cap = fig.querySelector('figcaption');
      if (img) {
        openLightbox(img.src, cap ? cap.textContent.trim() : img.alt);
      }
    });
  });

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });
})();
