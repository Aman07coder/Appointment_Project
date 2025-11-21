const AdvocateManager=require('../Advocate/Schema.js')
const CustomerManager=require('../Customer/Schema.js')
const bcrypt = require('bcryptjs');
const SavePassword=async (req, res) => {
  try {
    const { email, password, role, name } = req.body;
    if (!email || !password || !role || !name) {
      return res.status(400).send('Missing Required Fields');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const PasswordManager = role === 'Advocate' ? AdvocateManager : CustomerManager;

    const newPassword = new PasswordManager({
      email,
      name,
      role,
      password: hashedPassword,
    });
    await newPassword.save();
    res.status(201).send({ success: true, PasswordInfo: 'Saved' });
  } catch (err) {
    res.status(500).send('Error saving password');
    console.log(err);
  }
}

module.exports=SavePassword