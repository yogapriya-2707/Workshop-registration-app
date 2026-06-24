const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  workshopId: { type: String, required: true },
  registeredAt: { type: Date, default: Date.now }
});

// Prevents duplicate registrations for the exact same workshop
registrationSchema.index({ email: 1, workshopId: 1 }, { unique: true });

module.exports = mongoose.model('Registration', registrationSchema);