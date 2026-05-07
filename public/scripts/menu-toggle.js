document.addEventListener('DOMContentLoaded', () => {
  const navToggle = document.querySelector('.nav-toggle');
  const mainNavigation = document.getElementById('main-navigation');

  if (navToggle && mainNavigation) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      mainNavigation.classList.toggle('active');
      mainNavigation.setAttribute('aria-hidden', String(isExpanded));
    });
  }

  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener('click', () => {
      const menuItem = toggle.closest('.menu-item');
      if (!menuItem) return;
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!isExpanded));
      menuItem.classList.toggle('open');
    });
  });
});
