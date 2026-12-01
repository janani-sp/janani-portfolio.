
/* ==========================================
   JANANI S. - PORTFOLIO JAVASCRIPT
   Interactive Features & Animations
   ========================================== */

document.addEventListener("DOMContentLoaded", function () {

    // ======================================
    // 1. MOBILE NAVIGATION MENU
    // ======================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        // Close menu after clicking a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            });

        });

        // Close menu when clicking outside

        document.addEventListener("click", function (event) {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            }

        });

        // Close menu using Escape key

        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {

                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );
            }

        });
    }


    // ======================================
    // 2. SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll("[data-reveal]");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!prefersReducedMotion && "IntersectionObserver" in window) {

        document.body.classList.add("reveal-ready");

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("is-visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -35px 0px"
            }
        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    }


    // ======================================
    // 3. SMOOTH SECTION NAVIGATION
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({
                    behavior: prefersReducedMotion ? "auto" : "smooth",
                    block: "start"
                });

                // Update the browser URL

                history.replaceState(null, "", targetId);

            }

        });

    });


    // ======================================
    // 4. CONTACT FORM
    // ======================================

    const contactForm = document.getElementById("contact-form");

    const formStatus = document.getElementById("form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name")?.value.trim();

            const email = document.getElementById("email")?.value.trim();

            const message = document.getElementById("message")?.value.trim();

            // Check required fields

            if (!name || !email || !message) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please complete all the fields.";
                }

                return;
            }

            // Validate email format

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                if (formStatus) {
                    formStatus.textContent =
                        "Please enter a valid email address.";
                }

                return;
            }

            // Prepare email content

            const recipient = "jananisp25@gmail.com";

            const subject = encodeURIComponent(
                "Portfolio Contact - " + name
            );

            const body = encodeURIComponent(
                "Hello Janani,\n\n" +
                "Name: " + name + "\n" +
                "Email: " + email + "\n\n" +
                "Message:\n" + message
            );

            const mailtoLink =
                `mailto:${recipient}?subject=${subject}&body=${body}`;

            if (formStatus) {

                formStatus.textContent =
                    "Opening your email application...";

            }

            // Open the visitor's email application

            window.location.href = mailtoLink;

        });

    }


    // ======================================
    // 5. BACK TO TOP BUTTON
    // ======================================

    const backToTop = document.querySelector(
        "#back-to-top, .back-to-top"
    );

    if (backToTop) {

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? "auto" : "smooth"
            });

        });

        window.addEventListener("scroll", function () {

            if (window.scrollY > 400) {

                backToTop.classList.add("visible");

            } else {

                backToTop.classList.remove("visible");

            }

        });

    }


    // ======================================
    // 6. PROJECT CARD INTERACTIONS
    // ======================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transition = "transform 0.3s ease";

        });

    });


    // ======================================
    // 7. FOOTER COPYRIGHT YEAR
    // ======================================

    const copyrightYear = document.querySelector(
        "[data-current-year]"
    );

    if (copyrightYear) {

        copyrightYear.textContent = new Date().getFullYear();

    }


    // ======================================
    // 8. PAGE INITIALIZATION
    // ======================================

    console.log(
        "Janani's Portfolio Loaded Successfully!"
    );

});
