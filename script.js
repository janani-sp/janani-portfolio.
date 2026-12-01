
/* ==========================================
   JANANI S. - PORTFOLIO JAVASCRIPT
   Interactive Features & Animations
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    // ======================================
    // 1. MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    function closeMenu() {
        if (!menuToggle || !navLinks) return;

        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function (event) {

            event.stopPropagation();

            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", closeMenu);

        });

        document.addEventListener("click", function (event) {

            if (
                !navLinks.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }

        });
    }


    // ======================================
    // 2. SCROLL REVEAL ANIMATIONS
    // ======================================

    const revealElements = document.querySelectorAll("[data-reveal]");

    if (
        !prefersReducedMotion &&
        "IntersectionObserver" in window
    ) {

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

            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);

            if (targetSection) {

                event.preventDefault();

                targetSection.scrollIntoView({

                    behavior: prefersReducedMotion ? "auto" : "smooth",

                    block: "start"

                });

                history.replaceState(null, "", targetId);
            }

        });

    });


    // ======================================
    // 4. CERTIFICATE CATEGORY FILTERS
    // ======================================

    const certFilters = document.querySelectorAll(".cert-filter");

    const certCards = document.querySelectorAll(".cert-card");

    certFilters.forEach(function (filterButton) {

        filterButton.addEventListener("click", function () {

            const selectedCategory = filterButton.dataset.filter;

            // Update active filter button

            certFilters.forEach(function (button) {

                button.classList.remove("active");

                button.setAttribute("aria-pressed", "false");

            });

            filterButton.classList.add("active");

            filterButton.setAttribute("aria-pressed", "true");


            // Show matching certificates

            certCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                const shouldShow =
                    selectedCategory === "all" ||
                    selectedCategory === cardCategory;

                if (shouldShow) {

                    card.classList.remove("is-hidden");

                    card.style.animation = "none";

                    // Restart the entrance animation

                    void card.offsetWidth;

                    card.style.animation =
                        prefersReducedMotion
                            ? "none"
                            : "fadeUp 0.45s ease both";

                } else {

                    card.classList.add("is-hidden");

                }

            });

        });

    });


    // ======================================
    // 5. CERTIFICATE IMAGE PREVIEW
    // ======================================

    const certModal = document.getElementById("cert-modal");

    const certModalImage = document.getElementById("cert-modal-image");

    const certPreviewButtons = document.querySelectorAll(
        "[data-cert-preview]"
    );

    const certCloseButtons = document.querySelectorAll(
        "[data-cert-close]"
    );

    let previousFocusElement = null;


    function openCertificate(imagePath, triggerElement) {

        if (!certModal || !certModalImage) return;

        previousFocusElement = triggerElement;

        certModalImage.src = imagePath;

        certModalImage.alt = "Certificate preview";

        certModal.classList.add("open");

        certModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        const closeButton = certModal.querySelector(".cert-modal-close");

        if (closeButton) {
            closeButton.focus();
        }

    }


    function closeCertificate() {

        if (!certModal || !certModalImage) return;

        certModal.classList.remove("open");

        certModal.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        certModalImage.src = "";

        if (previousFocusElement) {
            previousFocusElement.focus();
            previousFocusElement = null;
        }

    }


    // Open certificate from image or button

    certPreviewButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const imagePath = button.dataset.certPreview;

            if (imagePath) {

                openCertificate(imagePath, button);

            }

        });

    });


    // Close certificate using close button or backdrop

    certCloseButtons.forEach(function (button) {

        button.addEventListener("click", closeCertificate);

    });


    // Close using Escape key

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            certModal &&
            certModal.classList.contains("open")
        ) {

            closeCertificate();

        }

    });


    // ======================================
    // 6. CONTACT FORM
    // ======================================

    const contactForm = document.getElementById("contact-form");

    const formStatus = document.getElementById("form-status");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name")?.value.trim();

            const email = document.getElementById("email")?.value.trim();

            const message = document.getElementById("message")?.value.trim();


            if (!name || !email || !message) {

                if (formStatus) {

                    formStatus.textContent =
                        "Please complete all the fields.";

                }

                return;
            }


            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {

                if (formStatus) {

                    formStatus.textContent =
                        "Please enter a valid email address.";

                }

                return;
            }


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

            window.location.href = mailtoLink;

        });

    }


    // ======================================
    // 7. BACK TO TOP BUTTON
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
    // 8. PROJECT CARD INTERACTIONS
    // ======================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transition = "transform 0.3s ease";

        });

    });


    // ======================================
    // 9. FOOTER COPYRIGHT YEAR
    // ======================================

    const copyrightYear = document.querySelector(
        "[data-current-year]"
    );

    if (copyrightYear) {

        copyrightYear.textContent = new Date().getFullYear();

    }


    // ======================================
    // 10. PAGE INITIALIZATION
    // ======================================

    console.log(
        "Janani's Portfolio Loaded Successfully!"
    );

});
