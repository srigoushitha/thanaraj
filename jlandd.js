
let cartCount = 0;

// ADD TO CART

function addToCart(productName) {

    cartCount++;

    document.getElementById("cart-count").innerText = cartCount;

    alert(productName + " added to your cart! 🌿");
}

// WHATSAPP ORDER

function orderWhatsApp(productName) {

    // ENTER YOUR BUSINESS WHATSAPP NUMBER HERE
    let phoneNumber = "91XXXXXXXXXX";

    let message =
        "Hello J LAND AGRI-TRADERS! 🌴\n\n" +
        "I am interested in: " + productName +
        "\n\nPlease share the price and product details.";

    let whatsappURL =
        "https://wa.me/" + phoneNumber +
        "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}
