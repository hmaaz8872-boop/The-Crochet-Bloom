// WHATSAPP NUMBER

const whatsappNumber = "923360875485";


// PRODUCT DATA

const products = [

    {
        id: 1,
        name: "Red Crochet Hair Accessories",
        category: "Hair Accessories",
        image: "client/WhatsApp Image 2026-12-29 at 1.01.55 AM.jpeg",
        price: 2500
    },

    {
        id: 2,
        name: "Colorful Handmade Crochet Flower Bouquet",
        category: "Handmade Flowers",
        image: "client/WhatsApp Image 2026-12-29 at 1.01.56 AM.jpeg",
        price: 2000
    },

    {
        id: 3,
        name: "Maroon Pearl Crochet Cap",
        category: "Hair Accessories",
        image: "client/WhatsApp Image 2026-12-29 at 1.01.57 AM.jpeg",
        price: 900
    },

    {
        id: 4,
        name: "Maroon Shell Crochet Bonnet",
        category: "Hair Accessories",
        image: "client/hi.jpeg",
        price: 900
    },

    {
        id: 5,
        name: "Cream Crochet Top With Floral Sleeves",
        category: "Crochet Clothing",
        image: "client/kesy ho.jpeg",
        price: 3000
    },

    {
        id: 6,
        name: "Cream Crochet Bouquet Carrier Basket",
        category: "Handmade Flowers",
        image: "client/Screenshot 2026-12-29 022003.png",
        price: 2000
    },

    {
        id: 7,
        name: "Lavender Crochet Floral Basket",
        category: "Handmade Flowers",
        image: "client/Screenshot 2026-12-29 022052.png",
        price: 1000
    }

];


// SHOPPING CART

let cart = [];

let currentCategory = "All";


// DISPLAY PRODUCTS

function displayProducts(productList) {

    const productGrid = document.getElementById("productGrid");

    productGrid.innerHTML = "";

    if (productList.length === 0) {

        productGrid.innerHTML = `
            <h3 class="no-products">
                No products found! 🌸
            </h3>
        `;

        return;

    }

    productList.forEach(product => {

        const hasPrice = Number.isFinite(product.price);
        const priceText = hasPrice
            ? "Rs. " + formatPrice(product.price)
            : "Price Coming Soon";

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <div class="product-image">

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='client/logo.jpeg'"
                >

            </div>

            <div class="product-info">

                <span class="category">
                    ${product.category}
                </span>

                <h3>${product.name}</h3>

                <p class="product-price">
                    ${priceText}
                </p>

                <button
                    class="add-btn"
                    onclick="addToCart(${product.id})"
                    ${hasPrice ? "" : "disabled title=\"Price coming soon\""}
                >

                    <i class="fa-solid fa-bag-shopping"></i>
                    Add To Cart

                </button>

            </div>

        `;

        productGrid.appendChild(card);

    });

}


function formatPrice(amount) {

    return amount.toLocaleString("en-PK");

}


// FILTER PRODUCTS

function filterProducts(category, button) {

    currentCategory = category;

    document.querySelectorAll(".filter-btn").forEach(btn => {

        btn.classList.remove("active");

    });

    button.classList.add("active");

    applyFilters();

}


// SEARCH PRODUCTS

document.getElementById("searchInput").addEventListener("input", function() {

    applyFilters();

});


// APPLY SEARCH AND CATEGORY

function applyFilters() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    let filteredProducts = products.filter(product => {

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchValue);

        return matchesCategory && matchesSearch;

    });

    displayProducts(filteredProducts);

}


// ADD TO CART

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product || !Number.isFinite(product.price)) {
        return;
    }

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCart();

}


// UPDATE CART

function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    const cartItemCount = document.getElementById("cartItemCount");

    const checkoutButton = document.getElementById("checkoutButton");

    cartItems.innerHTML = "";

    let total = 0;

    let totalQuantity = 0;


    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p class="empty-cart">
                Your shopping bag is empty. 🌸
            </p>
        `;

    }


    cart.forEach(item => {

        total += item.price * item.quantity;

        totalQuantity += item.quantity;

        cartItems.innerHTML += `

            <div class="cart-item">

                <img
                    src="${item.image}"
                    alt="${item.name}"
                    onerror="this.onerror=null;this.src='client/logo.jpeg'"
                >

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>Rs. ${formatPrice(item.price)} each</p>

                    <p class="cart-item-subtotal">
                        Subtotal: Rs. ${formatPrice(item.price * item.quantity)}
                    </p>

                    <div class="quantity-controls">

                        <button
                            onclick="changeQuantity(${item.id}, -1)"
                            aria-label="Decrease ${item.name} quantity"
                        >
                            -
                        </button>

                        <span aria-live="polite">${item.quantity}</span>

                        <button
                            onclick="changeQuantity(${item.id}, 1)"
                            aria-label="Increase ${item.name} quantity"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-btn"
                    onclick="removeFromCart(${item.id})"
                    aria-label="Remove ${item.name} from cart"
                >
                    <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        `;

    });


    cartCount.innerText = totalQuantity;

    cartItemCount.innerText = `${totalQuantity} ${totalQuantity === 1 ? "item" : "items"}`;

    cartTotal.innerText = "Total: Rs. " + formatPrice(total);

    checkoutButton.disabled = cart.length === 0;

}


// CHANGE QUANTITY

function changeQuantity(productId, change) {

    const item = cart.find(product => product.id === productId);

    if (!item) return;

    item.quantity = Math.max(0, item.quantity + change);

    if (item.quantity <= 0) {

        removeFromCart(productId);

        return;

    }

    updateCart();

}


// REMOVE PRODUCT

function removeFromCart(productId) {

    cart = cart.filter(item => item.id !== productId);

    updateCart();

}


// OPEN AND CLOSE CART

function toggleCart() {

    const isOpen = document.getElementById("cartSidebar").classList.toggle("open");

    const cartOverlay = document.getElementById("cartOverlay");

    cartOverlay.classList.toggle("open", isOpen);

    cartOverlay.setAttribute("aria-hidden", !isOpen);

    document.getElementById("cartSidebar").setAttribute("aria-hidden", !isOpen);

    document.body.classList.toggle("cart-open", isOpen);

}


document.addEventListener("keydown", function(event) {

    if (event.key === "Escape" && document.getElementById("cartSidebar").classList.contains("open")) {
        toggleCart();
    }

});


// MOBILE MENU

function toggleMenu() {

    document.getElementById("navLinks").classList.toggle("show");

}


// WHATSAPP CHECKOUT

function checkout() {

    if (cart.length === 0) {

        alert("Please add products to your cart first!");

        return;

    }


    let message = "🌸 *NEW ORDER - THE CROCHET BLOOM* 🌸\n\n";

    message += "Hello! I would like to place an order.\n\n";

    message += "*ORDER DETAILS:*\n\n";


    let total = 0;


    cart.forEach(item => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        message += `Product: ${item.name}\n`;

        message += `Quantity: ${item.quantity}\n`;

        message += `Price: Rs. ${formatPrice(item.price)}\n`;

        message += `Subtotal: Rs. ${formatPrice(subtotal)}\n\n`;

    });


    message += "-------------------------\n";

    message += `*TOTAL: Rs. ${formatPrice(total)}*\n\n`;

    message += "Please share the ordering details. Thank you! 💗";


    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);


    window.open(whatsappURL, "_blank", "noopener,noreferrer");

}


// INITIALIZE WEBSITE

displayProducts(products);

updateCart();