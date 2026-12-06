const WHATSAPP_NUMBER = "252905368510";

// Product image collection
const photos = [
  "photo-1539008835657-9e8e9680c956",
  "photo-1595777457583-95e059d581b8",
  "photo-1591369822096-ffd140ec948f",
  "photo-1483985988355-763728e1935b",
  "photo-1551232864-3f0890e580d9",
  "photo-1529139574466-a303027c1d8b",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1539109136881-3be0616acf4b",
  "photo-1617137968427-85924c800a22",
  "photo-1516257984-b1b4d707412e",
  "photo-1618354691373-d851c5c3a990",
  "photo-1598033129183-c4f50c736f10",
  "photo-1519238263530-99bdd11df2ea",
  "photo-1503919005314-30d93d07d823",
  "photo-1519238263530-99bdd11df2ea",
  "photo-1543163521-1bf539c55dd2",
  "photo-1542291026-7eec264c27ff",
  "photo-1549298916-b41d501d3772",
  "photo-1560343090-f0409e92791a",
  "photo-1584917865442-de89df76afd3",
  "photo-1553062407-98eeb64c6a62",
  "photo-1584917865442-de89df76afd3",
  "photo-1611591437281-460bfbe1220a",
  "photo-1611652022419-a9419f74343d",
  "photo-1576566588028-4147f3842f27",
  "photo-1521572163474-6864f9cf17ab",
  "photo-1503342217505-b0a15ec3261c",
  "photo-1512436991641-6745cdb1723f",
  "photo-1525507119028-ed4c629a60a3"
];

const image = (index) =>
  `https://images.unsplash.com/${photos[index % photos.length]}?auto=format&fit=crop&w=750&q=80`;

