// server/seedTasksData.js
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const mongoose = require('mongoose');
const Task = require('./models/Task');

const MONGO_URL = process.env.MONGO_URI || 'mongodb://localhost:27017/todo';

async function seedTasks() {
    try {
        await mongoose.connect(MONGO_URL);

        console.log('Connected to MongoDB');

        // Clear existing tasks
        await Task.deleteMany({});

        // Insert mock tasks
        await Task.insertMany([
            { text: 'Send email to client' },
            { text: 'Buy groceries for the week' },
            { text: 'Schedule dentist appointment' },
            { text: 'Finish reading chapter 5' },
            { text: 'Go for a 30-minute walk' },
            { text: 'Prepare presentation slides' },
            { text: 'Call mom' },
            { text: 'Clean the workspace' },
            { text: 'Pay electricity bill' },
            { text: 'Organize photo gallery' },
        ]);
        console.log('tasks data seeded');
    } catch (err) {
        console.error('Seeding failed:', err);
        process.exit(1);
    } finally {
        await mongoose.disconnect();
    }
}

seedTasks();