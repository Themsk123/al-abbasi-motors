# Auto Garage Pro — Website Guide

Welcome! This guide will help you update and manage your website easily.
No coding experience needed — just follow the sections below.

---

## 📁 Folder Structure

```bash
auto-garage-pro/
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
│   └── images/             ← Add your own images here
│
└── data/
    └── services.js         ← ⭐ Update services only here
```

---

# ✏️ Common Updates

## 1. Change Phone Number

Open:

```bash
data/services.js
```

Inside `WORKSHOP_INFO`:

```js
phone: "+1 (555) 123-4567",
whatsapp: "15551234567",
```

**Important:**
WhatsApp number must include country code and no spaces.

Example:

✅ `15551234567`
❌ `+1 555 123 4567`

---

## 2. Add a New Service

Open:

```bash
data/services.js
```

Find the `SERVICES` array and add:

```js
{
  id: 9,
  icon: "fa-car",
  title: "Wheel Alignment",
  description: "Professional wheel alignment and balancing service.",
  badge: ""
}
```

Optional badge examples:

```js
badge: "New"
badge: "Popular"
badge: ""
```

Available icons:
https://fontawesome.com/icons

---

## 3. Update Address / Google Maps

Open:

```bash
data/services.js
```

Update:

```js
address: {
  line1: "123 Main Street",
  line2: "Downtown City, State 00000",
  googleMapsUrl: "https://maps.google.com/?q=YOUR_LOCATION"
}
```

How:

1. Open Google Maps
2. Search your location
3. Click **Share**
4. Copy link
5. Paste inside `googleMapsUrl`

---

## 4. Change Website Colors

Open:

```bash
assets/css/main.css
```

Find `:root`

Example:

```css
--red:        #C0392B;
--red-bright: #E74C3C;
```

You can replace these with your own brand colors.

Example:

Blue:

```css
--red:        #1565C0;
--red-bright: #1E88E5;
```

Green:

```css
--red:        #2E7D32;
--red-bright: #43A047;
```

---

## 5. Update Working Hours

Open:

```js
data/services.js
```

Edit:

```js
hours: {
  weekdays: "Mon – Sat: 9:00 AM – 7:00 PM",
  sunday: "Sun: Closed"
}
```

---

# 🚀 Free Hosting with GitHub Pages

## Step 1 — Create GitHub Account

Go to:

github.com

Sign up for free.

---

## Step 2 — Create Repository

1. Click **New repository**
2. Name it:

```bash
auto-garage-pro
```

3. Set it to **Public**
4. Click **Create repository**

---

## Step 3 — Upload Website Files

1. Open repository
2. Click:

**uploading an existing file**

3. Drag and drop all project files
4. Keep folder structure same
5. Click:

**Commit changes**

---

## Step 4 — Enable GitHub Pages

1. Open repository
2. Go to **Settings**
3. Left sidebar → **Pages**
4. Source:

**Deploy from a branch**

5. Branch:

```bash
main
```

Folder:

```bash
/ (root)
```

6. Click **Save**

---

## Step 5 — Website is Live 🎉

After 2–3 minutes:

```bash
https://yourusername.github.io/auto-garage-pro
```

---

# 📌 Notes

* Keep folder names unchanged
* Only update files mentioned above
* Add your images inside:

```bash
assets/images/
```

* Backup files before big changes

---

# 📞 Need Help?

If you want extra sections added later (gallery, testimonials, booking form, etc.), feel free to update the project anytime.

Thanks for using this template 🚗
