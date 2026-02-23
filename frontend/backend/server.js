const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require('path');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../../frontend')));

// MongoDB Cloud Connection
const MONGODB_URI = process.env.MONGODB_URI || "mongodb+srv://saitej52se_db_user:cowFcSePAeh2B5I8@cluster0.xxxxx.mongodb.net/trc";

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB connection error:", err));

// Models
const Contact = mongoose.model("Contact", {
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const ServiceRequest = mongoose.model("ServiceRequest", {
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  serviceType: { type: String, required: true },
  message: { type: String },
  status: { type: String, default: 'pending' },
  createdAt: { type: Date, default: Date.now }
});

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/index.html'));
});

// Contact Form Submission
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;
    const newContact = new Contact({ name, email, phone, message });
    await newContact.save();
    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(500).json({ success: false, message: 'Error sending message' });
  }
});

// Service Request Submission
app.post('/api/service-request', async (req, res) => {
  try {
    const { name, email, phone, serviceType, message } = req.body;
    const newRequest = new ServiceRequest({ 
      name, 
      email, 
      phone, 
      serviceType, 
      message,
      status: 'pending'
    });
    await newRequest.save();
    res.status(201).json({ success: true, message: 'Service request submitted successfully!' });
  } catch (error) {
    console.error('Error saving service request:', error);
    res.status(500).json({ success: false, message: 'Error submitting service request' });
  }
});

// Get all service requests (protected route - add authentication in production)
app.get('/api/service-requests', async (req, res) => {
  try {
    const requests = await ServiceRequest.find().sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    console.error('Error fetching service requests:', error);
    res.status(500).json({ success: false, message: 'Error fetching service requests' });
  }
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Visit: http://localhost:${PORT}`);
});
