function addToCart(productName) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(productName);
    localStorage.setItem("cart", JSON.stringify(cart));

    // رفتن به صفحه سبد خرید
    window.location.href = "cart.html";
}