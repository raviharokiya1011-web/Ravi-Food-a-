/* ═══════════════════════════════════════════════════════════
   TEJ PATTA PURE VEG RESTAURANT — main.js
   🔴 SABSE PEHLE yahan CONFIG edit karo (phone, WhatsApp,
      Instagram). Menu items neeche MENU array me badlo.
   ═══════════════════════════════════════════════════════════ */

const CONFIG = {
  // 🔴 EDIT: asli phone number daalo (format: +91XXXXXXXXXX)
  phone: "+919000000000",

  // 🔴 EDIT: WhatsApp number (phone hi hota hai usually)
  whatsapp: "919000000000",

  // 🔴 EDIT: Instagram profile ka pura link
  instagram: "https://www.instagram.com/",

  // Google Maps location (edit karne ki zaroorat nahi)
  mapQuery: "Tej+Patta+Pure+Veg+Restaurant,+By+Pass+Road,+Bhawani+Mandi,+Rajasthan+326502",

  // 🔴 EDIT: Opening hours (24hr format) — abhi 9 AM se 2 AM
  opensAt: 9,   // 9 AM
  closesAt: 2,  // 2 AM (agli raat)
};

/* ═══════════ MENU DATA (naam / price yahin se badlo) ═══════════ */
const MENU = [
  // — South Indian —
  { cat: "south", name: "Plain Dosa", desc: "Crispy golden dosa with sambar, coconut chutney", price: 60 },
  { cat: "south", name: "Masala Dosa", desc: "Classic dosa with potato masala filling", price: 80, tag: "best" },
  { cat: "south", name: "Idli Sambar (2 pc)", desc: "Soft steamed idlis with hot sambar", price: 50 },
  { cat: "south", name: "Onion Uttapam", desc: "Thick uttapam topped with onion & masala", price: 90 },

  // — North Indian —
  { cat: "north", name: "Paneer Butter Masala", desc: "Soft paneer in rich creamy tomato-butter gravy", price: 160, tag: "best" },
  { cat: "north", name: "Sev Tomato", desc: "Juicy tomatoes in tangy flavourful gravy, topped with sev", half: 90, full: 160, tag: "best" },
  { cat: "north", name: "Butter Mushroom Masala", desc: "Mushrooms in rich creamy buttery gravy", half: 100, full: 170 },
  { cat: "north", name: "Malai Kofta", desc: "Soft kofta balls in creamy rich gravy", half: 100, full: 170 },
  { cat: "north", name: "Mix Vegetable", desc: "Seasonal vegetables in flavourful masala gravy", price: 120 },
  { cat: "north", name: "Dal Fry / Dal Tadka", desc: "Yellow dal with ghee tadka & spices", price: 90 },
  { cat: "north", name: "Chana Masala", desc: "Chickpeas in punchy amritsari-style masala", price: 110 },

  // — Rice & Biryani —
  { cat: "rice", name: "Kashmiri Pulav", desc: "Aromatic basmati with dry fruits, nuts & fruits", price: 120, tag: "best" },
  { cat: "rice", name: "Veg Biryani", desc: "Fragrant rice layered with veggies & spices", price: 120 },
  { cat: "rice", name: "Jeera Rice", desc: "Basmati rice tempered with roasted cumin", price: 70 },
  { cat: "rice", name: "Plain Rice", desc: "Soft, fluffy, simple steamed rice", price: 50 },

  // — Chinese & Fast Food —
  { cat: "chinese", name: "Veg Hakka Noodles", desc: "Stir-fried noodles with crunchy veggies", price: 100 },
  { cat: "chinese", name: "Veg Manchurian", desc: "Crispy veg balls in tangy Manchurian sauce", price: 110 },
  { cat: "chinese", name: "Veg Fried Rice", desc: "Wok-tossed rice with vegetables", price: 100 },
  { cat: "chinese", name: "Chilli Paneer", desc: "Paneer cubes in spicy chilli sauce", price: 160 },
  { cat: "chinese", name: "Corn Cheese Pizza", desc: "Sweet corn & melted cheese on fresh base", price: 150, tag: "best" },
  { cat: "chinese", name: "Cheese Tomato Pizza", desc: "Classic cheese-tomato pizza, freshly baked", price: 140 },
  { cat: "chinese", name: "Veg Burger", desc: "Crispy veg patty with fresh veggies", price: 60 },
  { cat: "chinese", name: "Grilled Sandwich", desc: "Triple-layer grilled veg sandwich", price: 70 },
  { cat: "chinese", name: "French Fries", desc: "Crispy golden salted fries", price: 70 },

  // — Rajasthani —
  { cat: "rajasthani", name: "Dal Baati Churma", desc: "Signature Rajasthani thali — ghee se bhari", price: 150, tag: "best" },
  { cat: "rajasthani", name: "Gatte ki Sabzi", desc: "Besan gatte in tangy yogurt gravy", price: 120 },
  { cat: "rajasthani", name: "Ker Sangri", desc: "Traditional desert berries & beans sabzi", price: 140 },

  // — Breads —
  { cat: "breads", name: "Tandoori Roti", desc: "Clay-oven baked whole wheat roti", price: 12 },
  { cat: "breads", name: "Butter Naan", desc: "Soft naan brushed with butter", price: 40 },
  { cat: "breads", name: "Missi Roti", desc: "Rajasthani besan-spiced roti", price: 30 },
  { cat: "breads", name: "Paratha", desc: "Flaky layered paratha with white butter", price: 40 },

  // — Salads & Sides —
  { cat: "sides", name: "Green Salad", desc: "Cucumber, tomato, onion, lemon — fresh & crisp", price: 50 },
  { cat: "sides", name: "Raita", desc: "Cooling boondi/pudina raita", price: 40 },
  { cat: "sides", name: "Roasted Papad", desc: "Crispy papad with masala topping", price: 15 },

  // — Beverages —
  { cat: "beverages", name: "Oreo Shake", desc: "Creamy milkshake with crunchy Oreo", price: 90, tag: "best" },
  { cat: "beverages", name: "Sweet Lassi", desc: "Thick creamy Punjabi lassi", price: 60 },
  { cat: "beverages", name: "Masala Chaas", desc: "Spiced buttermilk — digestion ka dost", price: 30 },
  { cat: "beverages", name: "Cold Drinks", desc: "Chilled fizzy beverages", price: 30 },
  { cat: "beverages", name: "Tea / Coffee", desc: "Kadak masala chai / hot coffee", price: 15 },
];

