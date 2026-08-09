const allProducts = document.querySelector("#products-container");
const searchBar = document.querySelector("#search-bar");


// ==================== GET DATA ====================

const allData = async () => {
    try {
        const res = await fetch("https://fakestoreapi.com/products");

        const data = await res.json();

        return data;

    } catch (e) {
        console.log("Error", e);
    }
};


// ==================== ADD TO CART ====================

const addToCart = (product) => {
    // console.log("Product added to cart:", product);
    const products = JSON.parse(localStorage.getItem("productsInCart")) || []
    products.push(product)
    localStorage.setItem("productsInCart" ,JSON.stringify(products))
    // console.log(products)
};


// ==================== DISPLAY PRODUCTS ====================

const displayProducts = async (searchValue = "") => {

    const data = await allData();

    const dataFilter = data.filter((item) => {

        return item.title
            .toLowerCase()
            .includes(searchValue.toLowerCase());

    });


    allProducts.innerHTML = dataFilter
        .map((product) => {

            return `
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
                        class="add-to-cart"
                        data-id="${product.id}"
                    >
                        Add To Cart
                    </button>

                </div>
            `;

        })
        .join("");


    // ==================== ADD TO CART BUTTON ====================

    const buttons = document.querySelectorAll(".add-to-cart");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            const id = Number(button.dataset.id);

            const product = data.find((item) => item.id === id);

            // console.log(product);
            addToCart(product)

        });

    });
};


// ==================== INITIAL DISPLAY ====================

displayProducts();


// ==================== SEARCH ====================

searchBar.addEventListener("input", () => {

    displayProducts(searchBar.value);

});