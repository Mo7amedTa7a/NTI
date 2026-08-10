//// ==================== PRODUCT DETAILS ==================== ////

const productDetails = document.querySelector("#product-details-container");

const getProductDetails = async () => {
  try {
    const params = new URLSearchParams(window.location.search);

    const id = params.get("id");

    if (!id) {
      productDetails.innerHTML = `
                <h2>
                    Product Not Found ...
                </h2>
            `;

      return;
    }

    const res = await fetch(`https://fakestoreapi.com/products/${id}`);

    const product = await res.json();

    productDetails.innerHTML = `

            <div class="product-details">

                <div class="product-image">

                    <img
                        src="${product.image}"
                        alt="${product.title}"
                    >

                </div>


                <div class="product-info">

                    <h3>
                        ${product.title}
                    </h3>


                    <p class="category">
                        ${product.category}
                    </p>


                    <p class="description">
                        ${product.description}
                    </p>


                    <h2>
                        ${product.price.toFixed(2)} EGP
                    </h2>


                    <div class="rating">

                        ${product.rating.rate}

                        <span>
                            (${product.rating.count} reviews)
                        </span>

                    </div>


                    <button
                        class="add-to-cart"
                        data-id="${product.id}"
                    >
                        Add To Cart
                    </button>


                    <a href="index.html">
                        Back To Products
                    </a>

                </div>

            </div>

        `;

    // ==================== ADD TO CART ==================== //
    addEventListenerToButton(product);
  } catch (error) {
    console.log("Error:", error);

    productDetails.innerHTML = `
            <h2>
                Something went wrong!
            </h2>
        `;
  }
};

getProductDetails();

function addEventListenerToButton(product) {
  const button = document.querySelector(".add-to-cart");

  const productId = Number(product.id);

  // Check if already in cart
  updateButtonState(button, productId);

  button.addEventListener("click", () => {
    addToCart(product);

    // Update button
    updateButtonState(button, productId);

    // Update cart count
    updateCartLink();
  });
}
