const { addNewNotesQuery } = require("../dbQueries/dBQueries");

const newNotesDataController = async (req, res) => {
  const {email} = req.body;
  console.log("Cntrllr Called");
  
  let otp=Math.ceil(Math.random()*10000);
 
  let newUsersData={otp,email}

  try {
    const dbResponse = await addNewNotesQuery(newUsersData);
    res.status(200).json({
      code: "1111",
      message: "Successfully added the new user",
      serverResponse:true
    });
  } catch (err) {
    res.status(400).json({
      code: "0000",
      message: "Failed to create a new user",
      errorMessage: err.message,
      serverResponse:false
    });
  }
};

module.exports = {
  newNotesDataController,
};
