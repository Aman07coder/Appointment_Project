const AdvocateManager=require('./Schema.js')

const DeleteAdvocateAccount=async (req, res) => {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).send('Missing Required Field: Email');

    const result = await AdvocateManager.deleteOne({ email });
    if (result.deletedCount > 0) {
      res.status(200).send({ success: true, DeletedAccount: email });
    } else {
      res.status(404).send('Email not found');
    }
  } catch (err) {
    res.status(500).send('Error deleting advocate account');
    console.log(err);
  }
}

module.exports=DeleteAdvocateAccount
