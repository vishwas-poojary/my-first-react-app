const products = [
  {
    id: 1,
    name: 'Apple iMac 27"',
    price: 149999,
    originalPrice: 179999,
    discount: 17,
    rating: 4.8,
    bestseller: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8DGtEeG4PIbFFGJ2X-FpuxcUi1jmf2INTZOgcIxHSHQ&s",
  },
  {
    id: 2,
    name: "iPhone 17 Pro Max",
    price: 89999,
    originalPrice: 99999,
    discount: 10,
    rating: 4.9,
    bestseller: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfhXVNDWRIr9P2mFmf8_199PSwEw6alhtHx4gjhnLJqw&s",
  },
  {
    id: 3,
    name: 'iPad Pro 12.9"',
    price: 109999,
    originalPrice: 129999,
    discount: 15,
    rating: 4.7,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS3pDMCX7SHvFpA_XoRiFrW45MDNXJ63r8BN5qJ-UkoOQ&s=10",
  },
  {
    id: 4,
    name: "PlayStation 5",
    price: 49999,
    originalPrice: 54999,
    discount: 9,
    rating: 4.8,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxToA_k4Y7ROSFIb2C4fjru9K5E4mJPeeezJwY6Kf9Sg&s=10",
  },
  // Add more products (at least 30) – you can generate with ChatGPT or manually
  {
    id: 5,
    name: "Samsung Galaxy S24 Ultra",
    price: 129999,
    originalPrice: 149999,
    discount: 13,
    rating: 4.9,
    bestseller: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJYbCaCkrS5ws1GfsRh3g3nIYNsA79gaN0hEiuTI-tgw&s=10",
  },
  {
    id: 6,
    name: 'MacBook Air M3 15"',
    price: 114999,
    originalPrice: 129999,
    discount: 12,
    rating: 4.8,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzgU-8k9SDLUCAGxDjjPglIH_uiQrYCbruYseRAE1q9A&s",
  },
  {
    id: 7,
    name: "Sony WH-1000XM5",
    price: 29999,
    originalPrice: 34999,
    discount: 14,
    rating: 4.7,
    bestseller: false,
    image:
      "data:image/webp;base64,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",
  },
  {
    id: 8,
    name: "Dell XPS 16 OLED",
    price: 159999,
    originalPrice: 179999,
    discount: 11,
    rating: 4.6,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&auto=format&fit=crop",
  },
  {
    id: 9,
    name: "Apple Watch Series 10",
    price: 45999,
    originalPrice: 49999,
    discount: 8,
    rating: 4.8,
    bestseller: true,
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&auto=format&fit=crop",
  },
  {
    id: 10,
    name: "Nothing Phone (2a)",
    price: 34999,
    originalPrice: 39999,
    discount: 13,
    rating: 4.4,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTh4OPyL0_3-AxY17qf4WiVDmKKekQ8d7i2c0b88B5Kxw&s",
  },
  {
    id: 11,
    name: "Logitech MX Mechanical",
    price: 15999,
    originalPrice: 18999,
    discount: 16,
    rating: 4.5,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqJnU-nbxKakNmv1-Vgs5hhtcigwKNj93zCMM27ymQYA&s",
  },
  {
    id: 12,
    name: 'iPad Air 13" M2',
    price: 79999,
    originalPrice: 89999,
    discount: 11,
    rating: 4.7,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSHIOIl9GP5eIm_tFLskMReQxPa-5Hlp84rKgR4jy-ZPg&s=10",
  },
  {
    id: 13,
    name: "Bose QuietComfort Ultra",
    price: 35999,
    originalPrice: 39999,
    discount: 10,
    rating: 4.9,
    bestseller: true,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop",
  },
  {
    id: 14,
    name: 'LG 32" UltraFine 4K',
    price: 89999,
    originalPrice: 104999,
    discount: 14,
    rating: 4.3,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400&auto=format&fit=crop",
  },
  {
    id: 15,
    name: "Asus ROG Zephyrus G16",
    price: 169999,
    originalPrice: 189999,
    discount: 11,
    rating: 4.7,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=400&auto=format&fit=crop",
  },
  {
    id: 16,
    name: "OnePlus Nord 4",
    price: 29999,
    originalPrice: 32999,
    discount: 9,
    rating: 4.2,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR5lGizVtL8fkcFC6Ek_GuJoat6rkqrJIQCmtJg_XQOtw&s",
  },
  {
    id: 17,
    name: "Samsung Galaxy Tab S9 Ultra",
    price: 99999,
    originalPrice: 119999,
    discount: 17,
    rating: 4.8,
    bestseller: true,
    image:
      "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&auto=format&fit=crop",
  },
  {
    id: 18,
    name: "JBL Flip 6 Bluetooth Speaker",
    price: 9999,
    originalPrice: 12999,
    discount: 23,
    rating: 4.5,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&auto=format&fit=crop",
  },
  {
    id: 19,
    name: "Razer Basilisk V3 Pro",
    price: 11999,
    originalPrice: 14999,
    discount: 20,
    rating: 4.6,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&auto=format&fit=crop",
  },
  {
    id: 20,
    name: "Xiaomi 14 Ultra",
    price: 79999,
    originalPrice: 89999,
    discount: 11,
    rating: 4.4,
    bestseller: false,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1mR8aUKLbKV1CTrVFQdAUxZx-y7WIEznIQ6t4c6IOIA&s",
  },
  {
    id: 21,
    name: "SteelSeries Arctis Nova Pro",
    price: 24999,
    originalPrice: 29999,
    discount: 17,
    rating: 4.7,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&auto=format&fit=crop",
  },
  {
    id: 22,
    name: "Google Pixel 8 Pro",
    price: 84999,
    originalPrice: 99999,
    discount: 15,
    rating: 4.6,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400&auto=format&fit=crop",
  },
  {
    id: 23,
    name: 'HP Spectre x360 16"',
    price: 139999,
    originalPrice: 159999,
    discount: 13,
    rating: 4.5,
    bestseller: false,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&auto=format&fit=crop",
  },
  {
    id: 24,
    name: "Garmin Fenix 8 Solar",
    price: 89999,
    originalPrice: 104999,
    discount: 14,
    rating: 4.8,
    bestseller: true,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEF24Guqt_bhcLbcUvxkBNBt5pOEZarcIjwcBphpqZLQ&s=10",
  },
];

export default products;
