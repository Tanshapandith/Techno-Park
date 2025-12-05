export type Product = {
  id: string;
  name: string;
  brand: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  categoryId: string;
  rating: number;
  reviews: number;
  isBestSeller?: boolean;
  isNew?: boolean;
  stock: string;
  delivery: string;
  emi: boolean;
  colors?: string[];
  image: string;
  thumbnail?: string;
  description: string;
  highlights: string[];
  specs: Record<string, string>;
};

export const products: Product[] = [
  /* -------------------------------------------------------------------------- */
  /*                                SMARTPHONES                                */
  /* -------------------------------------------------------------------------- */

  {
    id: "p1",
    name: "Samsung Galaxy S24 Ultra 5G",
    brand: "Samsung",
    price: 99999,
    oldPrice: 119999,
    discount: 17,
    categoryId: "phones",
    rating: 4.8,
    reviews: 5321,
    isBestSeller: true,
    isNew: true,
    stock: "In Stock",
    delivery: "Free Delivery Tomorrow",
    emi: true,
    colors: ["#000000", "#A39F96", "#445B9C"],
    image:
      "https://i.pinimg.com/1200x/33/66/f0/3366f0ca8a7fce35e2a154065ee75da5.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/d4/85/36/d48536cd1a2e1df2413b2eb1b662f5a4.jpg",
    description:
      "Samsung Galaxy S24 Ultra features a titanium frame, 200MP camera, Snapdragon 8 Gen 3, and AI-powered enhancements.",
    highlights: [
      "200MP Pro Camera",
      "Snapdragon 8 Gen 3",
      "5000mAh Battery",
      "S-Pen Support",
      "Titanium Body",
    ],
    specs: {
      Display: "6.8-inch QHD+ AMOLED 120Hz",
      Processor: "Snapdragon 8 Gen 3",
      Camera: "200MP + 50MP + 12MP + 10MP",
      Battery: "5000mAh",
      OS: "Android 14",
    },
  },

  

  /* -------------------------------------------------------------------------- */
  /*                                   LAPTOPS                                  */
  /* -------------------------------------------------------------------------- */

  {
    id: "p2",
    name: 'Apple MacBook Pro 16" M3 (2024)',
    brand: "Apple",
    price: 249999,
    oldPrice: 279999,
    discount: 11,
    categoryId: "laptops",
    rating: 4.7,
    reviews: 2134,
    stock: "In Stock",
    delivery: "Free Delivery in 2 Days",
    emi: true,
    colors: ["#A0A0A0", "#1C1C1E"],
    image:
      "https://i.pinimg.com/1200x/37/af/07/37af0765eeb3d0dde512ea8fd49807d1.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/e5/70/71/e570719a4429e1a3e20ba36f4d3ec8f6.jpg",
    description:
      "MacBook Pro M3 delivers extreme performance with a mini-LED Liquid Retina XDR display and 22-hour battery life.",
    highlights: [
      "Apple M3 Chip",
      "22-hour Battery",
      "120Hz XDR Display",
      "6-Speaker System",
    ],
    specs: {
      Display: "16-inch Liquid Retina XDR",
      Processor: "Apple M3",
      Storage: "1TB SSD",
      RAM: "16GB Unified Memory",
      Battery: "Up to 22 hours",
    },
  },

  {
    id: "p3",
    name: "ASUS ROG Strix G15 — RTX 4070",
    brand: "ASUS ROG",
    price: 154999,
    oldPrice: 179999,
    discount: 14,
    categoryId: "laptops",
    rating: 4.5,
    reviews: 684,
    isNew: true,
    stock: "Limited Stock",
    delivery: "Guaranteed delivery in 2 days",
    emi: true,
    colors: ["#1A1A1A", "#3A3A3A"],
    image:
      "https://i.pinimg.com/1200x/a2/1a/1a/a21a1a053bdb701d8749b48f1c0fd450.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/75/4f/ce/754fced01a88e7427c93e966fcf04a0c.jpg",
    description:
      "ASUS ROG Strix G15 with RTX 4070 GPU, Ryzen 9 processor, RGB lighting, and blazing-fast 300Hz display.",
    highlights: [
      "RTX 4070 Graphics",
      "300Hz Display",
      "Liquid Cooling",
      "RGB Backlit Keyboard",
    ],
    specs: {
      Display: "15.6-inch FHD 300Hz",
      Processor: "Ryzen 9 7940HS",
      RAM: "16GB DDR5",
      Storage: "1TB SSD",
      GPU: "NVIDIA RTX 4070",
    },
  },

  /* -------------------------------------------------------------------------- */
  /*                                SMART TV                                    */
  /* -------------------------------------------------------------------------- */

  {
    id: "p4",
    name: 'Sony Bravia 55" 4K Ultra HD Smart TV',
    brand: "Sony",
    price: 58999,
    oldPrice: 69999,
    discount: 16,
    categoryId: "tv",
    rating: 4.4,
    reviews: 3211,
    stock: "In Stock",
    delivery: "Free Home Installation",
    emi: true,
    colors: ["#000000"],
    image:
      "https://i.pinimg.com/1200x/f5/4c/ff/f54cff8b9e22053801ee49659684b9a7.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/e1/07/e5/e107e551c188cc2fdfb6e0c2eaa3e6e3.jpg",
    description:
      "Sony Bravia 4K HDR Smart TV delivers stunning clarity with Dolby Vision, Dolby Atmos and Google TV integration.",
    highlights: [
      "4K HDR Display",
      "Dolby Vision + Dolby Atmos",
      "Google TV",
      "Bezel-less Design",
    ],
    specs: {
      Display: "55-inch 4K UHD",
      OS: "Google TV",
      RefreshRate: "60Hz",
      HDMI: "4 Ports",
      Audio: "20W Dolby Atmos",
    },
  },

  /* -------------------------------------------------------------------------- */
  /*                                 HEADPHONES                                 */
  /* -------------------------------------------------------------------------- */

  {
    id: "p5",
    name: "Sony WH-1000XM4 Noise Cancelling Headphones",
    brand: "Sony",
    price: 12999,
    oldPrice: 15999,
    discount: 19,
    categoryId: "audio",
    rating: 4.3,
    reviews: 5432,
    stock: "In Stock",
    delivery: "Free Delivery",
    emi: false,
    colors: ["#000000", "#C1BFB8"],
    image:
      "https://i.pinimg.com/736x/c7/5d/ef/c75defe815ac8ef2ee98ce189705af52.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/fd/f2/30/fdf23076b2c04bc202d7d5fa5d7c8e2e.jpg",
    description:
      "Industry-leading noise cancellation with crystal-clear sound, 30-hour battery life, and multipoint pairing.",
    highlights: [
      "30-hour Battery",
      "Noise Cancelling",
      "LDAC Hi-Res Audio",
      "Touch Controls",
    ],
    specs: {
      Battery: "30 Hours",
      Driver: "40mm",
      Connectivity: "Bluetooth 5.0",
      Charging: "USB-C Fast Charge",
      Weight: "254g",
    },
  },
  {
    id: "p6",
    name: "Apple iPhone 15 Pro Max",
    brand: "Apple",
    price: 129999,
    oldPrice: 149999,
    discount: 14,
    categoryId: "phones",
    rating: 4.9,
    reviews: 8412,
    isBestSeller: true,
    stock: "Only 3 left!",
    delivery: "Fast Delivery Available",
    emi: true,
    colors: ["#1C1C1E", "#D7D3CE", "#8A8A92"],
    image:
      "https://i.pinimg.com/736x/55/d9/25/55d925e354d1320a2b7b12be3e31bd29.jpg",
    thumbnail:
      "https://i.pinimg.com/736x/18/37/ca/1837ca65b41cc9f395c5a6a144d8e539.jpg",
    description:
      "iPhone 15 Pro Max with A17 Pro chip, titanium build, advanced 48MP camera system, and USB-C support.",
    highlights: [
      "48MP Pro Camera",
      "A17 Pro Chip",
      "Titanium Body",
      "USB-C Port",
      "All-day Battery Life",
    ],
    specs: {
      Display: "6.7-inch Super Retina XDR",
      Processor: "A17 Pro",
      Camera: "48MP + 12MP + 12MP",
      Battery: "4422mAh",
      OS: "iOS 17",
    },
  },
];
