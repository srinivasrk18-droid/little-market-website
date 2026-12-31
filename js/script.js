
function toggleMenu() {
    const navbar = document.getElementById("navbar");
    navbar.classList.toggle("active");
}

// Close mobile menu after clicking a link
document.querySelectorAll("#navbar a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navbar")
            .classList.remove("active");
    });
});

// Demo cart interaction
function addToCart(productName) {
    alert(productName + " added to your shopping list!");
}
