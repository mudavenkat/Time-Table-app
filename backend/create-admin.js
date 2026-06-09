const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();
const User = require('./models/User');

async function createAdmin() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable');

    console.log('Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await User.findOne({ username: 'admin' });
    
    if (existingAdmin) {
      console.log('Admin user already exists!');
      console.log('Username: admin');
      console.log('Attempting to verify password...');
      
      // Try to compare password
      const isValid = await bcrypt.compare('admin123', existingAdmin.password);
      console.log('Password comparison result:', isValid);
      
      if (!isValid) {
        console.log('\n⚠️  Password mismatch! Updating admin password...');
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        existingAdmin.password = hashedPassword;
        await existingAdmin.save();
        console.log('✅ Admin password updated successfully!');
      }
    } else {
      console.log('Creating new admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'admin',
      });
      
      console.log('✅ Admin user created successfully!');
    }

    console.log('\n📝 Login Credentials:');
    console.log('Username: admin');
    console.log('Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

createAdmin();

