// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.
document.addEventListener('DOMContentLoaded', function() {
  const viewer = document.getElementById('fullscreen-viewer');
  if (viewer) {
    const image = viewer.querySelector('img');
    const label = viewer.querySelector('#gallery-label');
    document.querySelectorAll('.gallery-open').forEach(button => {
      button.addEventListener('click', () => {
        const source = button.querySelector('img');
        image.src = source.currentSrc || source.src;
        label.textContent = source.alt;
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', () => viewer.close());
  }

  const abbrs = document.querySelectorAll('abbr[data-title]');
  const tooltip = document.getElementById('abbr-tooltip');

  abbrs.forEach(abbr => {
    abbr.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();

      const title = this.getAttribute('data-title');
      const rect = this.getBoundingClientRect();

      tooltip.style.display = 'block';
      tooltip.style.position = 'fixed';
      tooltip.textContent = title;
      tooltip.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - tooltip.offsetWidth - 12))}px`;
      const fitsBelow = rect.bottom + tooltip.offsetHeight + 20 <= window.innerHeight;
      const top = fitsBelow ? rect.bottom + 8 : rect.top - tooltip.offsetHeight - 8;
      tooltip.style.top = Math.max(12, top) + 'px';

      setTimeout(() => {
        tooltip.style.opacity = '1';
      }, 10);

      const hideTooltip = () => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
          tooltip.style.display = 'none';
        }, 200);
        document.removeEventListener('click', hideTooltip);
      };

      document.addEventListener('click', hideTooltip);
    });
  });

  document.querySelectorAll('.project-toolkit .tool-group ul').forEach(list => {
    if (list.children.length < 2) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tool-list-toggle';
    button.textContent = 'Voir la suite';
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const expanded = list.classList.toggle('is-expanded');
      button.textContent = expanded ? 'Réduire' : 'Voir la suite';
      button.setAttribute('aria-expanded', String(expanded));
    });
    list.after(button);
  });
});

const sections = document.querySelectorAll("section");
function showSectionOnScroll() {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      section.style.animationPlayState = "running";
    }
  });
}
window.addEventListener("scroll", showSectionOnScroll);
window.addEventListener("load", showSectionOnScroll);

// Copyright © 2026 RZU Informatique.
