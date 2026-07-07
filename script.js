/* ============================================
   COFFEE HOUSE — script.js
   Handles: menu data render, tab filtering,
   carousel arrow scrolling, hero entrance replay
   ============================================ */

// ---------- Menu Data ----------
const products = [
  { name: "Espresso",       price: "$3.20", cat: "classic",   img: "images/espresso.jpg"       },
  { name: "Iced Americano", price: "$3.80", cat: "all",       img: "images/iced-americano.jpg" },
  { name: "Latte",          price: "$4.20", cat: "milk",      img: "images/latte.jpg"          },
  { name: "Macchiato",      price: "$4.50", cat: "specialty", img: "images/macchiato.jpg"      },
  { name: "Mint Coffee",    price: "$4.00", cat: "specialty", img: "images/mint-coffee.jpg"    },
  { name: "Flat White",     price: "$4.30", cat: "milk",      img: "images/flat-white.jpg"     },
  { name: "L'espo",         price: "$3.90", cat: "classic",   img: "images/lespo.jpg"          },
  { name: "Osmo Coffee",    price: "$4.60", cat: "sweet",     img: "images/osmo-coffee.jpg"    },
];

const row1 = document.getElementById("menu-row-1");
const row2 = document.getElementById("menu-row-2");

// ---------- Render Cards ----------
function renderMenu(filter = "all") {
  row1.innerHTML = "";
  row2.innerHTML = "";

  const filtered = filter === "all"
    ? products
    : products.filter(p => p.cat === filter);

  const list = filtered.length ? filtered : products; // fallback so grid never looks empty

  list.forEach((item, i) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img class="cup-icon" src="${item.img}" alt="${item.name}">
      <h4>${item.name}</h4>
      <div class="card-footer">
        <div class="price">${item.price}</div>
        <button class="cart-btn" type="button">To cart</button>
      </div>
    `;
    (i % 2 === 0 ? row1 : row2).appendChild(card);
  });
}

renderMenu();

// ---------- Add to Cart Feedback ----------
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".cart-btn");
  if (!btn) return;

  e.stopPropagation(); // don't trigger the card's own hover/click behavior
  if (btn.classList.contains("added")) return;

  btn.classList.add("added");
  btn.textContent = "Added ✓";

  setTimeout(() => {
    btn.classList.remove("added");
    btn.textContent = "To cart";
  }, 1200);
});

// ---------- Tab Filtering ----------
const tabs = document.querySelectorAll(".tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.cat);
  });
});

// ---------- Carousel Arrows ----------
document.querySelectorAll(".menu-row").forEach(row => {
  const grid = row.querySelector(".menu-grid");
  const leftArrow = row.querySelector(".left-arrow");
  const rightArrow = row.querySelector(".right-arrow");
  const scrollAmount = 160;

  leftArrow.addEventListener("click", () => {
    grid.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  });
  rightArrow.addEventListener("click", () => {
    grid.scrollBy({ left: scrollAmount, behavior: "smooth" });
  });
});

// ---------- Hero Entrance Animation ----------
function playHeroIntro() {
  const cupWrap = document.querySelector(".hero-cup-wrap");
  const order = document.getElementById("word-order");
  const coffee = document.getElementById("word-coffee");
  const welcome = document.querySelector(".welcome-script");

  [cupWrap, order, coffee, welcome].forEach(el => {
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
  });
}

const hero = document.querySelector(".hero");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) playHeroIntro();
      });
    },
    { threshold: 0.6 }
  );
  observer.observe(hero);
}