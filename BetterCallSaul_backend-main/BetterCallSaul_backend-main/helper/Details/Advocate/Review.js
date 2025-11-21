const AdvocateManager = require('../../Details/Advocate/Schema.js');
const SetReview = async (req, res) => {
  try {
    const {
      AdvocateEmail,
      CustomerEmail,
      CustomerName,
      CustomerImage,
      ReviewText,
      Rating,
    } = req.body;

    // Validate required fields
    if (
      !AdvocateEmail ||
      !CustomerEmail ||
      !CustomerName ||
      !ReviewText 
    ) {
      return res.status(400).send('Required field is missing');
    }

    // Find the advocate by email
    const Advocate = await AdvocateManager.findOne({ email: AdvocateEmail });

    // If advocate doesn't exist
    if (!Advocate) {
      return res.status(404).send('Advocate not found');
    }

    // Calculate and update the average rating
    const TotalReview = Advocate.Reviews.length;
    const CurrentRating = Advocate.rating;

    if (TotalReview === 0 || CurrentRating === null) {
      Advocate.rating = Rating; // First review sets the rating
    } else {
      const NewRating =
        (CurrentRating * (TotalReview / (TotalReview + 1))) +
        Rating / (TotalReview + 1);
      Advocate.rating = parseFloat(NewRating.toFixed(2)); // Round to 2 decimals
    }

    // Add the review to the beginning of the reviews array
    Advocate.Reviews.unshift({
      Name: CustomerName,
      email: CustomerEmail,
      image: CustomerImage,
      message: ReviewText,
      rating: Rating,
    });

    // Save the updated advocate
    await Advocate.save();

    // Send success response
    res.status(200).send('Review added successfully');
  } catch (err) {
    // Log the error and send an error response
    console.error('Error setting review:', err);
    res.status(500).send('Error while setting the review');
  }
};

module.exports = SetReview;