const CATEGORIES = [
  { id: "all", label: "🍽️ All" },
  { id: "south", label: "🥞 South Indian" },
  { id: "north", label: "🍛 North Indian" },
  { id: "rice", label: "🍚 Rice & Biryani" },
  { id: "chinese", label: "🍜 Chinese & Pizza" },
  { id: "rajasthani", label: "🏜️ Rajasthani" },
  { id: "breads", label: "🫓 Breads" },
  { id: "sides", label: "🥗 Salads & Sides" },
  { id: "beverages", label: "🥤 Beverages" },
];

/* ═══════════════════════════════════════════ */
/*                  LOGIC                      */
/* ═══════════════════════════════════════════ */

// ── Action links (call / whatsapp / directions / instagram) ──
document.querySelectorAll("[data-action]").forEach((el) => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const action = el.dataset.action;
    if (action === "call") location.href = "tel:" + CONFIG.phone;
    if (action === "whatsapp") {
      const msg = encodeURIComponent("Namaste Tej Patta! 🌿 Mujhe order karna hai:");
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${msg}`, "_blank");
    }
    if (action === "directions")
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${CONFIG.mapQuery}`, "_blank");
    if (action === "instagram") window.open(CONFIG.instagram, "_blank");
  });
});
document.querySelectorAll("[data-phone-display]").forEach((el) => {
  const p = CONFIG.phone.replace("+", "");
  el.textContent = p.length >= 12 ? `+${p.slice(0, 2)} ${p.slice(2, 7)} ${p.slice(7)}` : p;
});

