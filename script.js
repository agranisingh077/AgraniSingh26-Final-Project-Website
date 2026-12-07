const products = [
    {
        image: "images/product-01.jpg",
        name: "Personalised Resin Frame"
    },
    {
        image: "images/product-05.jpg",
        name: "Handcrafted Celebration Piece"
    },
    {
        image: "images/product-07.jpg",
        name: "Custom Resin Tray"
    }
];

let currentProduct = 0;

const carouselImage = document.getElementById("carousel-image");
const carouselName = document.getElementById("carousel-name");
const nextButton = document.getElementById("next");
const previousButton = document.getElementById("previous");

function showProduct() {
    if (carouselImage && carouselName) {
        carouselImage.setAttribute("src", products[currentProduct].image);
        carouselName.textContent = products[currentProduct].name;
    }
}

if (nextButton) {
    nextButton.addEventListener("click", function () {
        currentProduct = (currentProduct + 1) % products.length;
        showProduct();
    });
}

if (previousButton) {
    previousButton.addEventListener("click", function () {
        currentProduct = (currentProduct - 1 + products.length) % products.length;
        showProduct();
    });
}
