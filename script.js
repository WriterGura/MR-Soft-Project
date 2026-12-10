
/*MOBILE NAVIGATION MENU */

// Select the menu button and navigation links
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close the mobile navigation menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.innerHTML = isOpen ? "&times;" : "☰";

});


/*CLOSE MENU AFTER CLICKING A LINK */

// Select all navigation links
document.querySelectorAll(".nav-links a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    });

});


/*SCROLL-TO-TOP FUNCTIONALITY */

// Select the scroll-to-top button
const scrollTopButton = document.getElementById("scrollTop");

// Show or hide the button when scrolling
window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        scrollTopButton.style.display = "block";

    } else {

        scrollTopButton.style.display = "none";

    }

});


// Return to the top when the button is clicked
scrollTopButton.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/*AUTOMATIC COPYRIGHT YEAR*/

// Get the current year automatically
document.getElementById("year").textContent =
    new Date().getFullYear();


/*MEMBERSHIP FORM FUNCTIONALITY */

// Select the membership form
const contactForm = document.getElementById("contactForm");

// Handle form submission
contactForm.addEventListener("submit", function(event) {

    // Prevent the page from refreshing
    event.preventDefault();

    // Get the user's name
    const name = document.getElementById("name").value.trim();

    // Display a confirmation message
    alert(
        "Thank you, " + name +
        "! Your application has been received on this demo website."
    );

    // Clear the form after submission
    contactForm.reset();

});
