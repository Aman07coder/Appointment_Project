const Customer=require("./Schema")
const GetCustomerDetail=async (req, res) => {
    try {
      const { email, _id } = req.query
      if (email && _id) {
        res.status(400).send('Cannot find the email or Id')
      }
      console.log(email,_id)
      let advocateInfo = null;
      if (email) {
        advocateInfo = await Customer.findOne({ email: email })
      }
      else if (_id) {
        advocateInfo = await Customer.findOne({ _id: _id })
      }
      if (advocateInfo) {
        res.status(200).json(advocateInfo)
      }
      else {
        res.status(400).send('the User not found')
      }
    }
    catch (error) {
      console.log("Error fetching Data", error)
      res.status(500).send('Error Retriving the data')
    }
  }

module.exports=GetCustomerDetail