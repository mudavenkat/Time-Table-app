const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Faculty = require('./models/Faculty');
const Subject = require('./models/Subject');
const Branch = require('./models/Branch');

// Database initialization script
async function initializeDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/timetable', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Create default admin user
    const existingAdmin = await User.findOne({ username: 'admin' });
    if (!existingAdmin) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'admin',
      });
      console.log('Default admin user created (username: admin, password: admin123)');
    } else {
      console.log('Admin user already exists');
    }

    // Check if there's sample data
    const facultyCount = await Faculty.countDocuments();
    if (facultyCount === 0) {
      // Add sample data
      console.log('Adding sample data...');

      const branches = await Branch.insertMany([
        { name: 'Computer Science', department: 'CSE', semester: 5 },
        { name: 'Mechanical Engineering', department: 'ME', semester: 5 },
        { name: 'Electrical Engineering', department: 'EE', semester: 5 },
        { name: 'Civil Engineering', department: 'CE', semester: 5 },
        { name: 'Electronics & Communication', department: 'ECE', semester: 5 },
      ]);

      const faculties = await Faculty.insertMany([
        { name: 'Dr. Anil Kumar', department: 'CSE', email: 'anil.kumar@college.edu', phone: '9876543210' },
        { name: 'Prof. Priya Sharma', department: 'CSE', email: 'priya.sharma@college.edu', phone: '9876543211' },
        { name: 'Dr. Rajesh Singh', department: 'ME', email: 'rajesh.singh@college.edu', phone: '9876543212' },
        { name: 'Prof. Kavita Joshi', department: 'ME', email: 'kavita.joshi@college.edu', phone: '9876543213' },
        { name: 'Dr. Suresh Patel', department: 'EE', email: 'suresh.patel@college.edu', phone: '9876543214' },
        { name: 'Prof. Meena Gupta', department: 'EE', email: 'meena.gupta@college.edu', phone: '9876543215' },
        { name: 'Dr. Amit Verma', department: 'CE', email: 'amit.verma@college.edu', phone: '9876543216' },
        { name: 'Prof. Sunita Reddy', department: 'CE', email: 'sunita.reddy@college.edu', phone: '9876543217' },
        { name: 'Dr. Manoj Nair', department: 'ECE', email: 'manoj.nair@college.edu', phone: '9876543218' },
        { name: 'Prof. Neha Desai', department: 'ECE', email: 'neha.desai@college.edu', phone: '9876543219' },
      ]);

      const subjects = await Subject.insertMany([
        { name: 'Data Structures', code: 'CS201', credits: 4 },
        { name: 'Algorithms', code: 'CS202', credits: 4 },
        { name: 'Operating Systems', code: 'CS203', credits: 4 },
        { name: 'Database Systems', code: 'CS204', credits: 4 },
        { name: 'Thermodynamics', code: 'ME201', credits: 4 },
        { name: 'Fluid Mechanics', code: 'ME202', credits: 4 },
      ]);

      console.log('Sample data added successfully');
    } else {
      console.log('Database already has data');
    }

    console.log('Database initialization complete');
    process.exit(0);
  } catch (error) {
    console.error('Error initializing database:', error);
    process.exit(1);
  }
}

initializeDatabase();

