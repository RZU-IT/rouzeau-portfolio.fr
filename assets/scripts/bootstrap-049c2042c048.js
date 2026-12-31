if (location.hash || (performance.getEntriesByType('navigation')[0] || {}).type === 'back_forward') {
            document.documentElement.classList.add('restoring-scroll');
        }
