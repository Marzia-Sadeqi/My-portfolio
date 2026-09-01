(function () {

    const serviceCards =
        document.querySelectorAll(
            ".services2-card"
        );


    serviceCards.forEach(card => {

        card.addEventListener(
            "mousemove",
            function (e) {

                if (
                    window.innerWidth <= 800
                ) {
                    return;
                }


                const rect =
                    card.getBoundingClientRect();


                const x =
                    e.clientX -
                    rect.left;


                const y =
                    e.clientY -
                    rect.top;


                const centerX =
                    rect.width / 2;


                const centerY =
                    rect.height / 2;


                const rotateX =
                    (y - centerY) / 80;


                const rotateY =
                    (centerX - x) / 80;


                card.style.transform =
                    `
                    perspective(1000px)
                    rotateX(${rotateX}deg)
                    rotateY(${rotateY}deg)
                    translateY(-4px)
                    `;

            }
        );


        card.addEventListener(
            "mouseleave",
            function () {

                card.style.transform = "";

            }
        );

    });

})();



// ===================================================
// (merged from second inline <script> block)
// ===================================================


    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    });

    // Scroll reveal
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {threshold:0.1, rootMargin:"0px 0px -35px 0px"});

    document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

    // Active navigation
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-links a");

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.remove("active"));
          const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
          if (active) active.classList.add("active");
        }
      });
    }, {threshold:0.35});

    sections.forEach(section => sectionObserver.observe(section));

    // Project toggle
    const projectToggle = document.getElementById("projectToggle");
    const hiddenProjects = document.querySelectorAll(".project-card.hidden");

    let projectsExpanded = false;

    projectToggle.addEventListener("click", () => {
      projectsExpanded = !projectsExpanded;

      hiddenProjects.forEach(project => {
        project.style.display = projectsExpanded ? "block" : "none";
      });

      projectToggle.textContent = projectsExpanded
        ? "Show Less ↑"
        : "View All Projects ↓";
    });

    // Contact form — sends the enquiry to WhatsApp and shows confirmation
    document.getElementById("contactForm").addEventListener("submit", (event) => {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const service = document.getElementById("service").value;
      const message = document.getElementById("message").value;

      const text =
        `New Project Inquiry:%0A` +
        `• *Name:* ${encodeURIComponent(name)}%0A` +
        `• *Email:* ${encodeURIComponent(email)}%0A` +
        `• *Service:* ${encodeURIComponent(service)}%0A` +
        `• *Project Details:* ${encodeURIComponent(message)}`;

      // WhatsApp QR/share link — replace with https://wa.me/<countrycode+number>?text=${text} once a direct number is set
      window.open("https://wa.me/qr/XP36TV3XCGW7M1", "_blank");

      const button = event.currentTarget.querySelector(".submit");
      const original = button.textContent;

      button.textContent = "Message Sent ✓";
      button.style.background = "#4f8b5b";

      setTimeout(() => {
        button.textContent = original;
        button.style.background = "";
        event.currentTarget.reset();
      }, 2200);
    });

    // Mobile navigation — clean, class-based dropdown (no inline style hacks)
    const menuToggle = document.getElementById("menuToggle");
    const navLinksContainer = document.getElementById("navLinks");
    const navOverlay = document.getElementById("navOverlay");

    function closeMenu() {
      menuToggle.setAttribute("aria-expanded", "false");
      navLinksContainer.classList.remove("open");
      navOverlay.classList.remove("visible");
      document.body.classList.remove("menu-open");
    }

    function openMenu() {
      menuToggle.setAttribute("aria-expanded", "true");
      navLinksContainer.classList.add("open");
      navOverlay.classList.add("visible");
      document.body.classList.add("menu-open");
    }

    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeMenu() : openMenu();
    });

    // Close when a nav link is clicked
    navLinksContainer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close when tapping outside the menu
    navOverlay.addEventListener("click", closeMenu);

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeMenu();
    });

    // Close automatically if the viewport is resized back to desktop width
    window.addEventListener("resize", () => {
      if (window.innerWidth > 950 && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
      }
    });

    




