const mongoose = require('mongoose');

// Define what a student looks like (structure)
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  course: {
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Export the model so we can use it in other files
module.exports = mongoose.model('Student', studentSchema);
