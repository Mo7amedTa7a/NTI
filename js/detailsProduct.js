//// Page Products Details /////

const productDetails = document.querySelector("#product-details-container");

const getProductDetails = async ()=>{
    try{
        const params = new URLSearchParams(window.location.search)
        const id = params.get("id")
        
        // console.log(id)

        if(!id){
            productDetails.innerHTML = `<h2>Product Not found ...</h2>`
            return;

        }
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        const product = await res.json()
        productDetails.innerHTML = `
            <div class="product-details">

                <div class="product-image">
                    <img 
                        src="${product.image}" 
                        alt="${product.title}"
                    >
                </div>

                <div class="product-info">

                    <h1>${product.title}</h1>

                    <p class="category">
                        ${product.category}
                    </p>

                    <p class="description">
                        ${product.description}
                    </p>

                    <h2>
                        $${product.price.toFixed(2)}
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

                    <a href="/index.html">
                        Back To Products
                    </a>

                </div>

            </div>
        `;
    } catch (error) {
        console.log("Error:", error);
        productDetails.innerHTML = `
            <h2>
                Something went wrong!
            </h2>
        `;
    }
}
getProductDetails()








