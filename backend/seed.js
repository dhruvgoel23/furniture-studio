// Run once to populate the database with sample products: node seed.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product');

const seedProducts = [
  { name: 'Sola Lounge Chair', category: 'Seating', price: 890, description: 'A generous, sculptural seat designed for long afternoons and slow mornings.', image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85', material: 'Bouclé / oak', color: 'Oat', stock: 8, rating: 4.9, featured: true, newArrival: true, bestseller: true, tag: 'Bestseller' },
  { name: 'Havn Sideboard', category: 'Storage', price: 1240, description: 'Quiet storage with a warm oak grain and softly rounded edges.', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=85', material: 'Oak veneer', color: 'Natural', stock: 4, rating: 4.8, featured: true, newArrival: true, bestseller: false, tag: 'New' },
  { name: 'Arc Floor Lamp', category: 'Lighting', price: 340, description: 'A slender arc of light for reading corners and evening rituals.', image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85', material: 'Linen / steel', color: 'Bone', stock: 12, rating: 4.9, featured: true, newArrival: false, bestseller: true, tag: 'Soft light' },
  { name: 'Moss Coffee Table', category: 'Tables', price: 680, description: 'Low, tactile and grounded. A natural centre for your living room.', image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=900&q=85', material: 'Travertine', color: 'Moss', stock: 3, rating: 4.7, featured: false, newArrival: false, bestseller: false, tag: '' },
  { name: 'Rina Dining Chair', category: 'Seating', price: 420, description: 'An easy, everyday chair with a supportive curve and soft seat.', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85', material: 'Ash / linen', color: 'Sand', stock: 15, rating: 4.8, featured: true, newArrival: false, bestseller: true, tag: '' },
  { name: 'Dune Bedside', category: 'Storage', price: 510, description: 'A small companion with a surprisingly spacious drawer.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85', material: 'Walnut', color: 'Umber', stock: 6, rating: 4.6, featured: false, newArrival: false, bestseller: false, tag: '' }
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  await Product.deleteMany({});
  await Product.insertMany(seedProducts);
  console.log(`Seeded ${seedProducts.length} products.`);
  await mongoose.disconnect();
}

run().catch((err) => { console.error(err); process.exit(1); });
