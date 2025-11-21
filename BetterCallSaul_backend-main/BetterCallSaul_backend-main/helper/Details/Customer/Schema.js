const mongoose = require('mongoose');

// If you're using custom ids like UUIDs, you might need to install a package like `uuid` for generating unique ids.
const { v4: uuidv4 } = require('uuid');

const CustomerSchema = new mongoose.Schema({
  _id: { type: String, required: true, default: uuidv4 },  // Custom string-based ID with UUID generation
  email: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true, default: "Customer" },
  password: { type: String, required: true },
  image: { type: String, required: false, default: null },
  suggestion: [{ type: String, required: false, default: null }],
  DateOfBirth: { type: Date, required: false, default: null },
  Sex: { type: String, required: false, default: null }
});

const CustomerManager = mongoose.model('CustomerInfo', CustomerSchema);
module.exports = CustomerManager;
