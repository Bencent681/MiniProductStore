const products = [
  { name: "Apple",  price: 20 },
  { name: "Orange", price: 15 },
  { name: "Banana", price: 10 },
  { name: "Mango",  price: 25 },
];

const cart = [];
let total = 0;

const productListEl = document.getElementById("product-list");
const cartEl = document.getElementById("cart");
const totalEl = document.getElementById("total");


function createCard(product) {
  const card = document.createElement("div");
  card.className = "card";

  // Display the product name, price, and Add to Cart button.
  card.innerHTML = `
    <strong>${product.name}</strong>
    <p>Price: ₱${product.price}</p>
    <button>Add to Cart</button>
  `;


  // Add a click event to the button that adds the selected product to the cart.
  const button = card.querySelector("button");

  button.addEventListener("click", () => {
    addToCart(product);
  });


  return card;
}


function renderProducts() {
  productListEl.innerHTML = "";

  // Loop through all products and display each product card.
  for (let i = 0; i < products.length; i++) {
    const card = createCard(products[i]);
    productListEl.appendChild(card);
  }
}


function addToCart(product) {
  // Add the selected product to the cart array.
  cart.push(product);

  // Refresh the cart display after adding an item.
  renderCart();
}


// Remove product from cart
function removeFromCart(index) {
  // Remove the selected item using its position in the cart.
  cart.splice(index, 1);

  // Refresh cart after removing.
  renderCart();
}


function renderCart() {
  cartEl.innerHTML = "";
  total = 0;


  // If the cart is empty, show a message and stop the function.
  if (cart.length === 0) {
    cartEl.innerHTML = "<li>Your cart is empty.</li>";
    totalEl.textContent = "Total: ₱0";
    return;
  }


  // Display each cart item with a cancel button.
  cart.forEach((item, index) => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} — ₱${item.price}
      <button class="remove-btn">Cancel</button>
    `;


    // Add click event to remove the selected item.
    const removeButton = li.querySelector(".remove-btn");

    removeButton.addEventListener("click", () => {
      removeFromCart(index);
    });


    cartEl.appendChild(li);

    total += item.price;
  });


  // Display the final total amount.
  totalEl.textContent = `Total: ₱${total}`;
}


renderProducts();
renderCart();