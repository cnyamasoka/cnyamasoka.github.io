const menu = document.querySelector('.menu');
const nav = document.querySelector('.navlinks');
if (menu && nav) {
  menu.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.textContent = isOpen ? 'Close' : 'Menu';
  });
}
document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>window.print()));
