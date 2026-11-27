document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => header && header.classList.toggle('scrolled', window.scrollY > 24), { passive: true });

  const hb = document.querySelector('.hamburger-btn');
  const drawer = document.querySelector('.nav-links-drawer');
  if (hb && drawer) {
    hb.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      hb.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      drawer.classList.remove('open');
      hb.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }));
  }

  const glideEls = document.querySelectorAll('.glide-in');
  if (glideEls.length) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); o.unobserve(entry.target); } });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
    glideEls.forEach(el => obs.observe(el));
  }

  document.querySelectorAll('.stat-counter').forEach(el => {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const target = parseFloat(el.dataset.target || el.textContent);
        const isDec = target % 1 !== 0;
        const t0 = performance.now();
        function step(now) {
          const p = Math.min((now - t0) / 1400, 1);
          const v = target * (1 - Math.pow(1 - p, 3));
          el.textContent = isDec ? v.toFixed(1) : Math.floor(v).toLocaleString();
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = isDec ? target.toFixed(1) : target.toLocaleString();
        }
        requestAnimationFrame(step);
        o.unobserve(el);
      });
    }, { threshold: 0.2 });
    obs.observe(el);
  });

  const tw = document.querySelector('.dynamic-typewriter');
  if (tw) {
    const phrases = ['Linen Tissue & Handwork.', 'Tussar & Matka Silk.', 'Mashru & Jamdani Drapes.', '99A Park Street Showroom.'];
    let pi = 0, ci = 0, del = false;
    function tick() {
      const cur = phrases[pi];
      tw.textContent = del ? cur.slice(0, --ci) : cur.slice(0, ++ci);
      let wait = del ? 35 : 65;
      if (!del && ci === cur.length) { del = true; wait = 1800; }
      else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; wait = 350; }
      setTimeout(tick, wait);
    }
    tick();
  }

  // Searchable Saree Catalogue + Fabric Filter
  const searchInput = document.querySelector('#sareeSearchInput');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  let activeCat = 'all';

  function applyFilters() {
    const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
    cards.forEach(card => {
      const cat = card.dataset.category || '';
      const text = (card.innerText + ' ' + (card.dataset.code || '')).toLowerCase();
      const matchCat = activeCat === 'all' || cat === activeCat;
      const matchQ = !q || text.includes(q);
      card.style.display = (matchCat && matchQ) ? 'flex' : 'none';
      if (matchCat && matchQ) card.classList.add('in-view');
    });
  }

  if (filterBtns.length) {
    filterBtns.forEach(btn => btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      activeCat = btn.dataset.filter;
      applyFilters();
    }));
  }
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  const vid = document.querySelector('.hero-video');
  const vBtn = document.querySelector('.video-control-btn');
  if (vid && vBtn) {
    vBtn.addEventListener('click', () => {
      if (vid.paused) { vid.play(); vBtn.innerHTML = '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>'; }
      else { vid.pause(); vBtn.innerHTML = '<svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>'; }
    });
  }

  document.querySelectorAll('.wa-enquiry-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = (form.querySelector('[name="name"]')?.value || '').trim();
      const fabric = (form.querySelector('[name="purpose"]')?.value || 'Tussar / Linen Tissue Saree').trim();
      const code = (form.querySelector('[name="code"]')?.value || '').trim();
      const msg = (form.querySelector('[name="message"]')?.value || '').trim();
      const lines = [
        `Namaste Sneha Sarees!`,
        `Name: ${name || 'Shopper'}`,
        `Collection: ${fabric}`,
        code ? `Saree Code: ${code}` : '',
        msg ? `Details: ${msg}` : ''
      ].filter(Boolean).join('\n');
      window.open(`https://wa.me/918282977746?text=${encodeURIComponent(lines)}`, '_blank', 'noopener');
    });
  });
});
