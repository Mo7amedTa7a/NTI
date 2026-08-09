const cartContainer = document.querySelector("#cart-container");
const products = JSON.parse(localStorage.getItem("productsInCart")) || [];
products.map((product) => {
  cartContainer.innerHTML += `
                <div class="card">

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
                        data-id="${product.id}"
                    >
                        Remove Product
                    </button>

                </div>
            `;
});
