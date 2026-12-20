document.querySelector('.theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.dataset.theme ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = current === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('theme', root.dataset.theme); } catch {}
});

// Load research previews only while they are visible.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const previews = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    }
  });
  document.querySelectorAll('.pub-thumb video').forEach(video => previews.observe(video));
}

if (window.renderMathInElement) {
  window.renderMathInElement(document.getElementById('main'), { throwOnError: false });
}
