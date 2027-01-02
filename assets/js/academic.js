(() => {
  const nav = document.querySelector('#nav');
  const menu = document.querySelector('.menu');
  const mobile = matchMedia('(max-width: 720px)');

  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
    nav.hidden = mobile.matches && !open;
  }
  function adaptMenu() {
    menu.hidden = !mobile.matches;
    setMenu(false);
  }
  adaptMenu();
  mobile.addEventListener('change', adaptMenu);
  menu.addEventListener('click', () => setMenu(nav.hidden));
  document.addEventListener('click', event => {
    if (mobile.matches && !nav.hidden && !menu.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
  document.querySelector('.mast').addEventListener('focusout', event => {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMenu(false);
  });

  const filters = document.querySelector('.filters');
  if (!filters) return;

  const sections = [...nav.querySelectorAll('a')]
    .filter(a => a.hash && document.getElementById(a.hash.slice(1)));
  let current;
  function updateSection() {
    const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    let active = sections.reduce((prev, link) => {
      const y = document.getElementById(link.hash.slice(1)).getBoundingClientRect().top;
      return y <= Math.min(innerHeight * 0.3, 180) ? link : prev;
    }, sections[0]);
    if (end) {
      const education = document.getElementById('education');
      const showingEducation = location.hash === '#education' &&
        education.getBoundingClientRect().top >= nav.parentElement.offsetHeight - 1;
      active = showingEducation ? nav.querySelector('[href$="#education"]') : sections[sections.length - 1];
    }
    if (active === current) return;
    current = active;
    for (const link of sections) {
      if (link === active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  addEventListener('scroll', updateSection, {passive: true});
  addEventListener('resize', updateSection);
  addEventListener('load', updateSection);
  addEventListener('hashchange', updateSection);
  updateSection();

  const papers = document.querySelectorAll('.paper');
  const note = document.querySelector('.note');
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const filter = button.dataset.filter;
    let count = 0;
    let showNote = false;
    for (const item of papers) {
      item.hidden = filter !== 'all' && item.dataset.status !== filter;
      if (!item.hidden) {
        count++;
        if (item.querySelector('sup')) showNote = true;
      }
    }
    note.hidden = !showNote;
    for (const item of filters.querySelectorAll('button')) {
      item.setAttribute('aria-pressed', String(item === button));
    }
    document.querySelector('#result-count').textContent = count + (count === 1 ? ' paper' : ' papers');
    updateSection();
  });
  filters.hidden = false;
})();
