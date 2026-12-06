
// ==============================
// 1. WELCOME BUTTON
// ==============================

const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", function () {
    console.log("Welcome to my digital resume!");
});


// ==============================
// 2. ACTIVE NAVIGATION LINK
// ==============================

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });
});


// ==============================
// 3. MOBILE NAVIGATION
// ==============================

const navbar = document.querySelector(".navbar");
const navigation = document.querySelector(".nav-links");

// Create mobile menu button
const menuButton = document.createElement("button");

menuButton.textContent = "☰";
menuButton.classList.add("menu-toggle");

navbar.appendChild(menuButton);

// Toggle navigation menu
menuButton.addEventListener("click", function () {

    navigation.classList.toggle("show");

});


// Close menu after clicking a link
navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        navigation.classList.remove("show");
    });

});


// ==============================
// 4. AUTOMATIC COPYRIGHT YEAR
// ==============================

const footer = document.querySelector("footer");

footer.innerHTML = `
    <p>© ${new Date().getFullYear()}
    Jurys Jacob Bonifacio. All Rights Reserved.</p>
`;


// ==============================
// 5. CONSOLE MESSAGE
// ==============================

console.log("BONIFACIO Digital Resume loaded successfully!");
