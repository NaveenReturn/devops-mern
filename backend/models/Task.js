
const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    }
}, {
    timestamps: true,
    collection: 'tasks'
});

module.exports = mongoose.model('Task', taskSchema);

