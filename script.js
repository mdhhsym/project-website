
function showMessage() {
    document.getElementById("products").scrollIntoView({
        behavior: "smooth"
    });
}

// Product price
const productPrice = 4;

// Load saved cart count
let cartCount = Number(localStorage.getItem("cartCount")) || 0;

// Update cart display
function updateCart() {
    document.getElementById("cart-count").textContent = cartCount;

    document.getElementById("cart-total").textContent =
        "Total Items: " + cartCount;

    document.getElementById("cart-quantity").textContent =
        "Quantity: " + cartCount;

    let subtotal = cartCount * productPrice;

    document.getElementById("cart-subtotal").textContent =
        "Subtotal: RM" + subtotal.toFixed(2);
}

// Add product to cart
function addToCart() {
    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    alert("Product successfully added!");
}

// Remove one item from cart
function removeFromCart() {
    if (cartCount > 0) {
        cartCount--;

        localStorage.setItem("cartCount", cartCount);

        updateCart();

        alert("One item removed from cart!");
    } else {
        alert("Your cart is already empty!");
    }
}

// Clear entire cart
function clearCart() {
    cartCount = 0;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    alert("Your cart has been cleared!");
}

// Display saved order history
function displayOrderHistory() {
    let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

    let orderList = document.getElementById("order-list");

    // Customer order history
    if (orders.length === 0) {
        orderList.textContent = "No orders yet.";
    } else {
        orderList.textContent = orders.map((order, index) =>
            "Order " + (index + 1) +
            "\nOrder ID: " + order.id +
            "\nDate: " + order.date +
            "\nOrder Status: " + (order.status || "Pending") +
            "\nCustomer: " + order.name +
            "\nEmail: " + order.email +
            "\nAddress: " + order.address +
            "\nTotal Items: " + order.items +
            "\nTotal Payment: RM" + order.total.toFixed(2)
        ).join("\n\n");
    }

    // Dashboard statistics
    let totalOrders = orders.length;
    let pendingCount = orders.filter(order => (order.status || "Pending") === "Pending").length;
    let processingCount = orders.filter(order => order.status === "Processing").length;
    let completedCount = orders.filter(order => order.status === "Completed").length;

    document.getElementById("total-orders").textContent = totalOrders;
    document.getElementById("pending-orders").textContent = pendingCount;
    document.getElementById("processing-orders").textContent = processingCount;
    document.getElementById("completed-orders").textContent = completedCount;

    // Dashboard order list
    let ownerOrderList = document.getElementById("owner-order-list");

    ownerOrderList.innerHTML = "";

    if (orders.length === 0) {
        ownerOrderList.textContent = "No orders available.";
    } else {
        orders.forEach(order => {
            let card = document.createElement("div");
            card.className = "owner-order-card";

            let title = document.createElement("h3");
            title.textContent = "Order ID: " + order.id;

            let details = document.createElement("p");

            details.textContent =
                "Date: " + order.date +
                "\nCustomer: " + order.name +
                "\nEmail: " + order.email +
                "\nAddress: " + order.address +
                "\nItems: " + order.items +
                "\nTotal: RM" + order.total.toFixed(2);

            let status = document.createElement("select");

            ["Pending", "Processing", "Completed"].forEach(value => {
                let option = document.createElement("option");
                option.value = value;
                option.textContent = value;

                if ((order.status || "Pending") === value) {
                    option.selected = true;
                }

                status.appendChild(option);
            });

            status.addEventListener("change", function() {
                updateOrderStatus(order.id, this.value);
            });

            card.appendChild(title);
            card.appendChild(details);
            card.appendChild(status);

            ownerOrderList.appendChild(card);
        });
    }
}
function updateOrderStatus(orderID, newStatus) {
    let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

    let order = orders.find(order => order.id === orderID);

    if (!order) {
        alert("Order not found!");
        return;
    }

    order.status = newStatus;

    localStorage.setItem("orderHistory", JSON.stringify(orders));

    displayOrderHistory();

    alert("Order status updated!");
}

// Load saved cart and order history
updateCart();
displayOrderHistory();

// Checkout form
document.getElementById("checkout-form").addEventListener("submit", function(event) {

    event.preventDefault();

    if (cartCount === 0) {
        alert("Your cart is empty!");
        return;
    }

   let customerName = document.getElementById("customer-name").value;
let customerEmail = document.getElementById("customer-email").value;
let customerAddress = document.getElementById("customer-address").value;

let orderItems = cartCount;
    let orderTotal = cartCount * productPrice;

    let orderID = "BC-" + Date.now();

    let orders = JSON.parse(localStorage.getItem("orderHistory")) || [];

  orders.push({
    id: orderID,
    date: new Date().toLocaleString(),
    status: "Pending",
    name: customerName,
    email: customerEmail,
    address: customerAddress,
    items: orderItems,
    total: orderTotal
});

    localStorage.setItem("orderHistory", JSON.stringify(orders));

    displayOrderHistory();

    // Display order confirmation
    document.getElementById("confirmation-name").textContent =
        "Customer Name: " + customerName;

    document.getElementById("confirmation-id").textContent =
        "Order ID: " + orderID;

    document.getElementById("confirmation-items").textContent =
        "Total Items: " + orderItems;

    document.getElementById("confirmation-total").textContent =
        "Total Payment: RM" + orderTotal.toFixed(2);

    document.getElementById("confirmation").style.display = "block";

    document.getElementById("confirmation").scrollIntoView({
        behavior: "smooth"
    });

    // Reset cart after successful order
    cartCount = 0;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    this.reset();
});
