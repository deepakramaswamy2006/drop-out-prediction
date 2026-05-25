const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/UserModel');

mongoose.connect('mongodb://localhost:27017/dropout_db', { useNewUrlParser: true, useUnifiedTopology: true });

const users = [
  {
    email: 'admin@test.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin',
    name: 'Admin User',
    isActive: true
  },
  {
    email: 'authority@tamilnadu.gov',
    password: bcrypt.hashSync('pass123', 10),
    role: 'authority',
    name: 'Tamil Nadu Authority',
    state: 'Tamil Nadu',
    isActive: true
  },
  {
    email: 'gujarath@gov.in',
    password: bcrypt.hashSync('pass123', 10),
    role: 'authority',
    name: 'Gujarat Authority',
    state: 'Gujarat',
    isActive: true
  },
  {
    email: 'sece@example.com',
    password: bcrypt.hashSync('pass123', 10),
    role: 'school',
    name: 'SECE School',
    schoolName: 'SE College of Engineering',
    state: 'Tamil Nadu',
    isActive: true
  }
];

async function seed() {
  await User.deleteMany({});
  for (let user of users) {
    await new User(user).save();
  }
  console.log('Demo users seeded!');
  mongoose.disconnect();
}

seed().catch(console.error);
