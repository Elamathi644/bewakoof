
// 1. Empty cart array
let cart = [];


// 2. Product card select pannurathu
let card = document.querySelector(".product-card");


// 3. Product details access pannurathu
if (card) {

    let name = card.dataset.name;
    let price = Number(card.dataset.price);
    let image = card.dataset.image;


    // 4. Add to Cart button select pannurathu
    let button = card.querySelector(".add-cart-btn");


    // 5. Button click event
    button.addEventListener("click", function () {

        let product = {
            name: name,
            price: price,
            image: image
        };

        // Product-ah cart array-la add pannurathu
        cart.push(product);

        // LocalStorage-la save pannurathu
        localStorage.setItem("cart", JSON.stringify(cart));


let toast = document.getElementById("cart-toast");

toast.style.display = "flex";

setTimeout(function () {
    toast.style.display = "none";
}, 2500);

        // alert("Product Added Successfully!");

    });

}


// 6. LocalStorage-la irundhu cart data retrieve pannurathu
let savedCart = JSON.parse(localStorage.getItem("cart"));

console.log(savedCart);
