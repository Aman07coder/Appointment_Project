const AdvocateManager=require('./Schema.js')

const GetSellectedAdvocates= async (req, res) => {
  try {
    let field = req.query.search ? req.query.search : "";
    if (field === "Real") {
      field += " Estate"
    }
    if (field !== '') {
      field += " Law"
    }
    if (!field.trim()) {
      return res.status(400).json({ error: "Search query is required." });
    }

    console.log(field)
    const AdvocatesDetail = await AdvocateManager.find({ expertise: { $in: [field] } });
    res.status(200).json(AdvocatesDetail);
  } catch (err) {
    res.status(500).send('Error retrieving advocate passwords');
    console.log(err);
  }
}

module.exports=GetSellectedAdvocates