const menu = document.getElementById('menu');
const filters = [...document.querySelectorAll('[data-filter]')];
const projects = [...document.querySelectorAll('[data-project]')];
const count = document.getElementById('count');
const isPT = document.documentElement.lang === 'pt-BR';
function expand(value) {
  menu.setAttribute('aria-expanded', String(value));
}
menu.addEventListener('click', () => expand(menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    expand(false);
    menu.focus();
  }
});
document.querySelector('nav').addEventListener('click', () => expand(false));
function show(category) {
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === category)));
  let total = 0;
  projects.forEach(item => {
    item.hidden = category !== 'all' && item.dataset.status !== category;
    if (!item.hidden) total++;
  });
  count.textContent = total + (isPT ? ' projetos visíveis' : ' projects shown');
}
filters.forEach(b => b.addEventListener('click', () => show(b.dataset.filter)));
document.querySelectorAll('[data-demos]').forEach(a => a.addEventListener('click', () => show('demo')));
show('all');
