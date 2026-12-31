// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.
document.addEventListener('DOMContentLoaded', () => {
    const links = Array.from(document.querySelectorAll('.nav-indicators .nav-link'));
    const sections = links.map(link => document.getElementById(link.hash.slice(1)));
    let current = null;
    let pending = false;

    function updateNavigation() {
        pending = false;
        const height = window.innerHeight;
        let active = links[0];
        const visible = [];
        sections.forEach((section, index) => {
            if (!section) return;
            const rect = section.getBoundingClientRect();
            if (rect.top <= height * .35) active = links[index];
            if (rect.top < height && rect.bottom > 0) visible.push(section);
        });
        if (window.scrollY + height >= document.documentElement.scrollHeight - 2) {
            active = links[links.length - 1];
        }
        visible.forEach(section => section.classList.add('visible'));
        if (current === active) return;
        current?.classList.remove('active');
        current?.removeAttribute('aria-current');
        active?.classList.add('active');
        active?.setAttribute('aria-current', 'location');
        current = active;
    }

    function onChange() {
        if (pending) return;
        pending = true;
        window.requestAnimationFrame(updateNavigation);
    }

    window.addEventListener('scroll', onChange, { passive: true });
    window.addEventListener('resize', onChange);
    window.addEventListener('pageshow', onChange);
    updateNavigation();
});

// Copyright © 2026 RZU Informatique.
