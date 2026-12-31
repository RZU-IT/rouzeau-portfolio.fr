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

// Site créé par RZD Informatique — © 2026
