// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.
document.addEventListener('DOMContentLoaded', () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const card = entry.target;
            observer.unobserve(card);
            card.animate([
                { opacity: 0, transform: 'translateY(12px)' },
                { opacity: 1, transform: 'translateY(0)' }
            ], { duration: 480, easing: 'ease-out' });
            card.querySelector('i')?.animate([
                { transform: 'scale(.85)' },
                { transform: 'scale(1.08)' },
                { transform: 'scale(1)' }
            ], { duration: 560, easing: 'ease-out' });
        }
    });
    document.querySelectorAll('#work .media').forEach(card => observer.observe(card));
});

// Copyright © 2026 RZU Informatique.
