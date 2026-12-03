const dialog = document.querySelector('#concept');
let previousFocus = null;
for (const trigger of document.querySelectorAll('[data-concept]')) {
  trigger.addEventListener('click', () => {
    previousFocus = trigger;
    dialog.showModal();
    document.body.classList.add('modal-open');
  });
}
dialog.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); previousFocus?.focus(); });
for (const button of document.querySelectorAll('[data-expand]')) {
  button.addEventListener('click', () => {
    const panel = document.getElementById(button.dataset.expand);
    const open = button.getAttribute('aria-expanded') === 'true';
    button.setAttribute('aria-expanded', String(!open));
    panel.hidden = open;
    button.querySelector('span').textContent = open ? '→' : '−';
  });
}
const header = document.querySelector('#header');
const hero = document.querySelector('#home');
function updateHeader(){
  header.classList.toggle('is-moving', window.scrollY > 8);
  header.classList.toggle('scrolled', hero.getBoundingClientRect().bottom <= header.offsetHeight + 4);
}
window.addEventListener('scroll', updateHeader, { passive:true });
window.addEventListener('resize', updateHeader);
updateHeader();
