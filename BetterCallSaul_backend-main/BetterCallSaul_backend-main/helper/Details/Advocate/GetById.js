const AdvocateManager = require('./Schema.js');
const mongoose = require('mongoose'); // Ensure mongoose is required to use ObjectId

const GetAdvocateById = async (req, res) => {
  try {
    const id=req.query.id
    // Validate and convert id to ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).send('Invalid ID format');
    }

    console.log(id);
    const AdvocateDetail = await AdvocateManager.findOne({ _id: new mongoose.Types.ObjectId(id) });
    if (!AdvocateDetail) {
      return res.status(404).send('Advocate not found');
    }

    res.status(200).json(AdvocateDetail);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error fetching Details',req.query);
  }
};

module.exports = GetAdvocateById;