// ── Menu rendering ──
const tabsWrap = document.getElementById("menuTabs");
const gridWrap = document.getElementById("menuGrid");

CATEGORIES.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "menu-tab" + (i === 0 ? " active" : "");
  b.textContent = c.label;
  b.dataset.cat = c.id;
  b.addEventListener("click", () => {
    document.querySelectorAll(".menu-tab").forEach((t) => t.classList.remove("active"));
    b.classList.add("active");
    renderMenu(c.id);
  });
  tabsWrap.appendChild(b);
});

function priceHTML(item) {
  if (item.half && item.full)
    return `<span class="mi-price">₹${item.half} <small>Half</small> ₹${item.full} <small>Full</small></span>`;
  return `<span class="mi-price">₹${item.price}</span>`;
}

function renderMenu(cat) {
  gridWrap.innerHTML = MENU.filter((m) => cat === "all" || m.cat === cat)
    .map(
      (m) => `
      <div class="menu-item">
        <span class="mi-veg" title="Pure Veg"></span>
        <div class="mi-body">
          <div class="mi-head">
            <span class="mi-name">${m.name}</span>
            ${priceHTML(m)}
          </div>
          <p class="mi-desc">${m.desc}</p>
          ${m.tag === "best" ? '<span class="mi-tag best">⭐ Bestseller</span>' : ""}
          ${m.tag === "new" ? '<span class="mi-tag new">✨ New</span>' : ""}
        </div>
      </div>`
    )
    .join("");
}
renderMenu("all");

// ── Navbar: scroll effect + mobile menu ──
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 40);
});
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  })
);

// ── Reveal on scroll + active nav link ──
const sections = document.querySelectorAll("section[id]");
const revealEls = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        revealObserver.unobserve(en.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => revealObserver.observe(el));

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        document.querySelectorAll(".nav-link").forEach((l) => l.classList.remove("active"));
        const link = document.querySelector(`.nav-link[href="#${en.target.id}"]`);
        if (link) link.classList.add("active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => navObserver.observe(s));

// ── Live Open / Closed status (9 AM – 2 AM) ──
function updateStatus() {
  const chip = document.getElementById("statusChip");
  const text = document.getElementById("statusText");
  const h = new Date().getHours();
  const open = h >= CONFIG.opensAt || h < CONFIG.closesAt;
  text.textContent = open ? "Open Now" : "Closed";
  chip.classList.toggle("closed", !open);
}
updateStatus();
setInterval(updateStatus, 60000);

// ── Lightbox ──
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const gItems = [...document.querySelectorAll(".g-item")];
let lbIndex = 0;

function openLB(i) {
  lbIndex = i;
  lbImg.src = gItems[i].dataset.full;
  lightbox.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLB() {
  lightbox.classList.remove("open");
  document.body.style.overflow = "";
}
gItems.forEach((g, i) => g.addEventListener("click", () => openLB(i)));
document.getElementById("lbClose").addEventListener("click", closeLB);
document.getElementById("lbPrev").addEventListener("click", (e) => { e.stopPropagation(); openLB((lbIndex - 1 + gItems.length) % gItems.length); });
document.getElementById("lbNext").addEventListener("click", (e) => { e.stopPropagation(); openLB((lbIndex + 1) % gItems.length); });
lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLB(); });
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowLeft") openLB((lbIndex - 1 + gItems.length) % gItems.length);
  if (e.key === "ArrowRight") openLB((lbIndex + 1) % gItems.length);
});

// ── Contact form → WhatsApp ──
document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fName").value.trim();
  const phone = document.getElementById("fPhone").value.trim();
  const msg = document.getElementById("fMsg").value.trim();
  const text = encodeURIComponent(
    `Namaste Tej Patta! 🌿\n\nNaam: ${name}\nPhone: ${phone}\nMessage: ${msg || "—"}`
  );
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${text}`, "_blank");
});

// ── Footer year ──
document.getElementById("year").textContent = new Date().getFullYear();
