const allProducts = document.querySelector("#products-container");
const searchBar = document.querySelector("#search-bar");

// ==================== GET DATA ==================== //

const allData = async () => {
  try {
    const res = await fetch("https://fakestoreapi.com/products");

    const data = await res.json();

    return data;
  } catch (e) {
    console.log("Error", e);
    return []
  }
};

// ==================== DISPLAY PRODUCTS ==================== //

const displayProducts = async (searchValue = "", category = "All") => {
  const data = await allData();

  const dataFilter = data.filter((item) => {
    const matchSearch = item.title
      .toLowerCase()
      .includes(searchValue.toLowerCase());
    const matchCategory = category === "All" || item.category === category;

    return matchSearch && matchCategory;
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

                    <a href="detailsProduct.html?id=${product.id}">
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

  addEventListenersToButtons(data);
};

// ==================== ADD TO CART BUTTONS ==================== //

const addEventListenersToButtons = (data) => {
  const buttons = document.querySelectorAll(".add-to-cart");

  buttons.forEach((button) => {
    const id = Number(button.dataset.id);

    // Check current cart state
    updateButtonState(button, id);

    button.addEventListener("click", () => {
      const product = data.find((item) => item.id === id);

      addToCart(product);

      // Update button
      updateButtonState(button, id);

      // Update cart count
      updateCartLink();
    });
  });
};

// ==================== INITIAL DISPLAY ==================== //

displayProducts();

// ==================== SEARCH ==================== //

searchBar.addEventListener("input", () => {
  displayProducts(searchBar.value);
});

// ====================category filter================//
const arrCategory = [
  "All",
  "jewelery",
  "men's clothing",
  "electronics",
  "women's clothing",
];

const categoryName = document.querySelector("#category-name");

arrCategory.forEach((category) => {
  categoryName.innerHTML += `
        <button
            class="category-btn"
            data-category="${category}"
        >
            ${category}
        </button>
    `;
});
const categoryButtons = document.querySelectorAll(".category-btn");
categoryButtons[0].classList.add("active");
categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    
    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
    });
    button.classList.add("active");
    displayProducts(searchBar.value, category);
  });
});

// ==================== CART LINK ==================== //

updateCartLink();
