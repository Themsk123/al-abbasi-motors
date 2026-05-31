# Al-Abbasi Motors — Website Guide

## 📁 Folder Structure

```
al-abbasi-motors/
│
├── index.html              ← Main website file (structure)
│
├── assets/
│   ├── css/
│   │   ├── main.css        ← Colors, fonts, global styles (THEME CONTROL)
│   │   ├── header.css      ← Header / Navigation
│   │   ├── hero.css        ← Hero banner section
│   │   ├── services.css    ← Service cards
│   │   ├── contact.css     ← Contact & location
│   │   └── footer.css      ← Footer
│   │
│   ├── js/
│   │   └── main.js         ← Website interactions
│   │
│   └── images/             ← Apni images yahan rakhein
│
└── data/
    └── services.js         ← ⭐ SIRF YAHAN services update karein
```

---

## ✏️ Common Changes (Sirf inhe touch karein)

### 1. Phone Number Change Karna
`data/services.js` file kholo → `WORKSHOP_INFO` mein:
```js
phone: "+91 98765 43210",
whatsapp: "9198765432210",  // country code ke saath, no spaces
```

### 2. Naya Service Add Karna
`data/services.js` file → `SERVICES` array mein naya object add karo:
```js
{
  id: 9,
  icon: "fa-car",           // Font Awesome icon name
  title: "Naya Service",
  description: "Service ki description yahan.",
  badge: ""                 // "" = koi badge nahi, "New" ya "Popular" likh sakte ho
}
```
Available icons dekho: https://fontawesome.com/icons

### 3. Address / Google Maps Update Karna
`data/services.js` → `WORKSHOP_INFO.address`:
```js
address: {
  line1: "Shop No. 5, Main Bazar",
  line2: "Jhunjhunu, Rajasthan – 333001",
  googleMapsUrl: "https://maps.google.com/?q=YOUR_EXACT_LOCATION"
}
```
Google Maps mein apni location dhundo → Share → Copy link → yahan paste karo

### 4. Color Theme Change Karna
`assets/css/main.css` → `:root` section:
```css
--red:        #C0392B;   /* Main brand color */
--red-bright: #E74C3C;   /* Hover/accent color */
```

### 5. Working Hours Update Karna
`data/services.js` → `WORKSHOP_INFO.hours`:
```js
hours: {
  weekdays: "Mon – Sat: 9:00 AM – 8:00 PM",
  sunday: "Sun: 10:00 AM – 4:00 PM"
}
```

---

## 🚀 GitHub Pages pe Free Hosting

### Step 1: GitHub Account
1. `github.com` pe jao
2. Sign Up karo (free)

### Step 2: New Repository Banao
1. GitHub pe **"New repository"** click karo
2. Name: `al-abbasi-motors` (ya kuch bhi)
3. Public rakho
4. Create Repository click karo

### Step 3: Files Upload Karo
1. Repository mein **"uploading an existing file"** click karo
2. Saari files drag-and-drop karo (folder structure same rakho)
3. "Commit changes" click karo

### Step 4: GitHub Pages ON Karo
1. Repository → **Settings** tab
2. Left sidebar → **Pages**
3. Source: **"Deploy from a branch"**
4. Branch: **main** → folder: **/ (root)**
5. **Save** click karo

### Step 5: Website Live! 🎉
2-3 minute mein aapki website live ho jayegi:
`https://yourusername.github.io/al-abbasi-motors`

---

## 📞 Help chahiye?
Koi bhi change karna ho ya kuch samajh nahi aaya to batao!
