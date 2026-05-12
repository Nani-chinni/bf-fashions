const money = value => `Rs. ${Number(value).toLocaleString("en-IN")}`;

const blankImage = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='900' height='1200' viewBox='0 0 900 1200'%3E%3Crect width='900' height='1200' fill='%23edf0f4'/%3E%3C/svg%3E";

const productPlans = [
  ["Clothing", 30, ["Men", "Women", "Kids", "Ethnic", "Western", "Sportswear"], ["BhaWear", "Urban Bhagi", "Sarojini Style", "BF Studio", "Cotton Lane"], ["Linen Shirt", "Midi Dress", "Kids Set", "Silk Kurta", "Denim Jacket", "Training Tee"], ["S", "M", "L", "XL"]],
  ["Living", 20, ["Furniture", "Decor", "Kitchen"], ["Casa BF", "Living Loom", "Decor Day", "Kitchen Craft"], ["Accent Chair", "Wall Lamp", "Dinner Set", "Cushion Pair", "Coffee Table"], ["One Size"]],
  ["Electronics", 20, ["Mobiles", "Laptops", "Headphones"], ["Nexa BF", "Byte House", "Sound City", "Core Lab"], ["5G Phone", "Slim Laptop", "Wireless Headphones", "Power Bank", "Bluetooth Speaker"], ["One Size"]],
  ["Beauty", 20, ["Makeup", "Skincare"], ["Glow BF", "Aura Skin", "Color Bloom", "Pure Leaf"], ["Matte Lipstick", "Face Serum", "Compact Kit", "Hydra Cream", "Eye Palette"], ["One Size"]],
  ["Footwear", 20, ["Men Shoes", "Women Shoes", "Sports Shoes"], ["Step BF", "Fleet Run", "Heel House", "Crown Walk"], ["Leather Sneakers", "Block Heels", "Running Shoes", "Loafers", "Walking Sandals"], ["6", "7", "8", "9", "10"]]
];

const products = productPlans.flatMap(([category, count, subcategories, brands, names, sizes], groupIndex) => {
  return Array.from({ length: count }, (_, index) => {
    const subcategory = subcategories[index % subcategories.length];
    const brand = brands[index % brands.length];
    const name = `${names[index % names.length]} ${index + 1}`;
    const id = groupIndex * 100 + index + 1;
    const basePrice = category === "Electronics" ? 3499 : category === "Living" ? 1299 : category === "Beauty" ? 399 : category === "Footwear" ? 999 : 699;
    const step = category === "Electronics" ? 1800 : category === "Living" ? 550 : category === "Beauty" ? 145 : category === "Footwear" ? 260 : 180;
    return {
      id,
      name,
      brand,
      category,
      subcategory,
      price: basePrice + (index % 8) * step + Math.floor(index / 5) * 100,
      image: productImage(category, subcategory, id),
      description: `${brand} ${name} is a clean BF pick made for everyday use, simple styling, and dependable value.`,
      sizes
    };
  });
});

