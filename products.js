// ============================================================
//  🧶 PRODUCTS DATA — Edit this file to add/change products!
// ============================================================
// To add a new product:
//   1. Copy one of the objects below
//   2. Paste it at the end of the array (before the last ] )
//   3. Update the fields: id, name, category, price, description, image
//   4. For the image: put your photo in the "images/" folder and use the filename
//      e.g. image: "images/my-new-keychain.jpg"
//
// Categories available: "keychain" | "tote-bag" | "phone-cover" | "earbuds-case" | "hairband" | "clip"
// ============================================================

const PRODUCTS = [
  // ── KEYCHAINS ──────────────────────────────────────────────
  {
    id: 1,
    name: "Strawberry Keychain",
    category: "keychain",
    price: 5.99,
    description: "A super cute crochet strawberry keychain made with soft cotton yarn. Perfect little gift or bag accessory. Available in red or pink.",
    image: "images/placeholder-keychain-1.svg",
    tags: ["bestseller"]
  },
  {
    id: 2,
    name: "Bunny Keychain",
    category: "keychain",
    price: 6.99,
    description: "Adorable little bunny with floppy ears, crocheted with love. Comes with a sturdy keyring. Choose your bunny color!",
    image: "images/placeholder-keychain-2.svg",
    tags: ["new"]
  },

  // ── TOTE BAGS ──────────────────────────────────────────────
  {
    id: 3,
    name: "Daisy Tote Bag",
    category: "tote-bag",
    price: 28.00,
    description: "Handcrafted open-weave crochet tote bag with a daisy motif. Great for beach days, farmers markets, or everyday use. Sturdy and stylish.",
    image: "images/placeholder-tote-1.svg",
    tags: ["bestseller"]
  },
  {
    id: 4,
    name: "Mini Pastel Tote",
    category: "tote-bag",
    price: 22.00,
    description: "A smaller everyday tote in soft pastel yarn. Fits your essentials and looks precious doing it. Lined interior available on request.",
    image: "images/placeholder-tote-2.svg",
    tags: []
  },

  // ── PHONE COVERS ───────────────────────────────────────────
  {
    id: 5,
    name: "Floral Phone Sleeve",
    category: "phone-cover",
    price: 12.00,
    description: "A snug crochet sleeve for your phone with a tiny flower detail. Soft enough to protect from scratches. Message me with your phone model!",
    image: "images/placeholder-phone-1.svg",
    tags: ["new"]
  },
  {
    id: 6,
    name: "Cloud Phone Pouch",
    category: "phone-cover",
    price: 13.50,
    description: "Puffy cloud-shaped phone pouch with button closure. Cute and functional — keeps your phone safe in style.",
    image: "images/placeholder-phone-2.svg",
    tags: []
  },

  // ── EARBUDS CASES ──────────────────────────────────────────
  {
    id: 7,
    name: "Heart Earbuds Case",
    category: "earbuds-case",
    price: 9.00,
    description: "Heart-shaped crochet case for your wireless earbuds. Fits most standard earbud cases. Comes with a small zipper or button closure.",
    image: "images/placeholder-earbuds-1.svg",
    tags: ["bestseller"]
  },
  {
    id: 8,
    name: "Bear Earbuds Holder",
    category: "earbuds-case",
    price: 10.00,
    description: "The cutest little bear face pouch for your earbuds. Everyone will ask where you got it!",
    image: "images/placeholder-earbuds-2.svg",
    tags: ["new"]
  },

  // ── HAIRBANDS ──────────────────────────────────────────────
  {
    id: 9,
    name: "Bow Hairband",
    category: "hairband",
    price: 7.50,
    description: "A dainty crochet bow attached to a soft elastic hairband. Gentle on hair, strong on cuteness. Multiple colors available.",
    image: "images/placeholder-hair-1.svg",
    tags: []
  },
  {
    id: 10,
    name: "Floral Crown Headband",
    category: "hairband",
    price: 9.50,
    description: "A delicate headband with crocheted flower accents. Perfect for photos, special occasions, or just because.",
    image: "images/placeholder-hair-2.svg",
    tags: ["bestseller"]
  },

  // ── CLIPS ──────────────────────────────────────────────────
  {
    id: 11,
    name: "Mushroom Hair Clip",
    category: "clip",
    price: 4.50,
    description: "Tiny crochet mushroom glued onto a sturdy alligator clip. Comes in a set of 2. Great stocking stuffer!",
    image: "images/placeholder-clip-1.svg",
    tags: ["new"]
  },
  {
    id: 12,
    name: "Star Cluster Clips",
    category: "clip",
    price: 5.00,
    description: "Set of 3 mini star hair clips in pastel colors. Mix and match across your hairstyle for a dreamy look.",
    image: "images/placeholder-clip-2.svg",
    tags: []
  }
];

// ============================================================
//  SHOP INFO — Update your contact links and shop name here
// ============================================================
const SHOP_INFO = {
  name: "Unique Hand Crafted India", // Your shop name
  tagline: "handmade with heart ♡",
  instagram: "https://www.instagram.com/uniquehandcraftedindia",   // Your Instagram URL
  facebook:  "",                   // Your Facebook URL (leave "" to hide)
  whatsapp:  "https://wa.me/918985756540",          // Your WhatsApp link
  email:     "",                 // Your email
  orderMessage: "Hi! I'd love to order: "          // Pre-filled message prefix
};