// 48 products
const products = [
  // WOMEN - 12
  {id:1,name:"Classic Black Abaya",category:"Women",price:38,tag:"BEST SELLER",photo:0},
  {id:2,name:"Elegant Beige Dress",category:"Women",price:42,tag:"NEW",photo:1},
  {id:3,name:"Luxury Evening Dress",category:"Women",price:55,tag:"SPECIAL",photo:2},
  {id:4,name:"Everyday Modest Outfit",category:"Women",price:35,tag:"POPULAR",photo:3},
  {id:5,name:"Soft Pink Dress",category:"Women",price:40,tag:"NEW",photo:4},
  {id:6,name:"Modern Black Outfit",category:"Women",price:45,tag:"NEW",photo:5},
  {id:7,name:"Elegant Hijab Set",category:"Women",price:15,tag:"POPULAR",photo:6},
  {id:8,name:"Premium Long Skirt",category:"Women",price:25,tag:"NEW",photo:7},
  {id:9,name:"Women's Smart Shirt",category:"Women",price:22,tag:"CLASSIC",photo:8},
  {id:10,name:"Wide Leg Trousers",category:"Women",price:28,tag:"POPULAR",photo:9},
  {id:11,name:"Women's Blue Jeans",category:"Women",price:30,tag:"NEW",photo:10},
  {id:12,name:"Modest Casual Look",category:"Women",price:36,tag:"STYLE PICK",photo:11},

  // MEN - 10
  {id:13,name:"Men's Classic Suit",category:"Men",price:85,tag:"PREMIUM",photo:12},
  {id:14,name:"White Formal Shirt",category:"Men",price:25,tag:"CLASSIC",photo:13},
  {id:15,name:"Casual Men's Shirt",category:"Men",price:23,tag:"NEW",photo:14},
  {id:16,name:"Men's Black Trousers",category:"Men",price:32,tag:"POPULAR",photo:15},
  {id:17,name:"Men's Blue Jeans",category:"Men",price:35,tag:"NEW",photo:16},
  {id:18,name:"Modern Men's Jacket",category:"Men",price:48,tag:"STYLE PICK",photo:17},
  {id:19,name:"Smart Casual Outfit",category:"Men",price:42,tag:"POPULAR",photo:18},
  {id:20,name:"Men's Polo Shirt",category:"Men",price:20,tag:"NEW",photo:19},
  {id:21,name:"Men's Summer Shirt",category:"Men",price:24,tag:"CLASSIC",photo:20},
  {id:22,name:"Men's Formal Outfit",category:"Men",price:65,tag:"PREMIUM",photo:21},

  // KIDS - 8
  {id:23,name:"Kids Casual Outfit",category:"Kids",price:20,tag:"NEW",photo:22},
  {id:24,name:"Little Princess Dress",category:"Kids",price:25,tag:"POPULAR",photo:23},
  {id:25,name:"Kids Shirt Set",category:"Kids",price:18,tag:"NEW",photo:24},
  {id:26,name:"Children's Party Outfit",category:"Kids",price:30,tag:"SPECIAL",photo:25},
  {id:27,name:"Cute Kids Dress",category:"Kids",price:22,tag:"POPULAR",photo:26},
  {id:28,name:"Kids Everyday Wear",category:"Kids",price:19,tag:"NEW",photo:27},
  {id:29,name:"Boys Smart Outfit",category:"Kids",price:28,tag:"STYLE PICK",photo:28},
  {id:30,name:"Kids Fashion Set",category:"Kids",price:24,tag:"NEW",photo:0},

  // SHOES - 6
  {id:31,name:"Classic Women's Heels",category:"Shoes",price:35,tag:"POPULAR",photo:15},
  {id:32,name:"Everyday Sneakers",category:"Shoes",price:40,tag:"NEW",photo:16},
  {id:33,name:"Elegant Women's Flats",category:"Shoes",price:28,tag:"CLASSIC",photo:17},
  {id:34,name:"Men's Formal Shoes",category:"Shoes",price:48,tag:"PREMIUM",photo:18},
  {id:35,name:"Modern Casual Shoes",category:"Shoes",price:38,tag:"NEW",photo:19},
  {id:36,name:"Kids' Sneakers",category:"Shoes",price:22,tag:"POPULAR",photo:20},

  // BAGS - 4
  {id:37,name:"Classic Shoulder Bag",category:"Bags",price:32,tag:"POPULAR",photo:21},
  {id:38,name:"Elegant Handbag",category:"Bags",price:45,tag:"PREMIUM",photo:22},
  {id:39,name:"Everyday Tote Bag",category:"Bags",price:27,tag:"NEW",photo:23},
  {id:40,name:"Mini Fashion Bag",category:"Bags",price:25,tag:"STYLE PICK",photo:24},

  // ACCESSORIES - 8
  {id:41,name:"Elegant Gold Necklace",category:"Accessories",price:18,tag:"NEW",photo:25},
  {id:42,name:"Classic Wrist Watch",category:"Accessories",price:35,tag:"POPULAR",photo:26},
  {id:43,name:"Fashion Sunglasses",category:"Accessories",price:15,tag:"NEW",photo:27},
  {id:44,name:"Premium Bracelet",category:"Accessories",price:12,tag:"STYLE PICK",photo:28},
  {id:45,name:"Soft Fashion Scarf",category:"Accessories",price:14,tag:"CLASSIC",photo:6},
  {id:46,name:"Elegant Earrings",category:"Accessories",price:13,tag:"NEW",photo:23},
  {id:47,name:"Classic Leather Belt",category:"Accessories",price:17,tag:"POPULAR",photo:18},
  {id:48,name:"Fashion Hair Accessory",category:"Accessories",price:9,tag:"NEW",photo:24}
];

const clothingCategories = ["Women", "Men", "Kids"];
const shoeCategory = "Shoes";
const cart = [];
const wishlist = new Set();

let activeCategory = "All";

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const orderModal = document.getElementById("orderModal");
const toast = document.getElementById("toast");

// Helpers
function money(value) {
  return "$" + value.toFixed(2);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2500);
}

function getProduct(id) {
  return products.find(product => product.id === Number(id));
}

function needsSize(product) {
  return clothingCategories.includes(product.category) || product.category === shoeCategory;
}

