const AdvocateManager=require('./Schema.js')

const EditProfileCustomer = async (req, res) => {
    try {
        const { email,experience, name,surname, WorkAddress, DateOfBirth, expertise, Milestone, Degree, University, YearOfGraduation, AdditionalDetails, description, Sex } = req.body;
        if (!email) return res.status(400).send('Missing Required Field: Email');
        const date=new Date(DateOfBirth)
        const Name=name+" "+surname;
        const result = await AdvocateManager.updateOne(
            { 
                email: email 
            },
            {
                $set:
                {  
                    name: Name,
                    experience:experience,
                    WorkAddress: WorkAddress,
                    DateOfBirth: date,
                    expertise: expertise,
                    Milestone: Milestone,
                    Degree: Degree,
                    University: University,
                    YearOfGraduation: YearOfGraduation,
                    AdditionalDetails: AdditionalDetails,
                    description: description,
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
        res.status(500).send('Error Updating advocate Profile');
        console.log(err);
    }
}

module.exports = EditProfileCustomer
