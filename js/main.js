// Aggie UX Documentation Site - Main JavaScript

document.addEventListener('DOMContentLoaded', function () {
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  const sidebar = document.querySelector('.sidebar');

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      mainNav.classList.toggle('open');
      sidebar.classList.toggle('open');
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
    });
  }

  // Sidebar active state based on scroll position
  const sections = document.querySelectorAll('.section[id]');
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a');

  function updateActiveSection() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        sidebarLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveSection);
  updateActiveSection();

  // Tabs functionality
  const tabGroups = document.querySelectorAll('[data-tabs]');

  tabGroups.forEach(function (group) {
    const tabs = group.querySelectorAll('.tab');
    const contents = group.querySelectorAll('.tab-content');

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        const target = this.getAttribute('data-target');

        tabs.forEach(function (t) { t.classList.remove('active'); });
        contents.forEach(function (c) { c.classList.remove('active'); });

        this.classList.add('active');
        var targetEl = document.getElementById(target);
        if (targetEl) {
          targetEl.classList.add('active');
        }
      });
    });
  });

  // Smooth scroll for sidebar links
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        var headerOffset = 80;
        var elementPosition = targetEl.getBoundingClientRect().top;
        var offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });

        // Close mobile nav if open
        if (mainNav) mainNav.classList.remove('open');
        if (sidebar) sidebar.classList.remove('open');
      }
    });
  });
});
