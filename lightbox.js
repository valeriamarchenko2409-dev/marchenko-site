/* Просмотр рисунков и слайдов в полном размере по щелчку: элементы с атрибутом data-zoom */
{
  const box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Просмотр в полном размере');
  box.hidden = true;
  box.innerHTML = '<button class="lb-x" type="button" aria-label="Закрыть">×</button><div class="lb-in"></div><p class="lb-cap"></p>';
  document.body.appendChild(box);
  const inner = box.querySelector('.lb-in'), cap = box.querySelector('.lb-cap'), x = box.querySelector('.lb-x');
  let last = null;
  const open = el => {
    last = el;
    inner.innerHTML = '';
    let node;
    if (el.tagName === 'IMG') { node = new Image(); node.src = el.dataset.full || el.currentSrc || el.src; node.alt = el.alt; }
    else { node = el.cloneNode(true); node.removeAttribute('data-zoom'); node.removeAttribute('tabindex'); node.removeAttribute('style'); }
    inner.appendChild(node);
    cap.textContent = el.getAttribute('alt') || el.getAttribute('aria-label') || '';
    box.hidden = false; document.body.style.overflow = 'hidden'; x.focus();
  };
  const close = () => { box.hidden = true; inner.innerHTML = ''; document.body.style.overflow = ''; if (last) last.focus(); };
  document.querySelectorAll('[data-zoom]').forEach(el => {
    el.setAttribute('tabindex', '0');
    if (!el.getAttribute('role')) el.setAttribute('role', 'button');
    el.title = 'Нажмите, чтобы увеличить';
  });
  document.addEventListener('click', e => { const el = e.target.closest('[data-zoom]'); if (el && !box.contains(el)) { e.preventDefault(); open(el); } });
  document.addEventListener('keydown', e => {
    if (!box.hidden && e.key === 'Escape') { close(); return; }
    const el = e.target.closest && e.target.closest('[data-zoom]');
    if (el && box.hidden && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(el); }
  });
  box.addEventListener('click', e => { if (e.target === box || e.target === x || e.target === inner) close(); });
}
