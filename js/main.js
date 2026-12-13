const menu = document.querySelector('button');
const nav = document.querySelector('nav');
const mobile = matchMedia('(max-width: 880px)');
function toggleMenu(open) {
  menu.hidden = !mobile.matches;
  menu.setAttribute('aria-expanded', String(open));
  nav.hidden = mobile.matches && !open;
}
toggleMenu(false);
mobile.addEventListener('change', () => toggleMenu(false));
menu.onclick = () => toggleMenu(nav.hidden);
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
const links = [...nav.querySelectorAll('a')];
function highlight() {
  const current = links.filter(link => document.querySelector(link.hash).getBoundingClientRect().top <= 125).pop();
  links.forEach(link => {
    if (link === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
highlight();
window.addEventListener('scroll', highlight, {passive:true});
for (const [id, guide] of Object.entries(guias)) {
  if (guide.status !== 'published' || !guide.url) continue;
  const link = document.createElement('a');
  link.href = guide.url;
  link.textContent = 'Ver guía';
  link.className = 'state';
  link.setAttribute('aria-describedby', id);
  document.querySelector('#' + id + ' .state').replaceWith(link);
}
