(() => {
  const button = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-links');
  const nav = document.querySelector('.site-nav');
  if (!button || !menu || !nav) return;
  const icon = button.querySelector('i');
  const setOpen = open => {
    if (button.getAttribute('aria-expanded') === String(open)) return;
    button.setAttribute('aria-expanded', open);
    if (icon) icon.className = open ? 'fas fa-xmark' : 'fas fa-bars';
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('click', event => {
    if (!button.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  nav.addEventListener('focusout', event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  });

  const sections = Array.from(document.querySelectorAll('.home > section'));
  if (!sections.length) return;

  const paperToggle = document.querySelector('.paper-toggle');
  if (paperToggle) {
    const otherPapers = document.querySelectorAll('#paper-list .paper:not([data-featured])');
    const setExpanded = expanded => {
      for (const paper of otherPapers) paper.hidden = !expanded;
      paperToggle.setAttribute('aria-expanded', expanded);
      paperToggle.querySelector('span').textContent = expanded ? 'Collapse' : 'Expand';
    };
    setExpanded(false);
    paperToggle.hidden = false;
    paperToggle.addEventListener('click', () => {
      const expanded = paperToggle.getAttribute('aria-expanded') !== 'true';
      setExpanded(expanded);
      if (!expanded) {
        const title = document.getElementById('publications-title');
        if (title) title.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      highlightSection();
    });
  }

  const links = Array.from(menu.querySelectorAll('a[href*="#"]'));
  function highlightSection() {
    const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    // A tall viewport can show the last two sections at the same scroll position.
    const target = sections.find(section => '#' + section.id === location.hash);
    let current = sections.filter(section => section.getBoundingClientRect().top <= 110).pop() || sections[0];
    if (atEnd && target && target.getBoundingClientRect().top >= 70) {
      current = target;
    } else if (atEnd && window.scrollY > 0) {
      current = sections[sections.length - 1];
    }
    for (const link of links) {
      if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', highlightSection, { passive: true });
  window.addEventListener('resize', highlightSection);
  window.addEventListener('hashchange', highlightSection);
  highlightSection();
})();
