# Aditya Traders — Website Admin Guide

**A complete, beginner-friendly static website for Aditya Traders.**
Built with pure HTML, CSS, and JavaScript — no frameworks, no build tools required.

---

## 📁 Project Structure (Single Folder)

```
aditya-traders/
│
├── index.html          ← Home page
├── about.html          ← About Us page
├── products.html       ← Products catalogue page
├── contact.html        ← Contact page with form & map
│
├── style.css           ← All styles (one file)
├── main.js             ← All JavaScript (menu, animations, products)
├── products.js         ← ★ ADMIN: Update stock & products here
├── language.js         ← Language switcher logic
├── en.js               ← English text strings
├── hi.js               ← Hindi text strings
│
├── logo.png            ← ★ REPLACE: Your business logo
├── about.jpg           ← ★ REPLACE: Warehouse / team photo
├── ultratech.jpg       ← ★ REPLACE: UltraTech Cement photo
├── super.jpg           ← ★ REPLACE: Super Cement photo
├── weatherplus.jpg     ← ★ REPLACE: Weather Plus Cement photo
├── sariya8mm.jpg       ← ★ REPLACE: TMT Bar 8mm photo
├── sariya10mm.jpg      ← ★ REPLACE: TMT Bar 10mm photo
├── sariya12mm.jpg      ← ★ REPLACE: TMT Bar 12mm photo
├── placeholder.svg     ← Auto-shown when image is missing
│
└── README.md           ← This file
```

---

## 🚀 1. How to Run the Website

### Option A — Open directly in browser (local preview)
1. Double-click `index.html` to open it in your browser.
2. Navigate between pages using the menu.

> ⚠️ The language switcher saves preferences in `localStorage`.
> This works best when served over HTTP, not as a local `file://`.

