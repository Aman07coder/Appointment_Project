const CustomerManager=require('./Schema.js')

const GetAllCustomer=async (req, res) => {
  try {
    const email = req.query.email
    const CustomerDetail = await CustomerManager.find({ email: email });
    res.status(200).json(CustomerDetail);
  } catch (err) {
    res.status(500).send('Error retrieving customer passwords');
    console.log(err);
  }
}

module.exports=GetAllCustomer