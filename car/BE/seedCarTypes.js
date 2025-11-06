const mongoose = require('mongoose');
const CarType = require('./models/CarType'); // путь подгони под себя

mongoose.connect('mongodb://localhost:27017/car-sales', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const carTypes = [
  'hatchback',
  'sedan',
  'suv',
  'pickup',
  'coupe',
  'convertible',
  'wagon',
  'van',
  'sports',
  'electric',
];

async function seed() {
  for (const name of carTypes) {
    await CarType.updateOne({ name }, { name }, { upsert: true });
  }
  console.log('✅ Car types seeded');
  mongoose.disconnect();
}

seed();
