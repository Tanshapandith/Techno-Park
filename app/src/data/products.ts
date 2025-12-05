export const products: Product[] = [
  {
    id: "p1",
    name: "Galaxy S24 Ultra 5G",
    brand: "Samsung",
    price: 99999,
    oldPrice: 119999,
    discount: 17,
    categoryId: "phones",
    rating: 4.8,
    isBestSeller: true,
    stock: 12,

    image: "https://i.pinimg.com/1200x/33/66/f0/3366f0ca8a7fce35e2a154065ee75da5.jpg",
    thumbnail: "https://i.pinimg.com/736x/d4/85/36/d48536cd1a2e1df2413b2eb1b662f5a4.jpg",

    images: [
      "https://i.pinimg.com/1200x/33/66/f0/3366f0ca8a7fce35e2a154065ee75da5.jpg",
      
    ],

    description:
      "The Samsung Galaxy S24 Ultra 5G features a powerful Snapdragon chipset, 200MP camera system, and stunning AMOLED display for superior performance.",

    highlights: [
      "200MP Pro camera",
      "5000mAh long-lasting battery",
      "S-Pen support",
      "Snapdragon 8 Gen 3",
    ],

    specifications: {
      Display: "6.8-inch Dynamic AMOLED 2X",
      Processor: "Snapdragon 8 Gen 3",
      RAM: "12GB",
      Storage: "256GB",
      Battery: "5000mAh",
      Camera: "200MP + 50MP + 12MP + 10MP",
    },

    colors: ["Black", "Titanium Gray", "Titanium Blue"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Free delivery within 3–5 days.",
    returnPolicy: "10-day replacement policy.",
  },

  {
    id: "p2",
    name: "iPhone 15 Pro Max",
    brand: "Apple",
    price: 129999,
    oldPrice: 149999,
    discount: 14,
    categoryId: "phones",
    rating: 4.9,
    isBestSeller: true,
    stock: 8,

    image: "https://i.pinimg.com/736x/55/d9/25/55d925e354d1320a2b7b12be3e31bd29.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/18/37/ca/1837ca65b41cc9f395c5a6a144d8e539.jpg",

    images: [
      "https://i.pinimg.com/736x/55/d9/25/55d925e354d1320a2b7b12be3e31bd29.jpg",
      "https://i.pinimg.com/736x/34/4a/7d/344a7d5de4b2e4f1aca8f2f636af8d01.jpg",
    ],

    description:
      "The iPhone 15 Pro Max features a titanium body, A17 Pro chip and an advanced camera system designed for professionals.",

    highlights: [
      "A17 Pro chipset",
      "5x Optical Zoom",
      "Titanium build",
      "Always-On Display",
    ],

    specifications: {
      Display: "6.7-inch Super Retina XDR",
      Processor: "A17 Pro chip",
      RAM: "8GB",
      Storage: "256GB",
      Camera: "48MP + 12MP + 12MP",
      Battery: "4422mAh",
    },

    colors: ["Black Titanium", "White Titanium", "Blue Titanium"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Free express delivery in 2–4 days.",
    returnPolicy: "7-day return policy.",
  },

  {
    id: "p3",
    name: 'MacBook Pro 16" M3',
    brand: "Apple",
    price: 249999,
    oldPrice: 279999,
    discount: 11,
    categoryId: "laptops",
    rating: 4.7,
    stock: 5,

    image:
      "https://i.pinimg.com/1200x/37/af/07/37af0765eeb3d0dde512ea8fd49807d1.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/e5/70/71/e570719a4429e1a3e20ba36f4d3ec8f6.jpg",

    images: [
      "https://i.pinimg.com/1200x/37/af/07/37af0765eeb3d0dde512ea8fd49807d1.jpg",
      "https://i.pinimg.com/736x/87/f1/60/87f1605c63a13e2df5df2b1bcd5c26f2.jpg",
    ],

    description:
      "The MacBook Pro 16-inch powered by the M3 chip provides industry-leading performance for demanding workloads including editing and design.",

    highlights: [
      "M3 Processor",
      "Liquid Retina XDR Display",
      "Up to 22 hours battery",
      "Studio-quality microphones",
    ],

    specifications: {
      Display: '16.2-inch Liquid Retina XDR',
      Processor: "Apple M3",
      RAM: "16GB",
      Storage: "512GB SSD",
      Battery: "100Wh",
      GPU: "12-core",
    },

    colors: ["Space Gray", "Silver"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Free delivery in 2–5 days.",
    returnPolicy: "No return, replacement only.",
  },

  {
    id: "p4",
    name: "Gaming Laptop RTX 4070",
    brand: "Asus ROG",
    price: 154999,
    oldPrice: 179999,
    discount: 14,
    categoryId: "laptops",
    rating: 4.5,
    isNew: true,
    stock: 10,

    image:
      "https://i.pinimg.com/1200x/a2/1a/1a/a21a1a053bdb701d8749b48f1c0fd450.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/75/4f/ce/754fced01a88e7427c93e966fcf04a0c.jpg",

    images: [
      "https://i.pinimg.com/1200x/a2/1a/1a/a21a1a053bdb701d8749b48f1c0fd450.jpg",
      "https://i.pinimg.com/736x/19/47/5e/19475e4b753d9a1d6bb28fa9d8cd82ef.jpg",
    ],

    description:
      "Asus ROG gaming laptop with RTX 4070 delivers ultra-smooth performance for high-end gaming and productivity.",

    highlights: [
      "NVIDIA RTX 4070 GPU",
      "165Hz QHD Display",
      "RGB Backlit Keyboard",
      "Advanced Cooling System",
    ],

    specifications: {
      Display: "15.6-inch QHD 165Hz",
      Processor: "Intel i9 13th Gen",
      RAM: "16GB DDR5",
      Storage: "1TB SSD",
      GPU: "RTX 4070 8GB",
    },

    colors: ["Black"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Standard delivery in 3–6 days.",
    returnPolicy: "10-day return policy.",
  },

  {
    id: "p5",
    name: '4K Ultra HD Smart TV 55"',
    brand: "Sony Bravia",
    price: 58999,
    oldPrice: 69999,
    discount: 16,
    categoryId: "tv",
    rating: 4.4,
    stock: 20,

    image:
      "https://i.pinimg.com/1200x/e1/b0/63/e1b063953555125a1c6441b5718634ca.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/e1/07/e5/e107e551c188cc2fdfb6e0c2eaa3e6e3.jpg",

    images: [
      "https://i.pinimg.com/1200x/e1/b0/63/e1b063953555125a1c6441b5718634ca.jpg",
      "https://i.pinimg.com/736x/35/72/12/3572128d9543e2aa9875b9e998a874e9.jpg",
    ],

    description:
      "Sony Bravia 55-inch Smart TV offers crystal-clear 4K visuals with advanced HDR and Dolby Audio support.",

    highlights: [
      "4K Ultra HD",
      "Dolby Audio",
      "Smart Google TV",
      "Bezel-less Design",
    ],

    specifications: {
      Display: "55-inch LED 4K UHD",
      Resolution: "3840 x 2160",
      HDMI: "3 ports",
      USB: "2 ports",
      RefreshRate: "60Hz",
    },

    colors: ["Black"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Delivery within 4–7 days.",
    returnPolicy: "7-day replacement.",
  },

  {
    id: "p6",
    name: "Noise Cancelling Headphones",
    brand: "Sony WH-1000XM4",
    price: 12999,
    oldPrice: 15999,
    discount: 19,
    categoryId: "audio",
    rating: 4.3,
    stock: 35,

    image:
      "https://i.pinimg.com/1200x/d7/0f/be/d70fbe3d5aa335e79779f498ffb99d35.jpg",
    thumbnail:
      "https://i.pinimg.com/1200x/d7/0f/be/d70fbe3d5aa335e79779f498ffb99d35.jpg",

    images: [
      "https://i.pinimg.com/1200x/d7/0f/be/d70fbe3d5aa335e79779f498ffb99d35.jpg",
      "https://i.pinimg.com/736x/18/24/e3/1824e3fbfd8fc9cc7a6481dd11cb32e5.jpg",
    ],

    description:
      "Sony WH-1000XM4 wireless headphones with industry-leading noise cancellation and 30-hour battery life.",

    highlights: [
      "Industry-leading ANC",
      "30-hour battery",
      "Quick Attention Mode",
      "Multi-device pairing",
    ],

    specifications: {
      BatteryLife: "30 hours",
      Charging: "USB-C Fast Charging",
      Connectivity: "Bluetooth 5.0",
      DriverUnit: "40mm",
    },

    colors: ["Black", "Silver"],
    inCart: false,
    inWishlist: false,
    quantity: 0,

    shippingInfo: "Delivery in 2–4 days.",
    returnPolicy: "7-day return.",
  },
];
