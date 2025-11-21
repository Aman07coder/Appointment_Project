const CustomerManager = require('./Schema.js')

const EditProfileAdvocate = async (req, res) => {
    try {
        const { email ,name,surname, DateOfBirth, suggestion, Sex } = req.body;
        if (!email) return res.status(400).send('Missing Required Field: Email');
        const date=new Date(DateOfBirth)
        const Name=name+" "+surname;
        const result = await CustomerManager.updateOne(
            { 
                email: email 
            },
            {
                $set:
                {  
                    name: Name,
                    DateOfBirth: date,
                    suggestion: suggestion,
                    Sex: Sex
                }
            }
        );
        if (result.matchedCount==1) {
            res.status(200).send({ success: true, DeletedAccount: email });
        } else {
            res.status(404).send('User not found');
        }
    } catch (err) {
        res.status(500).send('Error Updating Customer Profile');
        console.log(err);
    }
}

module.exports = EditProfileAdvocate
