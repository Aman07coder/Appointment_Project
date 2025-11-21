const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid'); // for generating custom unique ids

const AdvocateSchema = new mongoose.Schema({
  _id: { type: String, required: true, default: uuidv4 },  // Custom unique id
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true, default: "Advocate" },
  password: { type: String, required: true, default: "password1234567" },
  rating: { type: Number, required: false, default: null },
  numberOfCases: { type: Number, required: false, default: null },
  image: { type: String, required: false, default: null },
  expertise: [{ type: String, required: false, default: "General Law" }],
  experience: { type: Number, required: false, default: null },
  description: { type: String, required: false, default: null },
  Sex: { type: String, required: true, default: null },
  WorkAddress: { type: String, required: false, default: null },
  DateOfBirth: { type: Date, required: false, default: null },
  MileStones: { type: String, required: false, default: null },
  Education: {
    Degree: { type: String, required: false, default: null },
    University: { type: String, required: false, default: null },
    YearOfGraduation: { type: String, required: false, default: null },
    AdditionalDetails: { type: String, required: false, default: null }
  },
  Reviews: [
    {
      Name: { type: String, required: true, default: null },
      email: { type: String, required: true, default: null },
      image: { type: String, required: false, default: null },
      message: { type: String, required: true, default: null },
      rating: { type: Number, required: true, default: null }
    }
  ]
});

const AdvocateManager = mongoose.model('AdvocateInfo', AdvocateSchema);
module.exports = AdvocateManager;
