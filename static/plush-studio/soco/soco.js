(() => {
  const articles = [...document.querySelectorAll('[data-pose]')];
  const choices = [...document.querySelectorAll('[data-select]')];
  if (!articles.length || articles.length !== choices.length) return;

  function show(code) {
    const active = articles.find(item => item.dataset.pose === code) || articles[0];
    articles.forEach(item => { item.hidden = item !== active; });
    choices.forEach(choice => {
      if (choice.dataset.select === active.dataset.pose) choice.setAttribute('aria-current', 'true');
      else choice.removeAttribute('aria-current');
    });
    document.title = `${active.querySelector('h2').textContent} · SOCO 坐姿毛绒`;
  }

  const selectFromAddress = () => show(location.hash.replace(/^#pose-/, ''));
  choices.forEach((choice, index) => {
    choice.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== choice.hash) history.pushState(null, '', choice.hash);
      show(choice.dataset.select);
    });
    choice.addEventListener('keydown', event => {
      const next = { ArrowRight: index + 1, ArrowDown: index + 1, ArrowLeft: index - 1, ArrowUp: index - 1, Home: 0, End: choices.length - 1 }[event.key];
      if (next === undefined || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      const target = choices[(next + choices.length) % choices.length];
      target.focus();
      target.click();
    });
  });
  document.documentElement.classList.add('js-ready');
  selectFromAddress();
  window.addEventListener('popstate', selectFromAddress);
  window.addEventListener('hashchange', selectFromAddress);

  articles.forEach(article => {
    const switches = [...article.querySelectorAll('[data-angle-select]')];
    switches.forEach(button => button.addEventListener('click', () => {
      article.dataset.angle = button.dataset.angleSelect;
      switches.forEach(control => control.setAttribute('aria-pressed', String(control === button)));
    }));
  });

  const dialog = document.querySelector('#zoom');
  if (typeof dialog?.showModal !== 'function') return;
  const large = document.querySelector('#zoom-image');
  const title = document.querySelector('#zoom-title');
  document.querySelectorAll('[data-zoom]').forEach(link => link.addEventListener('click', event => {
    if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    title.textContent = link.dataset.zoom;
    large.src = link.href;
    large.alt = link.querySelector('img').alt;
    dialog.showModal();
  }));
  document.querySelector('#close-zoom').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
})();
