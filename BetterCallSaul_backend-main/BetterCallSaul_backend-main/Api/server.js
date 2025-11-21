const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Importing Route Handlers
const GetByGmail = require('../helper/Details/Advocate/GetBygmail');
const GetAllCustomer = require('../helper/Details/Customer/GetAll');
const GetAdvocateById = require('../helper/Details/Advocate/GetById');
const GetSelectedAdvocates = require('../helper/Details/Advocate/GetSellected');
const DeleteCustomerAccount = require('../helper/Details/Customer/Delete');
const DeleteAdvocateAccount = require('../helper/Details/Advocate/Delete');
const SavePassword = require('../helper/Details/Common/SavePassword');
const ValidateLoginInfo = require('../helper/Details/Common/ValidateLoginInfo');
const AdvocateImageUpload = require('../helper/Details/Advocate/UploadImage');
const CustomerImageUpload = require('../helper/Details/Customer/UploadImage');
const GetAllAdvocates = require('../helper/Details/Advocate/GetAll');
const EditProfileAdvocate = require('../helper/Details/Advocate/EditProfile');
const EditProfileCustomer = require('../helper/Details/Customer/EditProfile');
const SetReview = require('../helper/Details/Advocate/Review');
const GetReview = require('../helper/Details/Advocate/GetReviews');
const GetAdvocateDetail = require('../helper/Appointment/Advocate/GetAdvocateDetail');
const GetCustomerDetail = require('../helper/Appointment/Customer/GetCustomerDetail');
const BookAppointment = require('../helper/Appointment/Common/BookAppointment');
const CancelAppointment = require('../helper/Appointment/Common/DeleteAppointment');

// MongoDB Connection
const mongoURI = process.env.MONGO_URI || '';
const PORT = process.env.PORT || 5000;

async function connectToDatabase() {
  try {
    await mongoose.connect(mongoURI);
    console.log('✅ Connected to MongoDB Atlas');
  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);
    process.exit(1);
  }
}

// Cloudinary Config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Multer Storage Configurations
const storageForCustomer = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'Customer-photo-data',
    allowed_formats: ['jpg', 'jpeg', 'png'],
  },
});

const storageForAdvocate = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: 'Advocate-photo-data',
    allowed_formats: ['jpg', 'jpeg', 'png'],
  },
});

const UploadCustomer = multer({ storage: storageForCustomer });
const UploadAdvocate = multer({ storage: storageForAdvocate });

// API Routes
app.get('/api/getalladvocate', GetAllAdvocates);
app.get('/api/customers', GetAllCustomer);
app.get('/api/personal-advocate-detail', GetByGmail);
app.get('/api/get-advocate-by-id', GetAdvocateById);
app.get('/api/advocates', GetSelectedAdvocates);
app.post('/api/save-password', SavePassword);
app.delete('/api/customers', DeleteCustomerAccount);
app.delete('/api/advocates', DeleteAdvocateAccount);
app.post('/api/validate-login', ValidateLoginInfo);
app.put('/api/profile-image/user', UploadCustomer.single('image'), CustomerImageUpload);
app.put('/api/profile-image/advocate', UploadAdvocate.single('image'), AdvocateImageUpload);
app.post('/api/edit-profile-advocate', EditProfileAdvocate);
app.post('/api/edit-profile-customer', EditProfileCustomer);
app.post('/api/set-review', SetReview);
app.post('/api/get-review', GetReview);
app.get('/api/Advocate', GetAdvocateDetail);
app.get('/api/Customer', GetCustomerDetail);
app.post('/api/appointment-booking', BookAppointment);
app.delete('/api/cancel-appointment', CancelAppointment);
// Start Server
async function startServer() {
  await connectToDatabase();
  app.listen(PORT, () => {
    console.log(`🚀 Server is running at http://localhost:${PORT}`);
  });
}

startServer();

// Export for Vercel
module.exports = app;
