//slide function
document.addEventListener("DOMContentLoaded", function(){

let index = 0;
const slides = document.getElementById("slides");
const total = slides.children.length;

function slideShow(){
    index++;

    if(index >= total){
        index = 0;
    }

    slides.style.transform = "translateX(-" + (index*100) + "%)";
}

setInterval(slideShow,5000);

});

//search function
window.onload = function () {

    let searchBox = document.getElementById("searchBox");

    searchBox.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();
        let products = document.querySelectorAll(".product");
        let found = false;

        products.forEach(function(product){

            let name = product.querySelector("h1").innerText.toLowerCase();

            if(name.includes(value)){
                product.style.display = "block";
                found = true;
            } 
            else{
                product.style.display = "none";
            }

        });

        let msg = document.getElementById("noItem");

        if(!found){
            if(!msg){
                let p = document.createElement("p");
                p.id = "noItem";
                p.innerText = "No item found";
                document.querySelector(".search").appendChild(p);
            }
        }
        else{
            if(msg) msg.remove();
        }

    });

};

//sortby function
function sortItems(type) {

    let container = document.querySelector(".products");
    let products = Array.from(document.querySelectorAll(".product"));

    products.sort(function (a, b) {

        let nameA = a.querySelector("h1").innerText;
        let nameB = b.querySelector("h1").innerText;

        let priceA = parseInt(a.innerText.match(/₹(\d+)/)[1]);
        let priceB = parseInt(b.innerText.match(/₹(\d+)/)[1]);

        if (type === "low") return priceA - priceB;

        if (type === "high") return priceB - priceA;

        if (type === "available") return nameA.localeCompare(nameB);

    });

    container.innerHTML = "";

    products.forEach(p => container.appendChild(p));
}

//cart
//add to cart
function addToCart(btn)
{

    let product = btn.closest(".product");
    let name = product.querySelector("h1").innerText;
    let priceText = product.querySelector("b").innerText;
    let price = parseInt(priceText.replace(/[^0-9]/g,""));
    let cart = document.getElementById("cartItems");

    document.getElementById("empty").style.display="none";
    let row = document.createElement("div");
    row.style.display="flex";
    row.style.justifyContent="space-between";
    row.style.margin="5px 0";

    row.innerHTML =`
    <div>
    <input type="number" value="1" min="0.25" step="0.25" onchange="updateTotal()"> kg
    ${name}
    </div>
    <div>
    ₹<span class="itemTotal">${price}</span>
    <span class="pricePerKg" style="display:none">${price}</span>
    <button onclick="removeItem(this)">Delete</button>
    </div>
    `;

    cart.appendChild(row);
    updateTotal();

}

//updating cart
function updateCart() {

    let cartDiv = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartDiv.innerHTML = "Cart is empty";
        document.getElementById("totalPrice").innerHTML = "";
        return;
    }

    cartDiv.innerHTML = "";
    let total = 0;
    cart.forEach((item, index) => {

        let itemTotal = item.price * item.qty;
        total += itemTotal;

        let div = document.createElement("div");

        div.innerHTML = `
        ${item.qty} x ${item.name}
        <span style="float:right">
        ₹${itemTotal}
        <button onclick="removeItem(${index})">Delete</button>
        </span>
        `;

        cartDiv.appendChild(div);

    });

    document.getElementById("totalPrice").innerText = "Total: ₹" + total;

}

//remove item
function removeItem(btn){

    let row = btn.closest("div").parentElement;
    row.remove();
    updateTotal();

}

//price calculation
function updateTotal(){

    let rows = document.querySelectorAll("#cartItems > div");
    let total = 0;

    rows.forEach(row => {
        let qty = parseFloat(row.querySelector("input").value);
        let pricePerKg = parseFloat(row.querySelector(".pricePerKg").innerText);
        let itemTotal = qty * pricePerKg;

        row.querySelector(".itemTotal").innerText = itemTotal.toFixed(2);
        total += itemTotal;
    });

    document.getElementById("total").innerText = "Total: ₹" + total.toFixed(2);
    if(rows.length==0){
        document.getElementById("empty").style.display="block";
    }

}

//place order
function placeOrder(){
    
    let rows = document.querySelectorAll("#cartItems > div");

    if(rows.length==0){
        alert("Cart is empty");
        return;
    }

    alert("Order placed successfully!");
    document.getElementById("cartItems").innerHTML='<p id="empty">Cart is empty</p>';
    document.getElementById("total").innerText="Total: ₹0";

}