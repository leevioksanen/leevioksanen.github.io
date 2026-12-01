const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const subject = encodeURIComponent("Portfolio contact from " + name);
        const body = encodeURIComponent(
            "Name: " + name + "\nEmail: " + email + "\n\n" + message
        );

        window.location.href = "mailto:leevi7.oksanen@gmail.com?subject=" + subject + "&body=" + body;
    });
}

document.querySelectorAll("#year").forEach(function (year) {
    year.textContent = new Date().getFullYear();
});


// Mobile navigation shared by every page.
const menuToggle = document.querySelector(".menu-toggle");
const siteNavigation = document.querySelector(".navigation");

if (menuToggle && siteNavigation) {
    menuToggle.addEventListener("click", function () {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        menuToggle.setAttribute("aria-expanded", String(!isOpen));
        menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
        siteNavigation.classList.toggle("is-open", !isOpen);
        document.querySelector(".site-header").classList.toggle("menu-open", !isOpen);
    });

    siteNavigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            siteNavigation.classList.remove("is-open");
            document.querySelector(".site-header").classList.remove("menu-open");
        });
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation");
            siteNavigation.classList.remove("is-open");
            document.querySelector(".site-header").classList.remove("menu-open");
        }
    });
}


/* Open project images in a full-screen lightbox. */
const lightboxTriggers = document.querySelectorAll("[data-lightbox]");

if (lightboxTriggers.length) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox-overlay";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image preview");
    lightbox.innerHTML = `
        <button class="lightbox-close" type="button" aria-label="Close image preview">&times;</button>
        <img class="lightbox-image" alt="">
    `;
    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox-image");
    const closeButton = lightbox.querySelector(".lightbox-close");

    function closeLightbox() {
        lightbox.classList.remove("is-visible");
        document.body.classList.remove("lightbox-open");
        lightboxImage.removeAttribute("src");
    }

    lightboxTriggers.forEach(function (trigger) {
        trigger.addEventListener("click", function () {
            const image = trigger.querySelector("img");
            if (!image) return;

            lightboxImage.src = image.currentSrc || image.src;
            lightboxImage.alt = image.alt;
            lightbox.classList.add("is-visible");
            document.body.classList.add("lightbox-open");
            closeButton.focus();
        });
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") closeLightbox();
    });
}

/* Back-to-top links always return to the absolute top of the document. */
document.querySelectorAll(".back-top").forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
});


/* Header changes from transparent to the warm light surface after scrolling. */
const siteHeader = document.querySelector(".site-header");

function updateHeaderAppearance() {
    if (!siteHeader) return;
    siteHeader.classList.toggle("is-scrolled", window.scrollY > 40);
}

window.addEventListener("scroll", updateHeaderAppearance, { passive: true });
updateHeaderAppearance();
