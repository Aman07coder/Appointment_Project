const AdvocateManager=require('../Advocate/Schema.js')
const CustomerManager=require('../Customer/Schema.js')
const bcrypt = require('bcryptjs');
const ValidateLoginInfo= async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password || !role) {
      return res.status(400).send('Missing Required Fields');
    }

    const PasswordManager = role === 'Advocate' ? AdvocateManager : CustomerManager;

    const LoginInfo = await PasswordManager.findOne({ email });
    if (!LoginInfo) {
      return res.status(404).send('User not found');
    }
    const PasswordMatch = await bcrypt.compare(password, LoginInfo.password);
    console.log(PasswordMatch)
    if (PasswordMatch) {
      res.status(200).send({ success: true, Registered: true, user: LoginInfo });
    } else {
      res.status(400).send({ success: false, message: 'Incorrect password' });
    }
  } catch (err) {
    res.status(500).send('Error validating login info');
    console.log(err);
  }
}

module.exports=ValidateLoginInfo