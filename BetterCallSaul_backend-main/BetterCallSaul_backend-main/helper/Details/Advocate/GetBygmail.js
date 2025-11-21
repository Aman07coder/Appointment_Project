const AdvocateManager =require('./Schema')

const GetByGmail=async (req, res) => {
  try {
    const email = req.query.email
    console.log(email)
    const CustomerDetail = await AdvocateManager.find({ email: email });
    res.status(200).json(CustomerDetail);
  } catch (err) {
    res.status(500).send('Error retrieving customer passwords');
    console.log(err);
  }
}

module.exports=GetByGmail