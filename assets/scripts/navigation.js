// Be careful when changing this website or this JavaScript file. Retest JavaScript regularly to catch regressions.
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const targetId = this.getAttribute("href").replace("#", "");
            const target = document.getElementById(targetId);

            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
                });
            }
        });
    });
});

window.addEventListener("pageshow", function () {
    window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
            document.documentElement.classList.remove("restoring-scroll");
        });
    });
});

// Copyright © 2026 RZU Informatique.
