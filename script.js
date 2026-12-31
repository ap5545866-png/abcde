
// Mobile Navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("show");
});

// Close menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("show");
    });
});


// Daily Health Tips
const tips = [
    "Drink water regularly throughout the day.",
    "Include fruits and vegetables in your meals.",
    "Take breaks from sitting and enjoy movement.",
    "Maintain a regular sleep routine.",
    "Spend time doing activities you enjoy.",
    "Take care of your mental wellbeing."
];

let currentTip = 0;

document.getElementById("nextTip").addEventListener("click", function() {

    currentTip++;

    if (currentTip >= tips.length) {
        currentTip = 0;
    }

    document.getElementById("tipText").textContent =
        tips[currentTip];

});


// Daily Healthy Habits
const checkboxes = document.querySelectorAll(
    ".habit-list input[type='checkbox']"
);

function updateHabits() {

    let completed = 0;

    checkboxes.forEach(function(box) {
        if (box.checked) {
            completed++;
        }
    });

    document.getElementById("habitProgress").textContent =
        "Completed: " + completed + " / " + checkboxes.length;
}

checkboxes.forEach(function(box) {
    box.addEventListener("change", updateHabits);
});


// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
        document.getElementById("formMessage").textContent =
            "Please fill in all fields.";
        return;
    }

    document.getElementById("formMessage").textContent =
        "Thank you, " + name + "! Your message has been received in this demo.";

    contactForm.reset();

});
