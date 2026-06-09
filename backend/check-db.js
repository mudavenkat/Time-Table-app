const mongoose = require('mongoose');

async function checkDatabase() {
    try {
        await mongoose.connect('mongodb://localhost:27017/timetable');
        console.log('Connected to MongoDB');
        
        const entries = await mongoose.connection.db.collection('timetableentries').find({}).toArray();
        console.log('Entries:', entries.length);
        entries.forEach(doc => console.log(JSON.stringify(doc, null, 2)));
        
    } catch (error) {
        console.error('Error:', error);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
}

checkDatabase();