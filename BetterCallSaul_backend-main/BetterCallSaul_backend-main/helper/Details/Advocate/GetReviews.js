const AdvocateManager = require('./Schema.js');
const GetReview = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            res.status(400).send("Please provide email");
        }
        const advocate = await AdvocateManager.findOne({ email: email });
        if (!advocate) {
            res.status(404).send("No such advocate found");
        } else {
            res.status(200).send(advocate.Reviews);
        }
    }
    catch(error){
        res.status(500).send("Internal Server Error");
    }
}
module.exports = GetReview; 