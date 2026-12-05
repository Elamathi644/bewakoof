
// 1. LocalStorage-la irundhu cart data retrieve pannurathu

let savedCart = JSON.parse(localStorage.getItem("cart")) || [];


// 2. HTML-la cart container select pannurathu

let cartItems = document.getElementById("cart-items");


// 3. Cart products display pannurathu

savedCart.forEach(function(product) {

    cartItems.innerHTML += `
    
        <div class="product-card">

            <img src="${product.image}" class="product-img">

            <div class="product-info">

                <h3>${product.name}</h3>

                <p class="product-name">
                    Bewakoof Product
                </p>

                <div class="product-price">
                    <h3>₹${product.price}</h3>
                </div>

                <button class="remove-btn">REMOVE</button>

            </div>

        </div>
    
    `;

});


let removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        savedCart.splice(index, 1);

        localStorage.setItem("cart", JSON.stringify(savedCart));

        location.reload();

    });

});