function sizeOptions(product) {
  if (product.category === "Shoes") {
    return ["36", "37", "38", "39", "40", "41", "42", "43", "44"];
  }
  if (product.category === "Kids") {
    return ["2Y", "3Y", "4Y", "5Y", "6Y", "7Y", "8Y", "9Y", "10Y"];
  }
  return ["S", "M", "L", "XL", "XXL"];
}

// Render products
function renderProducts() {
  let list = [...products];

  if (activeCategory !== "All") {
    list = list.filter(item => item.category === activeCategory);
  }

  const search = searchInput.value.trim().toLowerCase();
  if (search) {
    list = list.filter(item =>
      item.name.toLowerCase().includes(search) ||
      item.category.toLowerCase().includes(search)
    );
  }

  switch (sortSelect.value) {
    case "low":
      list.sort((a, b) => a.price - b.price);
      break;
    case "high":
      list.sort((a, b) => b.price - a.price);
      break;
    case "az":
      list.sort((a, b) => a.name.localeCompare(b.name));
      break;
  }

  document.getElementById("resultCount").textContent =
    `Showing ${list.length} of ${products.length} products`;

  if (!list.length) {
    productGrid.innerHTML = `<p class="no-results">No products found. Try another search.</p>`;
    return;
  }

  productGrid.innerHTML = list.map(product => {
    const sizeControl = needsSize(product)
      ? `<select class="product-size" aria-label="Choose size for ${product.name}" id="size-${product.id}">
          ${sizeOptions(product).map(size => `<option value="${size}">${size}</option>`).join("")}
        </select>`
      : `<span class="one-size">One size</span>`;

    return `
      <article class="product-card">
        <div class="product-image">
          <img src="${image(product.photo)}" alt="${product.name}" loading="lazy">
          <span class="product-tag">${product.tag}</span>
          <button class="wishlist-btn ${wishlist.has(product.id) ? "liked" : ""}"
            data-wish="${product.id}" aria-label="Add ${product.name} to wishlist">
            ${wishlist.has(product.id) ? "♥" : "♡"}
          </button>
          <button class="add-btn" data-add="${product.id}">ADD TO BAG +</button>
        </div>
        <div class="product-info">
          <p class="product-category">${product.category}</p>
          <h3>${product.name}</h3>
          <p class="product-price">${money(product.price)}</p>
          <div class="product-size-row">${sizeControl}</div>
        </div>
      </article>
    `;
  }).join("");
}

// Category filtering
function setCategory(category) {
  activeCategory = category;

  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.category === category);
  });

  renderProducts();
}

document.getElementById("filterList").addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (button) setCategory(button.dataset.category);
});

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    setCategory(card.dataset.category);
    document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
  });
});

searchInput.addEventListener("input", renderProducts);
sortSelect.addEventListener("change", renderProducts);

// Add products to cart
productGrid.addEventListener("click", event => {
  const wishButton = event.target.closest("[data-wish]");
  if (wishButton) {
    const id = Number(wishButton.dataset.wish);
    if (wishlist.has(id)) {
      wishlist.delete(id);
      showToast("Removed from wishlist");
    } else {
      wishlist.add(id);
      showToast("Added to wishlist ♥");
    }
    renderProducts();
    return;
  }

  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    const product = getProduct(addButton.dataset.add);
    if (!product) return;

    const sizeSelect = document.getElementById(`size-${product.id}`);
    const size = sizeSelect ? sizeSelect.value : "One size";

    addToCart(product, size);
  }
});

function addToCart(product, size) {
  const existing = cart.find(item => item.id === product.id && item.size === size);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      photo: product.photo,
      size,
      quantity: 1
    });
  }

  updateCart();
  showToast(`${product.name} added to your bag`);
}

function cartSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

// Cart drawer
function openCart() {
  cartDrawer.classList.add("open");
  overlay.classList.add("show");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  overlay.classList.remove("show");
}

