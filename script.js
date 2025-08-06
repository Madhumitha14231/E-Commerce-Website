let cart = [];

function addToCart(product, price) {
  cart.push({ product, price });
  updateCartCount();
  alert(product + " added to cart!");
}

function updateCartCount() {
  document.getElementById("cart-count").innerText = cart.length;
}

function viewCart() {
  const modal = document.getElementById("cart-modal");
  const itemsList = document.getElementById("cart-items");
  const totalPriceEl = document.getElementById("total-price");

  itemsList.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = ${item.product} - ₹${item.price};
    itemsList.appendChild(li);
    total += item.price;
  });

  totalPriceEl.innerText = total;
  modal.style.display = "block";
}

function closeCart() {
  document.getElementById("cart-modal").style.display = "none";
}