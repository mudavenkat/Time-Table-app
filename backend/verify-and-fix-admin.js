const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const userSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: String,
}, { timestamps: true });

const User = mongoose.model('User', userSchema);

async function verifyAndFix() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable');
    console.log('✓ Connected to MongoDB\n');

    // Check existing admin
    const existingAdmin = await User.findOne({ username: 'admin' });
    
    if (existingAdmin) {
      console.log('Found existing admin user');
      console.log('Testing password...');
      
      const isValid = await bcrypt.compare('admin123', existingAdmin.password);
      
      if (isValid) {
        console.log('✅ Password is valid - login should work!\n');
        console.log('Login credentials:');
        console.log('  Username: admin');
        console.log('  Password: admin123\n');
      } else {
        console.log('❌ Password is INVALID - fixing now...\n');
        
        // Delete and recreate
        await User.deleteMany({ username: 'admin' });
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin123', salt);
        
        const newAdmin = await User.create({
          username: 'admin',
          password: hashedPassword,
          role: 'admin',
        });
        
        console.log('✅ Admin user recreated successfully!\n');
        
        // Verify
        const isNowValid = await bcrypt.compare('admin123', newAdmin.password);
        console.log(`Password verification: ${isNowValid ? '✅ PASS' : '❌ FAIL'}\n`);
      }
    } else {
      console.log('Creating new admin user...\n');
      
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);
      
      const newAdmin = await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'admin',
      });
      
      console.log('✅ Admin user created successfully!\n');
    }

    // Final verification
    const finalCheck = await User.findOne({ username: 'admin' });
    if (finalCheck) {
      const finalTest = await bcrypt.compare('admin123', finalCheck.password);
      console.log('═'.repeat(50));
      console.log('✅ FINAL VERIFICATION:');
      console.log('  Username: admin');
      console.log('  Password: admin123');
      console.log(`  Valid: ${finalTest ? 'YES ✅' : 'NO ❌'}`);
      console.log('═'.repeat(50));
      
      if (finalTest) {
        console.log('\n🎉 SUCCESS! Admin login should work now!');
        console.log('\nGo to: http://localhost:5173/admin/login');
        console.log('Username: admin');
        console.log('Password: admin123');
      }
    }

    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

verifyAndFix();

