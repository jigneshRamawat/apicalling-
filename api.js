const fetchQuizData = async (e) => {

    const response = await fetch(
        `https://fakestoreapi.com/products`
    );
    const data = await response.json();
    return data;
}

let cart = [];
let productData = [];

const addToCart = (id) => {
    const item = productData.find((p) => p.id === id);
    if (item) {
        cart.push(item);
        document.getElementById("cartCount").innerText = cart.length;
        console.log("Cart:", cart);
       
      alert(`Cart Items: ${cart.map(cartItem => `${cartItem.title} - ₹${cartItem.price}`).join('')}`);
    }
}


const showProducts = async () => {
    const products = await fetchQuizData();
    productData = products; 

    const container = document.getElementById("productContainer");
    let allCards = "";

    products.forEach((item) => {
        allCards += `
      <div class="bg-white p-4 rounded-2xl shadow-md border border-gray-500 cursor-pointer hover:scale-105 transition">
        <img src="${item.image}" class="h-40 mx-auto object-contain " />
        <h2 class="text-lg font-semibold mt-3">${item.title}</h2>
        <p class="text-gray-600 text-sm mt-1">${item.category}</p>
        <p class="text-green-600 font-bold mt-2 cursor-pointer hover:text-xl transform transition-all duration-300 hover:scale-105">₹${item.price}</p>
                <button onclick="addToCart(${item.id})"
          class="mt-3 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>
    `;

        container.innerHTML = allCards ;
    });
};

window.addToCart = addToCart;

showProducts();

