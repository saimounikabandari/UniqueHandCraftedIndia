# 🧶 Loopy & Lovely — Your Crochet Shop

A cute, pastel, handmade-ready website for your crochet products.

---

## 📁 File Structure

```
crochet-shop/
├── index.html        ← Main website file (open this in browser)
├── style.css         ← All the colors, fonts, layout
├── app.js            ← Website logic (routing, rendering)
├── products.js       ← ⭐ YOUR DATA — edit this to change products & info
└── images/           ← Put all your product photos here
    ├── placeholder-keychain-1.svg
    ├── placeholder-tote-1.svg
    └── (your real photos go here)
```

---

## 🚀 How to Run the Website

### Option A — Open directly in browser (easiest)
1. Double-click `index.html`
2. Your website opens in your browser
3. Done! ✅

### Option B — Use a local server (recommended for sharing)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the "Live Server" extension
3. Right-click `index.html` → **Open with Live Server**
4. Your site opens at `http://localhost:5500`

### Option C — Free hosting with GitHub Pages
1. Create a free [GitHub](https://github.com) account
2. Create a new repository, upload all files
3. Go to Settings → Pages → select "main" branch → Save
4. Your site is live at `https://yourusername.github.io/repo-name` 🎉

---

## ✏️ How to Add or Edit Products

Open `products.js` in any text editor (Notepad, VS Code, etc.)

### Change a product's info
Find it by name and update the fields:
```js
{
  id: 1,
  name: "Strawberry Keychain",   // ← product name
  category: "keychain",          // ← see categories below
  price: 5.99,                   // ← price in dollars
  description: "...",            // ← shown on product page
  image: "images/my-photo.jpg",  // ← your photo filename
  tags: ["bestseller"]           // ← "bestseller", "new", or []
},
```

### Add a new product
Copy any existing product block and paste it before the closing `]`.
Change the `id` to a new unique number (e.g. 13, 14, 15...).

### Available categories
| Category ID      | Shows as        |
|-----------------|-----------------|
| `keychain`      | Keychains 🔑    |
| `tote-bag`      | Tote Bags 👜    |
| `phone-cover`   | Phone Covers 📱 |
| `earbuds-case`  | Earbuds Cases 🎧|
| `hairband`      | Hairbands 🎀    |
| `clip`          | Hair Clips ✨   |

---

## 📸 How to Add Your Real Product Photos

1. Take a photo of your product (square/close-up looks best!)
2. Name the file something simple: `keychain-pink-bunny.jpg`
3. Put it in the `images/` folder
4. In `products.js`, change the `image` field:
   ```js
   image: "images/keychain-pink-bunny.jpg",
   ```
5. Refresh your browser — done!

**Tips for great product photos:**
- Natural light is your best friend ☀️
- Plain white or pastel background works beautifully
- Square photos (1:1 ratio) look best in the grid

---

## 🔗 How to Update Your Contact Links

In `products.js`, find the `SHOP_INFO` section at the bottom:

```js
const SHOP_INFO = {
  name: "Loopy & Lovely",
  tagline: "handmade with heart ♡",
  instagram: "https://instagram.com/yourhandle",   // ← your IG
  facebook:  "",                                   // ← your FB (or leave "")
  whatsapp:  "https://wa.me/1XXXXXXXXXX",          // ← your WhatsApp
  email:     "hello@yourshop.com",                 // ← your email
  orderMessage: "Hi! I'd love to order: "          // ← message prefix
};
```

**To get your WhatsApp link:**
1. Go to `https://wa.me/` + your number with country code
2. Example: US number (555) 123-4567 → `https://wa.me/15551234567`

---

## 🎨 How to Change Colors

Open `style.css` and find the `:root` section at the top:

```css
:root {
  --pink:       #f9a8c0;   /* main pink color */
  --pink-dark:  #d4607a;   /* buttons, prices */
  --lavender:   #d8b4f8;   /* blob accent */
  --mint:       #a8e6cf;   /* "new" badge */
  --cream:      #fffbf7;   /* page background */
  ...
}
```

Change the hex color codes to whatever colors you love!

---

## ✍️ How to Update the About Page

In `index.html`, find the section with the comment:
```html
<!-- ✏️ UPDATE THIS SECTION with your own story! -->
```
Edit the text to tell your real story!

To add your photo, replace this line:
```html
<!-- Replace this div with an <img ...> -->
```
with:
```html
<img src="images/your-photo.jpg" alt="Me crocheting" style="width:100%; border-radius:20px;" />
```

---

## 🛍️ How Ordering Works

When a customer clicks a product and taps "Order via WhatsApp" (or Instagram/Email), it opens your messaging app with a pre-filled message like:

> "Hi! I'd love to order: Strawberry Keychain ($5.99)"

No payment processing needed — you handle it personally! 💌

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Photos not showing | Make sure the filename in `products.js` matches exactly (including capitalization) |
| Website not updating | Try hard-refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac) |
| WhatsApp link not working | Make sure to include country code (no + or spaces) |
| Contact form not working | Make sure `email` in SHOP_INFO is filled in correctly |

---

Made with 🩷 — Happy crocheting!
