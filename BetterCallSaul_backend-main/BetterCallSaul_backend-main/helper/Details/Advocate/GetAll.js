const AdvocateManager =require('./Schema')

const GetAll=async (req, res) => {
  try {
    const CustomerDetail = await AdvocateManager.find();
    console.log(CustomerDetail)
    res.status(200).json(CustomerDetail);
  } catch (err) {
    res.status(500).send('Error retrieving customer passwords');
    console.log(err);
  }
}
module.exports=GetAll