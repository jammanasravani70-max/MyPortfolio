
// ===============================
// SHOPPING CART
// ===============================

let cart = [];

const cartCountDisplay = document.getElementById("cart-count");
const cartItemsContainer = document.getElementById("cart-items");
const cartTotalDisplay = document.getElementById("cart-total");
const emptyCartMessage = document.getElementById("empty-cart");
const checkoutButton = document.getElementById("checkout-btn");

const productCards = Array.from(
    document.querySelectorAll(".product-card")
);

const productContainer = document.querySelector(".product-container");

// Add Products to Cart
productCards.forEach(function(card) {

    const button = card.querySelector("button");

    button.addEventListener("click", function() {

        const productName = card.querySelector("h3").innerText;
        const priceText = card.querySelector("h4").innerText;
        const price = Number(priceText.replace(/[^\d.]/g, ""));

        const existingProduct = cart.find(function(item) {
            return item.name === productName;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: productName,
                price: price,
                quantity: 1
            });
        }

        displayCart();
    });
});


// Display Cart
function displayCart() {

    cartItemsContainer.innerHTML = "";

    let totalAmount = 0;
    let totalQuantity = 0;

    cart.forEach(function(item, index) {

        const itemTotal = item.price * item.quantity;

        totalAmount += itemTotal;
        totalQuantity += item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="cart-item">
                <span>${item.name}</span>
                <span>₹${item.price.toLocaleString("en-IN")}</span>
                <span>Qty: ${item.quantity}</span>
                <span>₹${itemTotal.toLocaleString("en-IN")}</span>

                <button class="remove-btn" data-index="${index}">
                    Remove
                </button>
            </div>
        `;
    });

    cartCountDisplay.innerText = totalQuantity;

    cartTotalDisplay.innerText =
        "₹" + totalAmount.toLocaleString("en-IN");

    emptyCartMessage.style.display =
        cart.length === 0 ? "block" : "none";

    // Remove Product
    const removeButtons =
        document.querySelectorAll(".remove-btn");

    removeButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const index = Number(button.dataset.index);

            cart.splice(index, 1);

            displayCart();
        });
    });
}


// Checkout
checkoutButton.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let totalAmount = 0;

    cart.forEach(function(item) {
        totalAmount += item.price * item.quantity;
    });

    alert(
        "Thank you for shopping with ShopEasy!\n" +
        "Your total amount is ₹" +
        totalAmount.toLocaleString("en-IN") +
        "\n\nThis is a demo checkout."
    );

    cart = [];
    displayCart();
});


// ===============================
// PRODUCT SEARCH
// ===============================

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchBtn");

const categoryButtons =
    document.querySelectorAll(".category-card");

let selectedCategory = "all";

// No Products Message
const noResults = document.createElement("p");

noResults.textContent = "No products found!";
noResults.style.display = "none";
noResults.style.width = "100%";
noResults.style.textAlign = "center";
noResults.style.padding = "20px";

productContainer.appendChild(noResults);


// Search and Category Filter
function searchProducts() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    let foundProducts = 0;

    productCards.forEach(function(card) {

        const productName =
            card.querySelector("h3").textContent.toLowerCase();

        const productCategory = card.dataset.category;

        const matchesSearch =
            productName.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {

            card.style.display = "";

            foundProducts++;

        } else {

            card.style.display = "none";
        }
    });

    noResults.style.display =
        foundProducts === 0 ? "block" : "none";
}


// Search Button
searchButton.addEventListener("click", searchProducts);


// Search while typing
searchInput.addEventListener("input", searchProducts);


// ===============================
// CATEGORY FILTER
// ===============================

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        selectedCategory = button.dataset.category;

        searchProducts();

    });
});


// ===============================
// SORT PRODUCTS BY PRICE
// ===============================

const sortDropdown =
    document.getElementById("sortProducts");


// Save Original Product Order
const originalProductOrder = [...productCards];


sortDropdown.addEventListener("change", function() {

    let sortedCards = [...productCards];

    if (sortDropdown.value === "low-high") {

        sortedCards.sort(function(a, b) {

            const priceA = Number(
                a.querySelector("h4").innerText.replace(/[^\d.]/g, "")
            );

            const priceB = Number(
                b.querySelector("h4").innerText.replace(/[^\d.]/g, "")
            );

            return priceA - priceB;
        });

    } else if (sortDropdown.value === "high-low") {

        sortedCards.sort(function(a, b) {

            const priceA = Number(
                a.querySelector("h4").innerText.replace(/[^\d.]/g, "")
            );

            const priceB = Number(
                b.querySelector("h4").innerText.replace(/[^\d.]/g, "")
            );

            return priceB - priceA;
        });

    } else {

        sortedCards = [...originalProductOrder];
    }

    sortedCards.forEach(function(card) {
        productContainer.insertBefore(card, noResults);
    });

    // Keep Search and Category Filter active
    searchProducts();
});
