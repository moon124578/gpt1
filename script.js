const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.desktop-nav');

menuButton?.addEventListener('click', () => {
  const isOpen = nav.style.display === 'flex';
  nav.style.display = isOpen ? 'none' : 'flex';
  nav.style.flexDirection = 'column';
  nav.style.gap = '.75rem';
  nav.style.position = 'absolute';
  nav.style.top = '64px';
  nav.style.right = '4vw';
  nav.style.padding = '1rem';
  nav.style.background = 'rgba(10, 18, 32, 0.95)';
  nav.style.border = '1px solid rgba(173, 196, 230, 0.16)';
  nav.style.borderRadius = '12px';
});
