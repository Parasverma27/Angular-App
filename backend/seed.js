require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Property = require('./models/Property');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/propertydb';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB for seeding');

    // Clean existing data (optional)
    await Property.deleteMany({});
    await User.deleteMany({});

    // Create users
    const usersData = [
      { username: 'alice', email: 'alice@example.com', password: 'password123', role: 'user' },
      { username: 'bob', email: 'bob@example.com', password: 'password123', role: 'user' }
    ];

    const users = [];
    for (const u of usersData) {
      const hashed = await bcrypt.hash(u.password, 10);
      const user = await User.create({ username: u.username, email: u.email, password: hashed, role: u.role });
      users.push(user);
    }

    // Create properties
    const propertiesData = [
      {
        title: 'Sunny Apartment Downtown',
        description: 'A bright 2-bedroom apartment close to all amenities.',
        price: 1200,
        location: 'Downtown',
        images: ['https://via.placeholder.com/600x400'],
        owner: users[0]._id
      },
      {
        title: 'Cozy Cottage',
        description: 'Quiet cottage with a garden and parking.',
        price: 900,
        location: 'Suburbia',
        images: ['https://via.placeholder.com/600x400'],
        owner: users[1]._id
      }
    ];

    for (const p of propertiesData) {
      await Property.create(p);
    }

    console.log('Seeding complete');
    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seed();