document.getElementById("cartOpen").addEventListener("click", openCart);
document.getElementById("cartClose").addEventListener("click", closeCart);
document.getElementById("continueShopping").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("drawerCount").textContent = `(${count})`;
  document.getElementById("cartTotal").textContent = money(cartSubtotal());
  document.getElementById("orderTotal").textContent = money(cartSubtotal());

  const cartItems = document.getElementById("cartItems");

  if (cart.length === 0) {
    cartItems.innerHTML = `<div class="empty-cart">Your shopping bag is empty.<br><br>Discover something beautiful.</div>`;
    return;
  }

  cartItems.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${image(item.photo)}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>Size: ${item.size}</p>
        <strong>${money(item.price * item.quantity)}</strong>
        <div class="quantity-controls">
          <button data-minus="${item.id}" data-size="${item.size}" aria-label="Decrease quantity">−</button>
          <span>${item.quantity}</span>
          <button data-plus="${item.id}" data-size="${item.size}" aria-label="Increase quantity">+</button>
        </div>
      </div>
      <button class="remove-btn" data-remove="${item.id}" data-size="${item.size}">Remove</button>
    </div>
  `).join("");
}

// Change quantity or remove items
document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;

  const id = Number(button.dataset.plus || button.dataset.minus || button.dataset.remove);
  const size = button.dataset.size;
  const item = cart.find(entry => entry.id === id && entry.size === size);

  if (!item) return;

  if (button.hasAttribute("data-plus")) {
    item.quantity += 1;
  } else if (button.hasAttribute("data-minus")) {
    item.quantity -= 1;
    if (item.quantity <= 0) {
      cart.splice(cart.indexOf(item), 1);
    }
  } else if (button.hasAttribute("data-remove")) {
    cart.splice(cart.indexOf(item), 1);
    showToast("Item removed from bag");
  }

  updateCart();
});

// Open order form
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your bag is empty. Add a product first.");
    return;
  }

  closeCart();
  document.getElementById("orderTotal").textContent = money(cartSubtotal());
  orderModal.classList.add("show");
});

function closeOrderForm() {
  orderModal.classList.remove("show");
}

document.getElementById("orderClose").addEventListener("click", closeOrderForm);

orderModal.addEventListener("click", event => {
  if (event.target === orderModal) closeOrderForm();
});

// Submit order to WhatsApp
document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("Your bag is empty.");
    closeOrderForm();
    return;
  }

  const customerName = document.getElementById("customerName").value.trim();
  const customerPhone = document.getElementById("customerPhone").value.trim();
  const customerAddress = document.getElementById("customerAddress").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const orderNote = document.getElementById("orderNote").value.trim();

  if (!customerName || !customerPhone || !customerAddress) {
    showToast("Please complete all required fields.");
    return;
  }

  const orderNumber = "DJ" + Date.now().toString().slice(-7);

  let message = `*NEW ORDER — DAJIYA FASHION*\n`;
  message += `Order reference: ${orderNumber}\n\n`;
  message += `*CUSTOMER DETAILS*\n`;
  message += `Name: ${customerName}\n`;
  message += `Phone: ${customerPhone}\n`;
  message += `Delivery address: ${customerAddress}\n`;
  message += `Payment: ${paymentMethod}\n\n`;
  message += `*ORDER ITEMS*\n`;

  cart.forEach((item, index) => {
    message += `${index + 1}. ${item.name}\n`;
    message += `   Category: ${item.category}\n`;
    message += `   Size: ${item.size}\n`;
    message += `   Quantity: ${item.quantity}\n`;
    message += `   Price: ${money(item.price * item.quantity)}\n\n`;
  });

  message += `*SUBTOTAL: ${money(cartSubtotal())}*\n`;
  message += `Delivery fee: To be confirmed\n`;

  if (orderNote) {
    message += `\nExtra note: ${orderNote}\n`;
  }

  message += `\nPlease confirm my order. Thank you!`;

  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  // Open WhatsApp with the prepared order message
  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  closeOrderForm();
  showToast("Your order message is ready in WhatsApp.");

  // Clear the cart after opening WhatsApp
  cart.length = 0;
  updateCart();
  document.getElementById("orderForm").reset();
});

// Mobile navigation
document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

// Initial page setup
renderProducts();
updateCart();