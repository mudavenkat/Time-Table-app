const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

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

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date()
  });
});

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
  console.log('MongoDB connected successfully');

  const User = require('./models/User');

  User.findOne({ username: 'admin' })
    .then(async user => {
      if (user) {
        user.password = await bcrypt.hash('vscode@125', 10);
        await user.save();

        console.log('✓ Admin password updated successfully');
        console.log('Username: admin');
        console.log('Password: vscode@125');
      } else {
        console.log('⚠ Admin user not found in database');
      }
    })
    .catch(err => console.error('Error updating admin:', err));
})
.catch(err => {
  console.error('MongoDB connection error:', err);
});

// Start Server
const PORT = process.env.PORT || 5002;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
