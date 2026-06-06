let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let output = "";

let total = 0;

cart.forEach(item => {

    output += `
    <p>
        ${item.name}
        - ₹${item.price}
    </p>
    `;

    total += item.price;
});

output += `
<h3>Total: ₹${total}</h3>
`;

document.getElementById(
    "cartItems"
).innerHTML = output;