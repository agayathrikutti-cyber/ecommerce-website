let products=[
    {id:1,name:"silk saree",price:2000},
    {id:2,name:"Soft silk saree",price:1800},
    {id:3,name:"Mysore silk saree",price:2500},
    {id:4,name:"semi silk saree",price:2000}
   
];

let cart = [];

function displayProducts() {
    let productDiv = document.getElementById("products");

    productDiv.innerHTML = "";

    for (let i = 0; i < products.length; i++) {

        productDiv.innerHTML += `
            <div class="product">
                <h3>${products[i].name}</h3>
                <p>₹${products[i].price}</p>
                <button onclick="addToCart(${products[i].id})">
                    Add to Cart
                </button>
            </div>
        `;
    }
}

function addToCart(id) {

    for (let i = 0; i < products.length; i++) {

        if (products[i].id === id) {
            cart.push(products[i]);
            break;
        }
    }

    displayCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    displayCart();
}

function displayCart() {

    let cartList = document.getElementById("cart");
    let total = 0;

    cartList.innerHTML = "";

    for (let i = 0; i < cart.length; i++) {

        total += cart[i].price;

        cartList.innerHTML += `
            <li>
                ${cart[i].name} - ₹${cart[i].price}
                <button onclick="removeFromCart(${i})">
                    ❌
                </button>
            </li>
        `;
    }

    document.getElementById("total").innerText =
        "Total: ₹" + total;
}

displayProducts();