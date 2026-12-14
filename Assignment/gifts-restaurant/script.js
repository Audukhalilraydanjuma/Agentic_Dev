let cart = [];

const buttons = document.querySelectorAll(".order-btn");

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        let food = button.dataset.food;
        let price = Number(button.dataset.price);

        cart.push({
            name: food,
            price: price
        });

        let total = 0;

        cart.forEach(function(item) {
            total += item.price;
        });

        document.getElementById("cart-count").textContent =
            "Items: " + cart.length;

        document.getElementById("cart-total").textContent =
            "Total: ₦" + total.toLocaleString();

        alert(food + " added to your cart!");

    });

});