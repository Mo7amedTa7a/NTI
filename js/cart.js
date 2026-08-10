const cartContainer = document.querySelector("#cart-container");

// function to display products in cart
function displayCartProducts() {
  const products = JSON.parse(localStorage.getItem("productsInCart")) || [];
  if (!products.length) {
    cartContainer.innerHTML = `<h3 class="empty">Cart is Empty ...</h3>`;
    return;
  }
  cartContainer.innerHTML = products
    .map((product) => {
      return `<div class="card">
                        <img 
                            src="${product.image}" 
                            alt="${product.title}"
                        >
    
                        <h3>
                            ${product.title}
                        </h3>
    
                        <h2>
                            ${product.price.toFixed(2)} EGP
                        </h2>
    
                        <a href="/detailsProduct.html?id=${product.id}">
                            Details
                        </a>
    
                        <button 
                            class="remove-to-cart"
                            onclick="removeFromCart(${product.id})"
                        >
                            Remove Product
                        </button>
    
                    </div>
                `;
    })
    .join("");
}

// function to display products in cart
if (cartContainer) {
  displayCartProducts();
}

//// ==================== CART FUNCTIONALITY ==================== ////

// Add product to cart
const addToCart = (product) => {
  const products = JSON.parse(localStorage.getItem("productsInCart")) || [];
  const totalPriceElement = document.querySelector("#total-price");
  let totalPrice = 0;
  const isProductInCart = products.some((item) => item.id === product.id);

  if (isProductInCart) {
    return;
  }
  products.push(product);
  localStorage.setItem("productsInCart", JSON.stringify(products));
  updateTotalPrice();
};

// function update Total Price
function updateTotalPrice() {
  const products = JSON.parse(localStorage.getItem("productsInCart")) || [];

  const totalPrice = products.reduce(
    (total, product) => total + product.price,
    0,
  );
  const totalPriceElement =
        document.querySelector("#total-price");
    if(totalPriceElement){
        totalPriceElement.textContent = `${totalPrice.toFixed(2)} EGP`
    }    
}
// Check if product is already in cart
const isInCart = (id) => {
  const products = JSON.parse(localStorage.getItem("productsInCart")) || [];

  return products.some((item) => item.id === id);
};

// Update Add To Cart button
const updateButtonState = (button, id) => {
  if (isInCart(id)) {
    button.textContent = "Added To Cart";
    button.style.backgroundColor = "#5e5c5c94";
    button.style.cursor = "not-allowed";
    button.disabled = true;
  }
};

// Update Cart Link count
const updateCartLink = () => {
  const cartLink = document.querySelector("#cart-link");

  if (!cartLink) {
    return;
  }

  const products = JSON.parse(localStorage.getItem("productsInCart")) || [];

  cartLink.innerHTML = `
        Go to Cart (${products.length})
    `;
};

// function to remove product from cart
function removeFromCart(id) {
  const productsInCart =
    JSON.parse(localStorage.getItem("productsInCart")) || [];
  const filterproduct = productsInCart.filter((product) => product.id !== id);
  localStorage.setItem("productsInCart", JSON.stringify(filterproduct));
  // refresh the cart display
  displayCartProducts();
  updateTotalPrice()
}
updateTotalPrice()
