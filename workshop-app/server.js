const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Registration = require('./models/Registration');

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static('public')); // Serves our frontend HTML

// Connect to local MongoDB (Make sure MongoDB Community Server is running)
mongoose.connect('mongodb://localhost:27017/workshopDB')
  .then(() => console.log('Connected to MongoDB Successfully'))
  .catch(err => console.error('MongoDB connection error:', err));

// API: Handle Registration
app.post('/api/register', async (req, res) => {
  const { fullName, email, workshopId } = req.body;

  try {
    const existingRegistration = await Registration.findOne({ email, workshopId });
    if (existingRegistration) {
      return res.status(400).json({ 
        success: false, 
        message: 'You have already registered for this workshop.' 
      });
    }

    const newRegistration = new Registration({ fullName, email, workshopId });
    await newRegistration.save();

    return res.status(201).json({
      success: true,
      message: `Registration successful! Your confirmation code is CONF-${newRegistration._id.toString().slice(-6).toUpperCase()}`
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'Duplicate registration detected.' });
    }
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// Start Server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));