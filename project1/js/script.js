// Simple fade-in animation on page load
window.addEventListener("load", () => {
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 0.8s ease";
    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);
});

// Input focus animation
const inputs = document.querySelectorAll("main input");

inputs.forEach((input) => {
    input.addEventListener("focus", () => {
        input.style.transform = "scale(1.03)";
        input.style.transition = "0.3s ease";
    });

    input.addEventListener("blur", () => {
        input.style.transform = "scale(1)";
    });
});

// Header hover animation
const menuItems = document.querySelectorAll("header ul li");

menuItems.forEach((item) => {
    item.addEventListener("mouseenter", () => {
        item.style.transform = "translateY(-2px)";
        item.style.transition = "0.2s ease";
    });

    item.addEventListener("mouseleave", () => {
        item.style.transform = "translateY(0)";
    });
});
