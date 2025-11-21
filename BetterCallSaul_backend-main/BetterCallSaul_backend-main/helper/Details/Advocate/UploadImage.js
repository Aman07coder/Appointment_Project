const AdvocateManager=require('./Schema.js')
const deleteImage=require('../Common/deleteImage')
const AdvocateImageUpload =async (req, res) => {
  try {
    const email = req.body.email;
    const file = req.file;


    if (!email || !file) {
      return res.status(400).send('The email and image are required');
    }


    const imageurl = file.path;
    const publicId = file.filename.split('/').pop().split('.')[0]; 

    const userdata = await AdvocateManager.findOne({ email: email });
    const prevpublicid = userdata.imagepublicid;

    if (prevpublicid && imageurl) {
      try {
        await deleteImage(prevpublicid);
        console.log("Image deleted successfully");
      } catch (error) {
        console.log("Error deleting image:", error);
      }
    }

    const updatedUser = await AdvocateManager.findOneAndUpdate(
      { email: email },
      { image: imageurl, imagepublicid: publicId },
      { new: true }
    );


    if (!updatedUser) {
      return res.status(404).send({ message: "User not found." });
    }


    res.status(200).send({ message: "Profile image uploaded successfully." });

  } catch (err) {
    console.log(err);
    res.status(500).send('Error uploading image');
  }
}

module.exports=AdvocateImageUpload