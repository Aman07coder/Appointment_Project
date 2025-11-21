const mongoose = require("mongoose");
const AdvocateManager = require("./Schema.js");

const GetAdvocateDetail = async (req, res) => {
  try {
    const { email, _id } = req.query;
    // Input validation
    if (!email && !_id) {
      return res.status(400).send("Please provide either email or _id");
    }

    // Validate _id format
    if (_id && !mongoose.Types.ObjectId.isValid(_id)) {
      return res.status(400).send("Invalid _id format");
    }

    // Construct the query object
    const query = {};
    if (email) {
      query.email = new RegExp(`^${email}$`, "i");
    }
    if (_id) {
      query._id = _id;
    }

    const advocateInfo = await AdvocateManager.findOne(query);
    // Response based on query result
    res.status(200).json(advocateInfo);
  } catch (error) {
    console.error("Error fetching AdvocateManager data:", error.message);
    res.status(500).send("Error retrieving the data");
  }
};

module.exports = GetAdvocateDetail;
