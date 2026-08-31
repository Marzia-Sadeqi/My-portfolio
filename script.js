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

    // Mobile navigation
    const menuToggle = document.getElementById("menuToggle");
    const navLinksContainer = document.querySelector(".nav-links");

    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!open));
      document.body.classList.toggle("menu-open", !open);

      if (!open) {
        navLinksContainer.style.display = "flex";
        navLinksContainer.style.position = "fixed";
        navLinksContainer.style.top = "85px";
        navLinksContainer.style.left = "9px";
        navLinksContainer.style.right = "9px";
        navLinksContainer.style.padding = "12px";
        navLinksContainer.style.flexDirection = "column";
        navLinksContainer.style.alignItems = "stretch";
        navLinksContainer.style.background = "rgba(255,255,255,.98)";
        navLinksContainer.style.border = "1px solid var(--line)";
        navLinksContainer.style.borderRadius = "20px";
        navLinksContainer.style.boxShadow = "0 18px 50px rgba(17,19,16,.1)";
      } else {
        navLinksContainer.removeAttribute("style");
      }
    });

    navLinksContainer.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        if (window.innerWidth <= 950) {
          menuToggle.setAttribute("aria-expanded", "false");
          document.body.classList.remove("menu-open");
          navLinksContainer.removeAttribute("style");
        }
      });
    });

    