let cart = JSON.parse(localStorage.getItem("bfCart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("bfWishlist") || "[]");
let activeFilter = "All";

function saveCart() {
  localStorage.setItem("bfCart", JSON.stringify(cart));
  updateCounts();
}

function saveWishlist() {
  localStorage.setItem("bfWishlist", JSON.stringify(wishlist));
  updateCounts();
}

function productImage(category, subcategory, id) {
  return blankImage;
}

function pageImageSources() {
  return [...document.querySelectorAll(".product-image-sources img")]
    .map(image => image.getAttribute("src")?.trim())
    .filter(src => src && src !== "#");
}

function displayImage(product) {
  const images = pageImageSources();
  return images[(product.id - 1) % images.length] || product.image;
}

function productById(id) {
  return products.find(product => product.id === Number(id));
}

function productLink(id) {
  return `product-details.html?id=${id}`;
}

function updateCounts() {
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const wishCount = wishlist.length;
  document.querySelectorAll("#cartCount").forEach(node => node.textContent = cartCount);
  document.querySelectorAll("#wishlistCount").forEach(node => node.textContent = wishCount);
}

function addToCart(id) {
  const found = cart.find(item => item.id === Number(id));
  if (found) found.quantity += 1;
  else cart.push({ id: Number(id), quantity: 1 });
  saveCart();
}

function addToWishlist(id) {
  if (!wishlist.includes(Number(id))) wishlist.push(Number(id));
  saveWishlist();
}

function productCard(product) {
  return `
    <article class="product-card">
      <a href="${productLink(product.id)}"><img src="${displayImage(product)}" alt="${product.name}"></a>
      <div class="product-info">
        <p class="brand">${product.brand}</p>
        <a href="${productLink(product.id)}"><h3>${product.name}</h3></a>
        <p class="price">${money(product.price)}</p>
        <div class="card-actions">
          <button class="btn icon-action" type="button" data-cart="${product.id}" aria-label="Add ${product.name} to cart"><i class="fa-solid fa-cart-plus"></i></button>
          <button class="wish-btn icon-action" type="button" data-wish="${product.id}" aria-label="Add ${product.name} to wishlist"><i class="fa-regular fa-heart"></i></button>
        </div>
      </div>
    </article>
  `;
}

function renderProducts(searchTerm = "") {
  const grid = document.getElementById("productGrid");
  if (!grid) return;
  const category = document.body.dataset.category;
  const query = searchTerm.trim().toLowerCase();
  let list = products.filter(product => product.category === category);
  if (activeFilter !== "All") list = list.filter(product => product.subcategory === activeFilter);
  if (query) {
    list = list.filter(product => {
      return [product.name, product.brand, product.category, product.subcategory].some(value => value.toLowerCase().includes(query));
    });
  }
  grid.innerHTML = list.length ? list.map(productCard).join("") : `<p class="empty">No products found.</p>`;
}

function renderDetails() {
  const target = document.getElementById("productDetails");
  if (!target) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = productById(id) || products[0];
  target.innerHTML = `
    <img src="${displayImage(product)}" alt="${product.name}">
    <section class="details-info">
      <p class="brand">${product.brand}</p>
      <h1>${product.name}</h1>
      <p class="price">${money(product.price)}</p>
      <div>
        <h3>Sizes</h3>
        <div class="sizes">${product.sizes.map(size => `<span>${size}</span>`).join("")}</div>
      </div>
      <p>${product.description}</p>
      <div class="detail-actions">
        <button class="btn" type="button" data-cart="${product.id}"><i class="fa-solid fa-cart-plus"></i> Add to cart</button>
        <button class="btn" type="button" data-buy="${product.id}">Buy now</button>
        <button class="wish-btn" type="button" data-wish="${product.id}"><i class="fa-regular fa-heart"></i> Wishlist</button>
      </div>
    </section>
  `;
}

function setupHeroSlider() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  if (!slides.length) return;
  let index = 0;
  const showSlide = next => {
    slides[index].classList.remove("active");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("active");
  };
  document.getElementById("nextSlide")?.addEventListener("click", () => showSlide(index + 1));
  document.getElementById("prevSlide")?.addEventListener("click", () => showSlide(index - 1));
  setInterval(() => showSlide(index + 1), 4200);
}

function renderSearchResults(query) {
  const box = document.getElementById("searchResults");
  if (!box) return;
  const text = query.trim().toLowerCase();
  if (!text) {
    box.classList.remove("show");
    box.innerHTML = "";
    renderProducts();
    return;
  }
  const matches = products.filter(product => {
    return [product.name, product.brand, product.category, product.subcategory].some(value => value.toLowerCase().includes(text));
  }).slice(0, 8);
  box.innerHTML = matches.length ? matches.map(product => `
    <a class="search-result" href="${productLink(product.id)}">
      <img src="${displayImage(product)}" alt="${product.name}">
      <span><strong>${product.name}</strong><span>${product.brand} - ${product.category}</span></span>
    </a>
  `).join("") : `<p class="empty">No products found.</p>`;
  box.classList.add("show");
  renderProducts(text);
}

function setupEvents() {

  document.getElementById("searchInput")?.addEventListener("input", event =>
    renderSearchResults(event.target.value)
  );

  document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", () => {

      activeFilter = button.dataset.filter;

      document.querySelectorAll(".filter-btn").forEach(item =>
        item.classList.toggle("active", item === button)
      );

      renderProducts(document.getElementById("searchInput")?.value || "");
    });
  });

  document.addEventListener("click", event => {

    const button = event.target.closest("button");

    if (!button) return;

    // CART
    if (button.dataset.cart) {

  addToCart(button.dataset.cart);

  button.classList.add("cart-added");

  const icon = button.querySelector("i");

  if(icon){

    icon.classList.remove("fa-cart-plus");

    icon.classList.add("fa-check");
    icon.classList.add("black-tick");
  }
}

    // WISHLIST
    if (button.dataset.wish) {

      const icon = button.querySelector("i");

      addToWishlist(button.dataset.wish);

      icon.classList.remove("fa-regular");
      icon.classList.add("fa-solid");
      icon.classList.add("active-heart");
    }

    // BUY NOW
    if (button.dataset.buy) {
      addToCart(button.dataset.buy);
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateCounts();
  renderDetails();
  renderProducts();
  setupEvents();
  setupHeroSlider();
});


