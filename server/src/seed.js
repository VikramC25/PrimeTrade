/**
 * Database Seeder — creates an admin user and sample products
 * Run: npm run seed
 */
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const seedData = async () => {
  await connectDB();

  // Clear existing data
  await User.deleteMany();
  await Product.deleteMany();
  console.log('🗑️  Cleared existing data');

  // Create admin user
  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@primetrade.com',
    password: 'admin123',
    role: 'admin',
  });

  // Create regular user
  const user = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    password: 'user1234',
    role: 'user',
  });

  console.log('👤 Created users:');
  console.log(`   Admin: admin@primetrade.com / admin123`);
  console.log(`   User:  john@example.com / user1234`);

  // Create sample products
  const products = [
    { name: 'Wireless Headphones Pro', description: 'Premium noise-cancelling over-ear headphones with 40-hour battery life and spatial audio.', price: 249.99, category: 'electronics', stock: 150, createdBy: admin._id },
    { name: 'Organic Cotton T-Shirt', description: 'Ultra-soft 100% organic cotton crew neck tee. Available in multiple colors.', price: 29.99, category: 'clothing', stock: 500, createdBy: admin._id },
    { name: 'The Art of Clean Code', description: 'Comprehensive guide to writing maintainable, scalable, and elegant code.', price: 39.99, category: 'books', stock: 200, createdBy: admin._id },
    { name: 'Premium Matcha Powder', description: 'Ceremonial grade Japanese matcha green tea powder, 100g tin.', price: 34.99, category: 'food', stock: 300, createdBy: admin._id },
    { name: 'Carbon Fiber Tennis Racket', description: 'Professional-grade carbon fiber racket with vibration dampening technology.', price: 189.99, category: 'sports', stock: 75, createdBy: admin._id },
    { name: 'Smart Watch Ultra', description: 'GPS-enabled smartwatch with health tracking, ECG, and 5ATM water resistance.', price: 399.99, category: 'electronics', stock: 100, createdBy: admin._id },
    { name: 'Leather Messenger Bag', description: 'Hand-stitched full-grain leather messenger bag with laptop compartment.', price: 159.99, category: 'clothing', stock: 60, createdBy: admin._id },
    { name: 'Yoga Mat Pro', description: 'Extra-thick non-slip yoga mat with alignment guides. Eco-friendly TPE material.', price: 49.99, category: 'sports', stock: 250, createdBy: admin._id },
  ];

  await Product.insertMany(products);
  console.log(`📦 Created ${products.length} sample products`);

  console.log('\n✅ Database seeded successfully!');
  process.exit(0);
};

seedData().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
