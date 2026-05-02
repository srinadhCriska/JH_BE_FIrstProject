
const findMissingDataFunc = (inputData) => {
  console.log("Missing Function Called");
  console.log(inputData);
  
  if (!inputData || !inputData.endsWith("@gmail.com")){
    console.log("Validation failed");
      return false
  }
  else{
    console.log("Validation Passed");
    return true

  }
  
};

module.exports = {
  findMissingDataFunc,
};
