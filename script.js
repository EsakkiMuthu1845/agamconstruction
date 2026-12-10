
/* =====================================
   AGAM CONSTRUCTION
   NAVBAR JAVASCRIPT
===================================== */


// 1. SELECT HTML ELEMENTS

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");

const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".nav-link");


// 2. MOBILE MENU TOGGLE

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// 3. CLOSE MENU AFTER CLICKING A LINK

const allNavLinks = document.querySelectorAll(
    ".nav-link, .quote-btn"
);

allNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation"
        );

    });

});


// 4. NAVBAR SHADOW ON SCROLL

window.addEventListener("scroll", function () {

    if (window.scrollY > 30) {

        navbar.style.boxShadow =
            "0 5px 25px rgba(0, 0, 0, 0.08)";

    } else {

        navbar.style.boxShadow = "none";

    }

});


// 5. ACTIVE NAVIGATION LINK

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.classList.remove("active");

        });

        link.classList.add("active");

    });

});


// 6. CLOSE MOBILE MENU WHEN SCREEN RESIZES

window.addEventListener("resize", function () {

    if (window.innerWidth > 850) {

        navMenu.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});

const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const phone = document.getElementById("phone").value;
        const email = document.getElementById("email").value;
        const service = document.getElementById("service").value;
        const message = document.getElementById("message").value;

        const subject = encodeURIComponent("New Project Enquiry - AGAM");

        const body = encodeURIComponent(
            `Name: ${name}\n` +
            `Phone: ${phone}\n` +
            `Email: ${email}\n` +
            `Service: ${service}\n\n` +
            `Project Details:\n${message}`
        );

        window.location.href =
            `mailto:info@agamconstruction.com?subject=${subject}&body=${body}`;
    });
}
