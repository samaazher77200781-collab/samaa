// 1) Book button: go to the contact page
document.getElementById("bookBtn").addEventListener("click", function () {
  window.location.href = "contact.html";
});

// 2) Filter dresses by type
const filterButtons = document.querySelectorAll(".filters button");
const cards = document.querySelectorAll(".card");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const type = button.getAttribute("data-type");
    cards.forEach(function (card) {
      if (type === "all" || card.getAttribute("data-type") === type) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// 3) Shopping cart
const cart = [];

function updateCart() {
  const list = document.getElementById("cartList");
  list.innerHTML = "";
  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price;
    const li = document.createElement("li");
    li.textContent = item.name + " - $" + item.price;
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", function () {
      cart.splice(index, 1);
      updateCart();
    });
    li.appendChild(removeBtn);
    list.appendChild(li);
  });

  document.getElementById("count").textContent = cart.length;
  document.getElementById("total").textContent =
    cart.length === 0 ? "Your cart is empty" : "Total: $" + total;
}

document.querySelectorAll(".add").forEach(function (button) {
  button.addEventListener("click", function () {
    cart.push({
      name: button.getAttribute("data-name"),
      price: Number(button.getAttribute("data-price"))
    });
    updateCart();
  });
});

document.getElementById("clearBtn").addEventListener("click", function () {
  cart.length = 0;
  updateCart();
});

updateCart();