### Option B — Deploy to Netlify (Recommended, FREE)
1. Go to [netlify.com](https://netlify.com) → Sign up free
2. Drag and drop the entire `aditya-traders/` folder onto the Netlify dashboard
3. Your site is live instantly with a free URL!

### Option C — Deploy to GitHub Pages (FREE)
1. Create a free account at [github.com](https://github.com)
2. Create a new repository named `aditya-traders`
3. Upload all files from this folder
4. Go to Settings → Pages → select branch `main` → Save
5. Your site will be live at `https://yourusername.github.io/aditya-traders/`

### Option D — Deploy to Vercel (FREE)
1. Go to [vercel.com](https://vercel.com) → Sign up
2. Import your GitHub repository or drag-drop the folder
3. Click Deploy

---

## 📦 2. How to Update Products

Open `products.js` in any text editor (Notepad, VS Code, etc.)

Each product looks like this:
```javascript
{
  id: 1,
  nameEn: "UltraTech Cement",      // English name
  nameHi: "अल्ट्राटेक सीमेंट",   // Hindi name
  category: "cement",               // "cement" or "sariya"
  image: "ultratech.jpg",           // Image filename
  descEn: "Description in English",
  descHi: "हिंदी में विवरण",
  unit: "50 kg Bag",
  unitHi: "50 किग्रा बैग",
  stock: true                       // true = In Stock, false = Out of Stock
}
```

**To edit a product:** Find it by name and change the values.

---

## 🟢 3. How to Update Stock Status

In `products.js`, find the product and change:
- `stock: true`  → Shows green **"In Stock"** badge + enables Enquire button
- `stock: false` → Shows red **"Out of Stock"** badge + disables Enquire button

**Example — Mark UltraTech as Out of Stock:**
```javascript
{ id: 1, nameEn: "UltraTech Cement", ..., stock: false }
```

Save the file. Refresh the website. Done!

---

## ➕ 4. How to Add a New Product

In `products.js`, copy this template and paste it before the closing `]`:

```javascript
,{
  id: 8,                             // Use next available number
  nameEn: "My New Product",
  nameHi: "मेरा नया उत्पाद",
  category: "cement",               // "cement" or "sariya"
  image: "mynewproduct.jpg",        // Place the image file in this folder
  descEn: "Product description here.",
  descHi: "उत्पाद विवरण यहाँ।",
  unit: "50 kg Bag",
  unitHi: "50 किग्रा बैग",
  stock: true
}
```

> Don't forget the comma (`,`) before the `{` when adding to the middle of the list.

---

## 📞 5. How to Update Contact Details

Contact details appear in multiple places. Search for the current number/email:

### Phone Number
- **`main.js`** line 14: `const BUSINESS_PHONE = "9300525508";`
- **`main.js`** line 16: `const WHATSAPP_NUMBER = "919300525508";`
- **`index.html`**, `about.html`, `products.html`, `contact.html` — search for `tel:9300525508`

### Email Address
- **`main.js`** line 15: `const BUSINESS_EMAIL = "shekharsingh612@gmail.com";`
- All HTML files — search for `mailto:shekharsingh612@gmail.com`

### Address / Business Hours
- **`en.js`**: `address_text` and `hours_text` keys
- **`hi.js`**: same keys in Hindi

> **Tip:** Use Find & Replace (Ctrl+H) in VS Code or Notepad++ to update all at once.

---

## 🖼️ 6. How to Replace Images

1. Prepare your image file (JPG or PNG, ideally under 300KB for fast loading)
2. Rename it to match the filename expected (see the list below)
3. Place it in the same `aditya-traders/` folder

| Filename         | What to Replace With                          |
|------------------|-----------------------------------------------|
| `logo.png`       | Your business logo (square, transparent PNG)  |
| `about.jpg`      | Photo of your shop, warehouse, or team        |
| `ultratech.jpg`  | UltraTech Cement bag photo                    |
| `super.jpg`      | Super Cement bag photo                        |
| `weatherplus.jpg`| Weather Plus Cement bag photo                 |
| `sariya8mm.jpg`  | 8mm TMT bar / bundle photo                    |
| `sariya10mm.jpg` | 10mm TMT bar / bundle photo                   |
| `sariya12mm.jpg` | 12mm TMT bar / bundle photo                   |

> If an image file is missing, a grey placeholder with the filename will be shown automatically.

**To use a different filename:** Update the `image:` field in `products.js` for that product.

---

## 🗺️ 7. How to Update the Map Location

1. Go to [maps.google.com](https://maps.google.com)
2. Search for your exact shop address
3. Click the **Share** button → **Embed a map** tab
4. Copy the full `<iframe src="...">` HTML
5. Open `contact.html` in a text editor
6. Find the `<!-- ADMIN: REPLACE THE src BELOW -->` comment
7. Replace the entire `<iframe>` block (or just the `src="..."` URL) with your new one

---

## 🌐 8. Language Switcher

The website supports instant English ↔ Hindi switching without page reload.

- All text is stored in `en.js` (English) and `hi.js` (Hindi)
- The selected language is saved and remembered across all pages
- To add/edit translations: open `en.js` or `hi.js` and update the values

---

## 📬 9. Making the Contact Form Send Real Emails

The contact form currently works visually but doesn't send emails.
To make it functional, use one of these free services:

### Formspree (Easiest)
1. Sign up at [formspree.io](https://formspree.io)
2. Create a form → get a URL like `https://formspree.io/f/xxxxxxxx`
3. In `contact.html`, change the `<form>` tag to:
   ```html
   <form id="contact-form" action="https://formspree.io/f/xxxxxxxx" method="POST">
   ```
4. Remove the `e.preventDefault()` line in `main.js` contact form handler

### Netlify Forms (if hosting on Netlify)
1. Add `netlify` attribute to the form tag:
   ```html
   <form id="contact-form" netlify name="contact">
   ```
2. Add `<input type="hidden" name="form-name" value="contact" />` inside the form

---

## 🔧 Quick Reference — Most Common Changes

| What to change         | File to open      | What to look for              |
|------------------------|-------------------|-------------------------------|
| Stock status           | `products.js`     | `stock: true/false`           |
| Product name/desc      | `products.js`     | `nameEn`, `descEn`, etc.      |
| Add new product        | `products.js`     | Copy & paste a product block  |
| Phone number           | `main.js` + HTML  | `9300525508`                  |
| Email address          | `main.js` + HTML  | `shekharsingh612@gmail.com`   |
| Logo                   | Replace `logo.png`| —                             |
| Map location           | `contact.html`    | `<iframe src="...">`          |
| English text           | `en.js`           | Key → value pairs             |
| Hindi text             | `hi.js`           | Key → value pairs             |

---

## 💡 Tips

- **Always test in a browser** after making changes
- **Use VS Code** (free) for editing — it shows errors and has autocomplete
- **Image file names are case-sensitive** on Linux/Mac servers — use lowercase
- **Backup before editing** — copy the folder before making major changes

---

*Website designed and built for Aditya Traders, Jashpur
, Chhattisgarh.*
