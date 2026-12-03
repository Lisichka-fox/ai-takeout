const status = document.querySelector('.copy-status');
document.querySelectorAll('.copy').forEach(button => {
  button.addEventListener('click', async () => {
    const value = button.closest('.code-block').querySelector('pre code').textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = '已复制';
      status.textContent = '命令已复制';
      setTimeout(() => { button.textContent = '复制'; status.textContent = ''; }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(button.closest('.code-block').querySelector('pre code'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = '已选中命令，请长按或按 Ctrl/Cmd+C 复制';
    }
  });
});
const progress = document.querySelector('.reading-progress');
function updateProgress() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? Math.min(100, Math.max(0, window.scrollY / max * 100)) : 0}%`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
if ('IntersectionObserver' in window) {
  const links = [...document.querySelectorAll('.contents nav a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          const active = link.hash === `#${entry.target.id}`;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    });
  }, { rootMargin: '-12% 0px -65% 0px' });
  document.querySelectorAll('.chapter').forEach(section => observer.observe(section));
}
