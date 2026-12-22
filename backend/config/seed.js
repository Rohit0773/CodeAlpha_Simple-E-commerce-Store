const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);
const dotenv = require('dotenv');
const connectDB = require('./db');
const Product = require('../models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    description: 'Premium over-ear Bluetooth headphones with active noise cancellation, 30-hour battery life, and crystal-clear studio sound.',
    price: 129.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80',
    stock: 25,
    rating: 4.8
  },
  {
    name: 'Smart Fitness Watch Pro',
    description: 'Track your heart rate, sleep, workouts, and notifications with a bright AMOLED display and 7-day battery life.',
    price: 89.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    stock: 18,
    rating: 4.6
  },
  {
    name: 'Portable Bluetooth Speaker',
    description: 'Compact waterproof wireless speaker with deep bass, 360-degree sound, and 12 hours of continuous playtime.',
    price: 49.99,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=600&q=80',
    stock: 30,
    rating: 4.5
  },
  {
    name: 'Classic Denim Jacket',
    description: 'Timeless medium-wash denim jacket crafted from 100% organic cotton with durable stitching and comfortable fit.',
    price: 64.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?auto=format&fit=crop&w=600&q=80',
    stock: 20,
    rating: 4.7
  },
  {
    name: 'Running Sneakers Air',
    description: 'Lightweight breathable mesh running shoes with responsive cushioned soles for everyday comfort and performance.',
    price: 79.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    rating: 4.9
  },
  {
    name: 'Essential Cotton Hoodie',
    description: 'Soft fleece-lined pullover hoodie with adjustable drawstring hood and kangaroo pocket for casual everyday wear.',
    price: 44.99,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80',
    stock: 40,
    rating: 4.4
  },
  {
    name: 'Polarized Aviator Sunglasses',
    description: 'UV400 polarized lenses with lightweight stainless steel frame. Reduces glare and protects your eyes in style.',
    price: 34.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=600&q=80',
    stock: 35,
    rating: 4.5
  },
  {
    name: 'Minimalist Leather Backpack',
    description: 'Sleek everyday backpack with padded 15-inch laptop compartment, water-resistant finish, and organized pockets.',
    price: 74.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80',
    stock: 12,
    rating: 4.7
  },
  {
    name: 'Genuine Leather Wallet',
    description: 'Slim RFID-blocking bifold wallet handcrafted from full-grain leather with 8 card slots and cash compartment.',
    price: 29.99,
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80',
    stock: 50,
    rating: 4.6
  },
  {
    name: 'Ceramic Pour-Over Coffee Set',
    description: 'Artisan ceramic coffee dripper and matching carafe for brewing rich, clean-tasting pour-over coffee at home.',
    price: 39.99,
    category: 'Home & Lifestyle',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    stock: 22,
    rating: 4.8
  },
  {
    name: 'Modern LED Desk Lamp',
    description: 'Dimmable touch-control LED desk lamp with 3 color temperatures, adjustable arm, and built-in USB charging port.',
    price: 36.99,
    category: 'Home & Lifestyle',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=600&q=80',
    stock: 28,
    rating: 4.5
  },
  {
    name: 'Scented Soy Candle Trio',
    description: 'Set of 3 hand-poured natural soy wax candles in Lavender, Vanilla Bean, and Cedarwood scents. 40-hour burn time each.',
    price: 24.99,
    category: 'Home & Lifestyle',
    image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?auto=format&fit=crop&w=600&q=80',
    stock: 45,
    rating: 4.7
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    await Product.deleteMany({});
    const inserted = await Product.insertMany(sampleProducts);
    console.log(`Seeded ${inserted.length} products successfully.`);
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  }
};

seedDatabase();
