const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

export const brand = {
  name: "Dastaan",
  tagline: "A Tale of Spice",
  city: "Richmond, London",
  address: ["18 Kingsway Arcade, Hill Street", "Richmond, TW9 1AB, London"],
  phone: "020 7946 0182",
  email: "hello@dastaan.example",
};

export const nav = [
  "Home",
  "Our Story",
  "The Menu",
  "Gallery",
  "Private Dining",
  "Journal",
  "Visit & Contact",
];

export const images = {
  about: u("1517248135467-4c7edcad34c4"),
  feast: u("1626777552726-4a6b54c97e46", 2000),
  reviews: u("1414235077428-338989a2e8c0", 2000),
  privateDining: u("1592861956120-e524fc739696", 1600),
  room: [
    { src: u("1514933651103-005eec06c04b"), label: "The lantern bar" },
    { src: u("1514362545857-3bc16c4c7d1b", 800), label: "Signature serves" },
    { src: u("1551024709-8f23befc6f87", 800), label: "A tale in gold" },
  ],
};

export const plates = [
  u("1588166524941-3bf61a9c41db", 700),
  u("1603894584373-5ac82b2ae398", 700),
  u("1563379091339-03b21ab4a4f8", 700),
  u("1606491956689-2ea866880c84", 700),
  u("1574484284002-952d92456975", 700),
  u("1610192244261-3f33de3f55e4", 700),
  u("1645177628172-a94c1f96e6db", 700),
];

export const marqueeWords = [
  "Saffron", "Smoke", "Ember", "Spice", "Memory", "Craft", "Gathering", "Celebration",
];

export const categories = [
  { title: "Grills & Tandoor", text: "Fire-kissed, straight from the clay oven.", img: u("1599487488170-d11ec9c172f0", 600) },
  { title: "Slow Curries", text: "Patient sauces, spice-forward and deep.", img: u("1603894584373-5ac82b2ae398", 600) },
  { title: "Biryani & Rice", text: "Sealed pots of fragrant basmati.", img: u("1631515243349-e0cb75fb8d3a", 600) },
  { title: "Small Plates", text: "Street-side favourites to begin with.", img: u("1601050690597-df0568f70950", 600) },
  { title: "From the Garden", text: "Vegetarian dishes with real depth.", img: u("1567188040759-fb8a883dc6d8", 600) },
  { title: "The Bar", text: "Spiced cocktails & bright mocktails.", img: u("1551024709-8f23befc6f87", 600) },
];

export const signatures = [
  { tag: "House Favourite", title: "Old Delhi Makhani", text: "Charred chicken tikka folded into a velvet tomato, butter & fenugreek gravy.", img: u("1585937421612-70a008356fbe"), span: "wide" },
  { tag: "The Classic", title: "Railway Mutton Curry", text: "Bone-in mutton, slow-cooked the way the night trains served it.", img: u("1565557623262-b51c2513a641", 900), span: "narrow" },
  { tag: "Lucknow", title: "Dum Pukht Biryani", text: "Layered basmati and spiced lamb, sealed under pastry.", img: u("1631515243349-e0cb75fb8d3a", 900), span: "narrow" },
  { tag: "Chef's Signature", title: "Malabar Fish Curry", text: "Coastal coconut gravy, kokum and fresh curry leaf.", img: u("1574484284002-952d92456975"), span: "wide" },
  { tag: "Vegetarian", title: "Paneer Tikka Shaslik", text: "Smoked paneer, peppers & onion off the sizzling iron.", img: u("1567188040759-fb8a883dc6d8"), span: "half" },
  { tag: "To Share", title: "The Tandoor Platter", text: "Seekh kebab, malai tikka, lamb chops & king prawns.", img: u("1599487488170-d11ec9c172f0"), span: "half" },
];

export const stats = [
  { value: 4.9, decimals: 1, suffix: "★", label: "Guest rating" },
  { value: 320, decimals: 0, suffix: "", label: "Reviews & counting" },
  { value: 90, decimals: 0, suffix: "+", label: "Dishes on the menu" },
  { value: null, decimals: 0, suffix: "", label: "Stories told" },
];

/* Placeholder testimonials: replace with real guest reviews before launch. */
export const reviews = [
  { text: "Every dish tasted like it had a history behind it. The makhani alone is worth the trip — we're already planning our next visit.", name: "Sample guest" },
  { text: "Warm, generous service and a room that feels like an occasion. The biryani arrived sealed at the table and the whole place smelled of saffron.", name: "Sample guest" },
  { text: "Not your usual curry house. Spices you can actually taste, portions that are honest, and staff who genuinely care.", name: "Sample guest" },
  { text: "We booked for a birthday and they made the whole evening feel personal. Lovely cocktails too.", name: "Sample guest" },
];

export const hours = [
  ["Tue – Thu", "17:00 – 22:00"],
  ["Fri – Sat", "16:30 – 23:00"],
  ["Sunday", "12:30 – 21:30"],
  ["Monday", "Closed"],
];
