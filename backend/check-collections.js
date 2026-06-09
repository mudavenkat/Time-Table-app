const mongoose = require('mongoose');
require('dotenv').config();

async function checkCollections() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable');
    console.log('✓ Connected to MongoDB\n');

    const db = mongoose.connection.db;
    const collections = await db.listCollections().toArray();
    
    console.log('📊 Collections in "timetable" database:\n');
    
    if (collections.length === 0) {
      console.log('⚠️  No collections found in database');
      console.log('This means no data has been saved yet.');
    } else {
      for (const col of collections) {
        const count = await db.collection(col.name).countDocuments();
        console.log(`✓ ${col.name}: ${count} documents`);
      }
    }

    console.log('\n📍 Connection String:');
    console.log(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

checkCollections();

