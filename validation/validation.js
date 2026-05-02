
const { findMissingDataFunc, findNotesFunc } = require("../utilities/findData");

// POST METHOD VALIDATION FUNCTION
const updateDataValidation = async (req, res, next) => {
  console.log("Add newNotes Validation Called");

  const { email } = req.body;
  const isValidData = findMissingDataFunc(email);
  
  if (!isValidData) {
    res.status(400).json({
      code: "0000",
      message: "Provide Valid Data",
    });
  } else {
    next();
  }
};


module.exports = {
  updateDataValidation,
};
