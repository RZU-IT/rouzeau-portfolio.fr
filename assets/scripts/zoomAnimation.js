// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.
document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const blocks = document.querySelectorAll('#zoom h2, #zoom .row > div');
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer.unobserve(entry.target);
            entry.target.animate([
                { opacity: 0, transform: 'translateY(14px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 460, easing: 'ease-out' });
        }
    });
    blocks.forEach(block => observer.observe(block));
});

// Copyright © 2026 RZU Informatique.
