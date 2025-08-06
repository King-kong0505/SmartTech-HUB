AOS.init({ duration: 1000, once: true });

// Typing Animation Loop
let textElement = document.getElementById('typing-text');
let messages = [
  "SmartTech Hub ga xush kelibsiz! ",
  "Eng so‘nggi va eng zo‘r smart texnologiyalar shu yerda! ",
  "Biz bilan hayotingiz yanada aqlli va qulay bo‘ladi! "
];
let msgIndex = 0, charIndex = 0, deleting = false;

function typeEffect() {
  if (!deleting && charIndex < messages[msgIndex].length) {
    textElement.textContent += messages[msgIndex].charAt(charIndex);
    charIndex++;
    setTimeout(typeEffect, 100);
  } else if (deleting && charIndex > 0) {
    textElement.textContent = messages[msgIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(typeEffect, 50);
  } else {
    if (!deleting) {
      deleting = true;
      setTimeout(typeEffect, 1500);
    } else {
      deleting = false;
      msgIndex = (msgIndex + 1) % messages.length;
      setTimeout(typeEffect, 200);
    }
  }
}
typeEffect();

// Database
let productsDB = [
  { id: 1, name: "Smartphone X200", img: "https://nickdigi.ir/wp-content/uploads/2025/05/vivo-x200-ultra-silver-680734a5e120c1cdc2762cbd-300x200.webp", desc: "5G smartfon", price: 1200, discount: 10 },
  { id: 2, name: "SmartWatch Pro", img: "https://avatars.mds.yandex.net/i?id=593147cb9cf1756d94121e156be01ac7_sr-9180497-images-thumbs&n=13", desc: "Sog‘liq nazorati", price: 350, discount: 0 },
  { id: 3, name: "Iphone 16 Pro Max", img: "https://economymiddleeast.com/cdn-cgi/imagedelivery/Xfg_b7GtigYi5mxeAzkt9w/economymiddleeast.com/2024/09/Apple-iPhone-16-Pro-finish-lineup-240909.jpg/w=300,h=200", desc: "Smart phone", price: 1250, discount: 15 },
  { id: 4, name: "Samsung Galaxy S25 Ultra", img: "https://img7.okidoki.st/c/3/2/5/225733/13352003/37255600_6.jpg", desc: "Smart phone", price: 1200, discount: 0 },
  { id: 5, name: "VR Vision", img: "https://www.dailycomm.ru/i/msg_icon_src/55156.jpg", desc: "VR ko‘zoynak", price: 400, discount: 5 },
  { id: 6, name: "MacBook", img: "https://astoremobile.ru/image/cache/catalog/categories/macbook-300x200w.jpg", desc: "Noutbuk", price: 600, discount: 0 },
  { id: 7, name: "AirPods Max+", img: "https://avatars.mds.yandex.net/i?id=a15da7f54495edd1728aefed69ad43ea_sr-4965879-images-thumbs&n=13", desc: "Quloqchin", price: 250, discount: 20 },
  { id: 8, name: "PlayStation 5", img: "https://ichip.ru/images/cache/2022/8/25/fit_300_200_false_crop_1180_663_0_33_q90_635302_33d773a8dffe6ccbd557252f7.jpeg", desc: "O‘yin konsoli", price: 900, discount: 0 }
];

let cart = [];
let ratings = JSON.parse(localStorage.getItem('ratings')) || {};

// Mahsulotlarni chiqarish
function displayProducts(items, containerId) {
  let grid = document.getElementById(containerId);
  grid.innerHTML = "";
  items.forEach(p => {
    let currentRating = ratings[p.id] || 0;
    let stars = '';
    for (let i = 1; i <= 5; i++) {
      stars += `<span class="stars" onclick="rateProduct(${p.id},${i})" style="color:${i <= currentRating ? 'gold' : '#555'}">?</span>`;
    }

    grid.innerHTML += `
      <div class="card" data-aos="zoom-in" onclick="openProduct(${p.id})">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <strong>${p.price}$</strong>
        ${p.discount > 0 ? `<p style="color:lime">-${p.discount}% chegirma</p>` : ""}
        <div>${stars}</div>
        <button class="order-btn" onclick="event.stopPropagation(); addToCart(${p.id})">Savatchaga qo‘shish</button>
      </div>
    `;
  });
}

displayProducts(productsDB, 'products-grid');
displayProducts(productsDB.filter(p => p.discount > 0), 'discounts-grid');

// Qidiruv
document.getElementById('search').addEventListener('input', e => {
  let val = e.target.value.toLowerCase();
  let filtered = productsDB.filter(p => p.name.toLowerCase().includes(val));
  displayProducts(filtered, 'products-grid');
});

// Savatchaga qo‘shish
function addToCart(id) {
  let product = productsDB.find(p => p.id === id);
  cart.push(product);
  document.getElementById('cart-count').textContent = cart.length;
}

// Reytingni o‘zgartirish
function rateProduct(id, stars) {
  ratings[id] = stars;
  localStorage.setItem('ratings', JSON.stringify(ratings));
  displayProducts(productsDB, 'products-grid');
  displayProducts(productsDB.filter(p => p.discount > 0), 'discounts-grid');
}

// Cart modal
let cartModal = document.getElementById('cart-modal');
document.getElementById('cart-btn').onclick = () => {
  document.getElementById('cart-items').innerHTML = cart.map(p => `<li>${p.name} - ${p.price}$</li>`).join('');
  cartModal.style.display = "block";
};
document.getElementById('close-cart').onclick = () => cartModal.style.display = "none";
window.onclick = e => { if (e.target == cartModal) cartModal.style.display = "none"; };

// Buyurtma berish
document.getElementById('checkout-btn').onclick = () => {
  alert("Buyurtma qabul qilindi! ?");
  cart = [];
  document.getElementById('cart-count').textContent = 0;
  cartModal.style.display = "none";
};

// Mahsulot modalini ochish
function openProduct(id) {
  let product = productsDB.find(p => p.id === id);
  let details = `
    <img src="${product.img}" alt="${product.name}">
    <h3>${product.name}</h3>
    <p>${product.desc}</p>
    <strong>${product.price}$</strong>
    ${product.discount > 0 ? `<p style="color:lime">-${product.discount}% chegirma</p>` : ""}
    <button class="order-btn" onclick="addToCart(${product.id})">Savatchaga qo‘shish</button>
  `;
  document.getElementById('product-details').innerHTML = details;
  document.getElementById('product-modal').style.display = "block";
}

document.getElementById('close-product').onclick = () => {
  document.getElementById('product-modal').style.display = "none";
};

window.addEventListener('click', e => {
  if (e.target === document.getElementById('product-modal')) {
    document.getElementById('product-modal').style.display = "none";
  }
});
