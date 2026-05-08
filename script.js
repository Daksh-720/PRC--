document.addEventListener('DOMContentLoaded', () => {
  // Toggle QA cards
  document.querySelectorAll('.qa-question').forEach(q => {
    q.addEventListener('click', () => {
      const card = q.closest('.qa-card');
      card.classList.toggle('open');
    });
  });

  // Navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const target = btn.dataset.target;
      if (target === 'all') {
        document.querySelectorAll('.unit-section').forEach(s => s.style.display = '');
      } else {
        document.querySelectorAll('.unit-section').forEach(s => {
          s.style.display = s.id === target ? '' : 'none';
        });
      }
      document.querySelector('.no-results').style.display = 'none';
    });
  });

  // Search
  const searchBox = document.getElementById('searchBox');
  searchBox.addEventListener('input', () => {
    const query = searchBox.value.toLowerCase().trim();
    let anyVisible = false;
    document.querySelectorAll('.qa-card').forEach(card => {
      const text = card.textContent.toLowerCase();
      const match = !query || text.includes(query);
      card.style.display = match ? '' : 'none';
      if (match) anyVisible = true;
    });
    document.querySelectorAll('.unit-section').forEach(sec => {
      const visibleCards = sec.querySelectorAll('.qa-card:not([style*="display: none"])');
      sec.style.display = visibleCards.length ? '' : 'none';
    });
    document.querySelector('.no-results').style.display = anyVisible ? 'none' : 'block';
    // Reset nav
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('[data-target="all"]').classList.add('active');
  });

  // Expand/Collapse All
  document.getElementById('expandAll').addEventListener('click', () => {
    document.querySelectorAll('.qa-card').forEach(c => c.classList.add('open'));
  });
  document.getElementById('collapseAll').addEventListener('click', () => {
    document.querySelectorAll('.qa-card').forEach(c => c.classList.remove('open'));
  });

  // Scroll-triggered nav highlight
  const hero = document.querySelector('.hero');
  const nav = document.querySelector('.nav-bar');
  const observer = new IntersectionObserver(([e]) => {
    nav.style.boxShadow = e.isIntersecting ? 'none' : '0 4px 30px rgba(0,0,0,0.5)';
  }, { threshold: 0.1 });
  observer.observe(hero);
});
