const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/faculties', require('./routes/faculties'));
app.use('/api/subjects', require('./routes/subjects'));
app.use('/api/branches', require('./routes/branches'));
app.use('/api/timetable', require('./routes/timetable'));

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() });
});

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable')
.then(async () => {
  console.log('MongoDB connected successfully');

  const User = require('./models/User');

  try {
    let admin = await User.findOne({ username: 'admin' });

    if (!admin) {
      admin = await User.create({
        username: 'admin',
        password: 'admin123',
        role: 'admin'
      });

      console.log('✓ Admin user created');
      console.log('  Username: admin');
      console.log('  Password: admin123');
    } else {
      console.log('✓ Admin user verified in database');
      console.log('  Username: admin');
      console.log('  Ready for login');
    }
  } catch (err) {
    console.error('Error checking/creating admin:', err);
  }
})
.catch((err) => console.error('MongoDB connection error:', err));
  
  // Verify admin user exists
  const User = require('./models/User');
  User.findOne({ username: 'admin' }).then(user => {
    if (user) {
      console.log('✓ Admin user verified in database');
      console.log('  Username: admin');
      console.log('  Ready for login');
    } else {
      console.log('⚠ Admin user not found in database');
    }
  }).catch(err => console.error('Error checking admin:', err));
})
.catch((err) => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

