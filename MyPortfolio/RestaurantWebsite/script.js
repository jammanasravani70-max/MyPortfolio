
// Website Loaded Message
console.log("Welcome to Delicious Bites!");

// Footer Year Automatically Update
const footer = document.querySelector("footer p");

footer.innerHTML =
    `© ${new Date().getFullYear()} Delicious Bites. All Rights Reserved.`;

// Explore Menu Button
const menuButton = document.querySelector(".btn");

menuButton.addEventListener("click", function () {
    document.querySelector("#menu").scrollIntoView({
        behavior: "smooth"
    });
});

// Food Card Click Event
const foodCards = document.querySelectorAll(".food-card");

foodCards.forEach(function (card) {
    card.addEventListener("click", function () {
        const foodName = card.querySelector("h3").innerText;

        alert("You selected: " + foodName);
    });
});
// Order Now Button Functionality
const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.stopPropagation();

        const foodCard = button.closest(".food-card");
        const foodName = foodCard.querySelector("h3").innerText;

        alert("You selected " + foodName +
            ". Online ordering is coming soon!");
    });
});
// Contact Form Functionality
const contactForm = document.querySelector("#contactForm");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;

    alert("Thank you, " + name +
        "! Your message has been submitted successfully.");

    contactForm.reset();
});
