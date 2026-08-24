# 🌿 Tej Patta Pure Veg Restaurant — Website

Bhawani Mandi, Rajasthan ke **Tej Patta Pure Veg Restaurant** ki official website.
100% pure veg • North Indian, South Indian, Chinese, Rajasthani • ₹1–200 per person • Open till 2 AM.

## 🚀 Website Chalane ke liye (Run kaise karein)

Koi build process nahi — pure static site hai:

```bash
# Option 1: Python
python3 -m http.server 8000

# Option 2: Node
npx serve .
```

Phir browser me kholo: `http://localhost:8000`

## ✏️ Kuch Badalna Ho To (EDIT GUIDE)

### 1. Phone / WhatsApp / Instagram number (SABSE ZAROORI 🔴)
File: `js/main.js` → sabse upar `CONFIG` object:
```js
phone: "+919000000000",     // 🔴 asli number daalo
whatsapp: "919000000000",   // 🔴 WhatsApp number (bina + ke)
instagram: "https://instagram.com/",  // 🔴 asli Instagram link
```

### 2. Menu items / prices
File: `js/main.js` → `MENU` array. Naya item add karo:
```js
{ cat: "north", name: "Naya Dish", desc: "Description", price: 120, tag: "best" }
```
- `tag: "best"` = Bestseller badge, `tag: "new"` = New badge
- Half/Full ke liye: `half: 90, full: 160` (price ki jagah)

### 3. Opening hours
File: `js/main.js` → CONFIG me `opensAt: 9, closesAt: 2` (24hr format).
Live "Open Now / Closed" chip isi se chalta hai.

### 4. Photos
`images/` folder me photos replace karo — **same naam** rakho:
`hero-thali.jpg`, `about-interior.jpg`, `dish-paneer.jpg`, `dish-dosa.jpg`,
`dish-pulav.jpg`, `dish-pizza.jpg`, `dish-noodles.jpg`, `dish-shake.jpg`

### 5. Address / timing text
File: `index.html` — Location section aur Footer me text edit karo.

## 🌐 Deploy (Free)

- **Netlify**: netlify.com → drag & drop repo folder → live
- **Vercel**: vercel.com → GitHub repo import → live
- **GitHub Pages**: Settings → Pages → branch select karo

Deploy karne ke baad link **Google Business Profile** me "Add website" me daal dena — ranking improve hogi. 📈

## 📁 Structure

```
├── index.html          # Pura website (single page)
├── css/style.css       # Design / styling
├── js/main.js          # Menu data + CONFIG + interactions
└── images/             # Food photos (AI-generated placeholders)
```

---
© Tej Patta Pure Veg Restaurant, Bus Stand, By Pass Road, Chouraha, Bhawani Mandi (Raj.) 326502
