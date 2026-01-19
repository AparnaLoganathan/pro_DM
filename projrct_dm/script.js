let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(product, price) {
    cart.push({ product, price });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

function loadCart() {
    const cartItems = document.getElementById("cartItems");
    const totalElement = document.getElementById("total");

    // 🔥 THIS LINE PREVENTS THE ERROR
    if (!cartItems || !totalElement) return;

    let total = 0;
    cartItems.innerHTML = "";

    cart.forEach(item => {
        const li = document.createElement("li");
        li.textContent = `${item.product} - ₹${item.price}`;
        cartItems.appendChild(li);
        total += item.price;
    });

    totalElement.textContent = total;
}
